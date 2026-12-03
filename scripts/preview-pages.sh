#!/usr/bin/env bash
# Publish or remove one pull request's preview on the gh-pages branch.
#
# Usage (from inside a checkout whose remote can push to gh-pages):
#   scripts/preview-pages.sh publish <pr-number> <build-dir> <commit-message>
#   scripts/preview-pages.sh remove  <pr-number> <commit-message>
#
# Why this script exists: preview jobs used to share deploy.yml's concurrency group so
# that only one job wrote to gh-pages at a time. GitHub keeps a single pending job per
# group and cancels the older one when another queues, so two PRs closing at once
# cancelled the deploy of main that was waiting between them. Preview jobs now run
# outside that group and can race with other writers instead. Each attempt therefore
# rebuilds this PR's change on the branch's current tip and pushes without force; when
# another writer got there first, the push is rejected and the next attempt starts over.
# deploy.yml force-pushes a fresh branch, so a preview can never make it fail.
set -euo pipefail

readonly BRANCH="${PREVIEW_BRANCH:-gh-pages}"
readonly REMOTE="${PREVIEW_REMOTE:-origin}"
readonly MAX_ATTEMPTS="${PREVIEW_MAX_ATTEMPTS:-5}"
readonly RETRY_DELAY_SECONDS="${PREVIEW_RETRY_DELAY_SECONDS:-3}"
readonly BOT_NAME="github-actions[bot]"
readonly BOT_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
# A private ref for the fetched tip, so retries never depend on FETCH_HEAD inside a worktree.
readonly TIP_REF="refs/preview-pages/tip"
# Exit status of `git ls-remote --exit-code` when the branch does not exist.
readonly LS_REMOTE_NO_MATCH=2
# sysexits.h EX_USAGE: the caller passed bad arguments.
readonly EXIT_USAGE=64

usage() {
  echo "Usage: $0 publish <pr-number> <build-dir> <message>" >&2
  echo "       $0 remove <pr-number> <message>" >&2
  exit "$EXIT_USAGE"
}

ACTION="${1:-}"
case "$ACTION" in
  publish) [[ $# -eq 4 ]] || usage; BUILD_DIR="$3"; MESSAGE="$4" ;;
  remove) [[ $# -eq 3 ]] || usage; BUILD_DIR=""; MESSAGE="$3" ;;
  *) usage ;;
esac
readonly PR_NUMBER="$2"

# The number becomes a path on the live branch: only a plain positive integer may get there.
if [[ ! "$PR_NUMBER" =~ ^[1-9][0-9]*$ ]]; then
  echo "The PR number must be a positive integer, got '$PR_NUMBER'." >&2
  exit "$EXIT_USAGE"
fi
if [[ "$ACTION" == publish ]]; then
  if [[ ! -f "$BUILD_DIR/index.html" ]]; then
    echo "No build to publish: $BUILD_DIR/index.html is missing." >&2
    exit 1
  fi
  BUILD_DIR="$(cd "$BUILD_DIR" && pwd)"
fi
readonly PREVIEW_DIR="preview/pr-$PR_NUMBER"
WORK_ROOT="$(mktemp -d)"
readonly WORK_ROOT
readonly WORKTREE="$WORK_ROOT/$BRANCH"

cleanup() {
  git worktree remove --force "$WORKTREE" >/dev/null 2>&1 || true
  git update-ref -d "$TIP_REF" >/dev/null 2>&1 || true
  rm -rf "$WORK_ROOT"
}
trap cleanup EXIT

# 0 when the branch exists, 1 when it doesn't; any other failure (network, auth) stops here.
branch_exists() {
  local status=0
  git ls-remote --exit-code --heads "$REMOTE" "$BRANCH" >/dev/null || status=$?
  if ((status == LS_REMOTE_NO_MATCH)); then
    return 1
  fi
  if ((status != 0)); then
    echo "Could not read $BRANCH from $REMOTE (git ls-remote exited with $status)." >&2
    exit 1
  fi
}

# Callers run these inside `if`, where bash ignores `set -e`: every step checks its own status.
checkout_tip() {
  git fetch --quiet "$REMOTE" "+refs/heads/$BRANCH:$TIP_REF" || return 1
  if [[ -d "$WORKTREE" ]]; then
    git -C "$WORKTREE" reset --quiet --hard "$TIP_REF" || return 1
    git -C "$WORKTREE" clean --quiet -fdx || return 1
  else
    git worktree add --quiet --detach "$WORKTREE" "$TIP_REF" || return 1
  fi
}

apply_change() {
  rm -rf "${WORKTREE:?}/${PREVIEW_DIR:?}" || return 1
  if [[ "$ACTION" == publish ]]; then
    mkdir -p "$WORKTREE/$PREVIEW_DIR" || return 1
    cp -R "$BUILD_DIR/." "$WORKTREE/$PREVIEW_DIR/" || return 1
    # Without it GitHub Pages runs Jekyll, which hides the build's _next/ folder.
    touch "$WORKTREE/.nojekyll" || return 1
  fi
  git -C "$WORKTREE" add --all || return 1
}

commit_and_push() {
  if git -C "$WORKTREE" diff --cached --quiet; then
    echo "$PREVIEW_DIR: nothing to change on $BRANCH."
    return 0
  fi
  # Environment identity beats `git -c user.*`, so set both halves here: gh-pages commits are always the bot's.
  GIT_AUTHOR_NAME="$BOT_NAME" GIT_AUTHOR_EMAIL="$BOT_EMAIL" GIT_COMMITTER_NAME="$BOT_NAME" GIT_COMMITTER_EMAIL="$BOT_EMAIL" \
    git -C "$WORKTREE" commit --quiet -m "$MESSAGE" || return 1
  git -C "$WORKTREE" push --quiet "$REMOTE" "HEAD:refs/heads/$BRANCH" || return 1
  echo "$PREVIEW_DIR: pushed to $BRANCH ($ACTION)."
}

attempt() {
  checkout_tip && apply_change && commit_and_push
}

main() {
  if ! branch_exists; then
    if [[ "$ACTION" == remove ]]; then
      echo "There is no $BRANCH branch, so there is no preview to remove."
      return 0
    fi
    echo "There is no $BRANCH branch yet: deploy main once before publishing previews." >&2
    return 1
  fi
  local attempt_number
  for ((attempt_number = 1; attempt_number <= MAX_ATTEMPTS; attempt_number++)); do
    if attempt; then
      return 0
    fi
    echo "Attempt $attempt_number of $MAX_ATTEMPTS failed; another job probably updated $BRANCH first." >&2
    if ((attempt_number < MAX_ATTEMPTS)); then
      sleep "$((RETRY_DELAY_SECONDS * attempt_number))"
    fi
  done
  echo "Gave up on $PREVIEW_DIR after $MAX_ATTEMPTS attempts." >&2
  return 1
}

main

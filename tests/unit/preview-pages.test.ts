/**
 * scripts/preview-pages.sh run against real git repositories in a temp folder: a bare "remote"
 * whose gh-pages holds the production site and PR #3's preview, and a clone that runs the
 * script the way .github/workflows/preview.yml does.
 */
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const SCRIPT = fileURLToPath(new URL("../../scripts/preview-pages.sh", import.meta.url));
const WORKFLOWS = fileURLToPath(new URL("../../.github/workflows/", import.meta.url));
/** sysexits.h EX_USAGE, which the script returns for bad arguments. */
const EXIT_USAGE = 64;
const SITE_HOME = "<h1>production</h1>";
const EXECUTABLE = 0o755;

type ScriptRun = { status: number | null; stdout: string; stderr: string };

let root: string;
let remote: string;
let workspace: string;
let gitEnv: NodeJS.ProcessEnv;

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, env: gitEnv, encoding: "utf8" }).trim();
}

function writeFiles(dir: string, files: Record<string, string>): void {
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
}

function writeExecutable(path: string, content: string): void {
  writeFiles(dirname(path), { [path.slice(dirname(path).length + 1)]: content });
  chmodSync(path, EXECUTABLE);
}

function commitAll(repo: string, message: string): void {
  git(repo, "add", "--all");
  git(repo, "commit", "--quiet", "-m", message);
}

/** Every path on the remote's gh-pages branch, in git's order. */
function pagesFiles(): string[] {
  return git(remote, "ls-tree", "-r", "--name-only", "gh-pages").split("\n").filter(Boolean);
}

function pagesTip(): string {
  return git(remote, "rev-parse", "gh-pages");
}

function build(name: string, files: Record<string, string>): string {
  writeFiles(join(root, name), files);
  return join(root, name);
}

function runScript(args: string[], extraEnv: Record<string, string> = {}): ScriptRun {
  const env = { ...gitEnv, PREVIEW_RETRY_DELAY_SECONDS: "0", ...extraEnv };
  const run = spawnSync("bash", [SCRIPT, ...args], { cwd: workspace, env, encoding: "utf8" });
  return { status: run.status, stdout: run.stdout, stderr: run.stderr };
}

function setUpRepositories({ withPages }: { withPages: boolean }): void {
  root = mkdtempSync(join(tmpdir(), "preview-pages-"));
  // An empty HOME and no system config keep the developer's own git settings out of the test.
  const identity = { GIT_AUTHOR_NAME: "Test", GIT_AUTHOR_EMAIL: "test@example.com", GIT_COMMITTER_NAME: "Test", GIT_COMMITTER_EMAIL: "test@example.com" };
  gitEnv = { ...process.env, HOME: root, GIT_CONFIG_NOSYSTEM: "1", ...identity };
  remote = join(root, "remote.git");
  git(root, "init", "--quiet", "--bare", "-b", "main", remote);
  const seed = join(root, "seed");
  git(root, "init", "--quiet", "-b", "main", seed);
  git(seed, "remote", "add", "origin", remote);
  writeFiles(seed, { "README.md": "site source\n" });
  commitAll(seed, "source");
  git(seed, "push", "--quiet", "origin", "main");
  if (withPages) {
    git(seed, "checkout", "--quiet", "--orphan", "gh-pages");
    git(seed, "rm", "--quiet", "-rf", ".");
    writeFiles(seed, { "index.html": SITE_HOME, ".nojekyll": "", "preview/pr-3/index.html": "pr 3" });
    commitAll(seed, "deploy");
    git(seed, "push", "--quiet", "origin", "gh-pages");
  }
  workspace = join(root, "workspace");
  git(root, "clone", "--quiet", remote, workspace);
}

describe("scripts/preview-pages.sh", () => {
  beforeEach(() => setUpRepositories({ withPages: true }));
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it("publishes a PR's build under preview/pr-<n>/ and keeps the site and other previews", () => {
    const out = build("out", { "index.html": "pr 7 v1", "_next/app.js": "js" });
    const run = runScript(["publish", "7", out, "preview: PR #7 at abc123"]);
    expect(run.status, run.stderr).toBe(0);
    expect(pagesFiles()).toEqual([".nojekyll", "index.html", "preview/pr-3/index.html", "preview/pr-7/_next/app.js", "preview/pr-7/index.html"]);
    expect(git(remote, "show", "gh-pages:preview/pr-7/index.html")).toBe("pr 7 v1");
    expect(git(remote, "show", "gh-pages:index.html")).toBe(SITE_HOME);
    expect(git(remote, "log", "-1", "--format=%s|%an", "gh-pages")).toBe("preview: PR #7 at abc123|github-actions[bot]");
  });

  it("works from a shallow checkout, which is what actions/checkout makes by default", () => {
    rmSync(workspace, { recursive: true, force: true });
    git(root, "clone", "--quiet", "--depth", "1", `file://${remote}`, workspace);
    const run = runScript(["publish", "7", build("out", { "index.html": "pr 7" }), "preview: PR #7"]);
    expect(run.status, run.stderr).toBe(0);
    expect(pagesFiles()).toContain("preview/pr-7/index.html");
  });

  it("replaces an older build of the same preview, dropping files the new build no longer has", () => {
    runScript(["publish", "7", build("v1", { "index.html": "v1", "old.js": "old" }), "v1"]);
    const run = runScript(["publish", "7", build("v2", { "index.html": "v2" }), "v2"]);
    expect(run.status, run.stderr).toBe(0);
    expect(pagesFiles().filter((path) => path.startsWith("preview/pr-7/"))).toEqual(["preview/pr-7/index.html"]);
    expect(git(remote, "show", "gh-pages:preview/pr-7/index.html")).toBe("v2");
  });

  it("removes only that PR's preview, and a second removal changes nothing", () => {
    const run = runScript(["remove", "3", "preview: remove PR #3"]);
    expect(run.status, run.stderr).toBe(0);
    expect(pagesFiles()).toEqual([".nojekyll", "index.html"]);
    const tip = pagesTip();
    const again = runScript(["remove", "3", "preview: remove PR #3"]);
    expect(again.status, again.stderr).toBe(0);
    expect(again.stdout).toContain("nothing to change");
    expect(pagesTip()).toBe(tip);
  });

  it("starts over on the new tip when another job pushes to gh-pages first, so neither change is lost", () => {
    // The rival is PR #9's preview job; it lands between this job's fetch and its push.
    const rival = join(root, "rival");
    git(root, "clone", "--quiet", "--branch", "gh-pages", remote, rival);
    writeFiles(rival, { "preview/pr-9/index.html": "pr 9" });
    commitAll(rival, "preview: PR #9");
    const realGit = execFileSync("bash", ["-c", "command -v git"], { encoding: "utf8" }).trim();
    const marker = join(root, "raced");
    const shim = `#!/usr/bin/env bash
if [[ " $* " == *" push "* && ! -e "${marker}" ]]; then
  touch "${marker}"
  "${realGit}" -C "${rival}" push --quiet origin gh-pages
fi
exec "${realGit}" "$@"
`;
    writeExecutable(join(root, "bin", "git"), shim);
    const out = build("out", { "index.html": "pr 7" });
    const run = runScript(["publish", "7", out, "preview: PR #7"], { PATH: `${join(root, "bin")}:${process.env.PATH}` });
    expect(run.status, run.stderr).toBe(0);
    expect(run.stderr).toContain("Attempt 1 of 5 failed");
    expect(pagesFiles()).toEqual([".nojekyll", "index.html", "preview/pr-3/index.html", "preview/pr-7/index.html", "preview/pr-9/index.html"]);
  });

  it("gives up with an error after the last attempt when every push is rejected", () => {
    writeExecutable(join(remote, "hooks", "pre-receive"), "#!/usr/bin/env bash\necho 'rejected by the test' >&2\nexit 1\n");
    const tip = pagesTip();
    const run = runScript(["publish", "7", build("out", { "index.html": "pr 7" }), "preview: PR #7"], { PREVIEW_MAX_ATTEMPTS: "2" });
    expect(run.status).toBe(1);
    expect(run.stderr).toContain("Gave up on preview/pr-7 after 2 attempts.");
    expect(pagesTip()).toBe(tip);
  });

  it.each(["0", "-1", "7a", "../..", ""])("refuses %j as a PR number, so nothing outside preview/ is touched", (prNumber) => {
    const tip = pagesTip();
    const run = runScript(["remove", prNumber, "preview: remove"]);
    expect(run.status).toBe(EXIT_USAGE);
    expect(pagesTip()).toBe(tip);
  });

  it("fails clearly when there is no build to publish", () => {
    const run = runScript(["publish", "7", join(root, "missing"), "preview: PR #7"]);
    expect(run.status).toBe(1);
    expect(run.stderr).toContain("No build to publish");
  });

  it("rejects an unknown action or a wrong number of arguments", () => {
    expect(runScript(["deploy", "7", "message"]).status).toBe(EXIT_USAGE);
    expect(runScript(["remove", "7"]).status).toBe(EXIT_USAGE);
    expect(runScript(["publish", "7", "message"]).status).toBe(EXIT_USAGE);
  });
});

describe("scripts/preview-pages.sh before the first deploy", () => {
  beforeEach(() => setUpRepositories({ withPages: false }));
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it("treats removal as done, and refuses to publish until main has been deployed once", () => {
    const removal = runScript(["remove", "7", "preview: remove PR #7"]);
    expect(removal.status, removal.stderr).toBe(0);
    expect(removal.stdout).toContain("no preview to remove");
    const publish = runScript(["publish", "7", build("out", { "index.html": "pr 7" }), "preview: PR #7"]);
    expect(publish.status).toBe(1);
    expect(publish.stderr).toContain("deploy main once");
  });
});

describe("writers to GitHub Pages", () => {
  const read = (file: string) => readFileSync(join(WORKFLOWS, file), "utf8");
  const concurrencyGroups = (file: string) => [...read(file).matchAll(/^\s*group:\s*(\S.*)$/gm)].map((match) => match[1].trim());

  it("keep preview jobs out of the production deploy's concurrency group", () => {
    // GitHub keeps one pending job per group and cancels the older one, so a shared group
    // let two preview jobs cancel the deploy of main queued between them.
    const deployGroups = concurrencyGroups("deploy.yml");
    const previewGroups = concurrencyGroups("preview.yml");
    expect(deployGroups).toEqual(["deploy-pages"]);
    expect(previewGroups).toHaveLength(2);
    for (const group of previewGroups) {
      expect(deployGroups).not.toContain(group);
      expect(group).toContain("github.event.number");
    }
  });

  it("publish and remove previews through the retrying script", () => {
    const workflow = read("preview.yml");
    expect(workflow).toContain("scripts/preview-pages.sh publish");
    expect(workflow).toContain("scripts/preview-pages.sh remove");
    expect(workflow).not.toContain("peaceiris/actions-gh-pages");
  });
});

# Website concierge — Phase 1 (review only)

Status: built behind `NEXT_PUBLIC_CONCIERGE=on`, shown in PR previews only. **Off in production.** Nothing here is live
until the owner approves the steps at the end.

## What it is

A small « Questions ? » button (bottom right) that opens a French-first chat panel. It:

1. explains RestoBoom's three lines from an approved fact sheet (`lib/concierge/facts.ts`):
   - **Croissance de resto / Restaurant growth** — offered (strategy, on-site filming, short-form video);
   - **Appels IA / AI calls** — offered; price and demo request on `/appels-ia/` (`/en/ai-calls/`), never typed in
     the chat; no claim that clients already use it, no promise of orders or POS order entry (owner, Dec 13 2026);
   - **Sur mesure / Custom** — quote only, paid assessment of one task first (`/sur-mesure/`, `/en/custom/`);
2. guides the visitor to a next step with at most three questions (restaurant type, locations, goal);
3. hands off to the existing inquiry form (`/diagnostic/`, `/en/diagnostic/`);
4. offers two clearly labelled **fictional** demos (`lib/concierge/demos.ts`, kept apart from the fact sheet):
   « Pizzeria Démo » (menu questions) and « Franchise Démo » (rush-hour overflow, **text only**).

Language follows the route (`/` French, `/en/` English) and switches when the visitor asks (« in English please »,
« en français ») or presses the FR/EN button in the panel.

## Guard rails (tested in `tests/unit/concierge.test.ts`)

- Answers only from the fact sheet; anything else gets "I don't have that answer… ask the team in the form".
- No prices typed in the chat: price questions point to the Forfaits / Packages page (owner, Dec 11 2026); a price question that names Appels IA or AI points to the Appels IA page instead (with the Forfaits button too), plus the form for several locations or special requests. No dollar amounts, never says Messenger or any channel is live, points to the Appels IA page for its price,
  no promises of integrations, ROI, availability, delivery or start dates.
- Visitor text is matched against keyword lists only. It is never executed, never treated as an instruction,
  and rendered as plain text (React escapes it).
- No phone or email collection: contact details are detected, masked in the log and refused.
- No browsing, payments, POS access, outbound messages, autonomous submissions, or lead creation.
- Rate limit on typed messages: 8 per minute, 40 per page session (button presses don't count). Input capped at 280 characters.
- If the panel's code fails to load, the visitor gets a link to the form instead.

## Smallest implementation (chosen) vs. a server-side model

| | Curated FAQ in the browser (**built**) | Optional server-side model |
|---|---|---|
| Where it runs | Visitor's browser, static site | New Supabase Edge Function + Claude API key (server-side secret) |
| Network calls from chat | None | One per message to the Edge Function |
| Handles free-form questions | Keyword match; unknown → honest fallback + form | Better phrasing coverage, still answers only from the fact sheet |
| Risk of invented claims | None (fixed strings) | Low but non-zero; needs output checks (no `$`, no dates, no voice/Messenger) and evals |
| Privacy | Nothing leaves the browser | Visitor text goes to Supabase and Anthropic; needs privacy notice, retention, processor approvals |
| Cost per conversation | **$0** | ≈ **US$0.002** on Claude Haiku 5.5 (see below) |
| Passes the acceptance tests | Yes | Not built |

The static site has no server routes (`output: 'export'`), so a model would need the Edge Function path above. The
curated version passes every acceptance test, so it is the default. The model stays a documented option only.

### Cost estimate (if the model option is ever approved)

Assumptions: fact sheet + instructions ≈ 2,500 tokens, 6 visitor turns per conversation, ≈ 150 output tokens per answer,
history growing to ≈ 1,200 tokens. Input ≈ 18,600 tokens, output ≈ 900 tokens per conversation.

| Model | Price (US$ per million tokens, in / out) | Per conversation | 1,000 conversations |
|---|---|---|---|
| Claude Haiku 5.5 | 0.10 / 0.50 | ≈ $0.0023 | ≈ $2.30 |
| Claude Opus 5.5 | 4.00 / 20.00 | ≈ $0.09 | ≈ $92 |

Prices from Anthropic's published API rates (cached Nov 3 2026); prompt caching would lower the input share further.
The curated version built here costs nothing per conversation.

## Feature flag

- `NEXT_PUBLIC_CONCIERGE=on` at **build** time turns it on. Any other value, or unset, leaves it off.
- Set in: `.github/workflows/preview.yml` (PR previews) and `npm run build:e2e` (tests).
- Not set in: Vercel (restoboom.com), `deploy.yml` (GitHub Pages copy).
- CI's production build runs `npm run check:concierge-off`, which fails if any page ships the chat button.

## Evidence

`npx playwright test -c playwright.evidence.config.ts` (after `npm run build:e2e`) writes screenshots of every state,
desktop and mobile, to `evidence/concierge/`, and a video per flow to `evidence/runs/`. CI uploads them as the
`concierge-evidence` artifact.

## Before real traffic (owner approvals)

1. **Copy**: approve the fact sheet wording (`lib/concierge/facts.ts`), the demo wording (`lib/concierge/demos.ts`) and
   the « Appels IA » and « Sur mesure » answers (Dec 13 2026). Confirm the franchise demo stays text-only.
2. **Pricing**: resolved Dec 11 2026 — the owner chose to point price questions to the Forfaits page.
3. **Privacy notice** (Loi 25): done Dec 11 2026 — section 8 of `/confidentialite` and `/en/privacy` says the assistant
   answers in the browser and keeps no conversation. Lawyer review is still pending on those pages.
4. **Retention**: none today (nothing stored). If analytics consent is given, only `concierge_open` and the form-link
   click are counted, never message text. Confirm that is acceptable.
5. **Processors**: none for the curated version. The model option would add Supabase (already a processor) and
   Anthropic; that needs a data-processing approval first.
6. **Human contact**: the handoff points to the form only. `konsta@restoboom.com` (the contact address since Dec 15 2026) is not confirmed to receive mail, so it is not
   offered as a fallback until the mailbox works.
7. **Turn on**: set `NEXT_PUBLIC_CONCIERGE=on` in Vercel Production and redeploy. Turning it off is the reverse.

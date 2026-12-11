# Phase 2 — Facebook Messenger channel (spec only, nothing built)

Nothing in this document is built, connected or enabled. Every step that touches a Facebook Page waits for the owner.

## Scope

- A **separate channel**: its own Edge Function (webhook), its own config, its own logs. It reuses the approved answer
  library (`lib/concierge/facts.ts`, moved to a shared package) and the same handoff rules: unknown → "ask the team",
  no prices, no voice AI, no promises of integrations, ROI, availability or dates.
- Answers in the visitor's language (FR default), same keyword engine first; a model only if Phase 1's model option is
  approved separately.
- Handoff: when a person asks for a human, the bot stops replying in that thread and flags it for the team in Meta
  Business Suite (Handover Protocol / Page inbox). The bot never claims a human will reply by a given time.

## Meta requirements to verify before building (checked Dec 11 2026; re-check at build time)

| Topic | What Meta's docs say | Source |
|---|---|---|
| Permissions | `pages_show_list`, `pages_manage_metadata`, `pages_messaging`, `pages_read_engagement`, `business_management` (dependency of `pages_messaging`). The token's user needs the Page's MESSAGING and MODERATE tasks. | Messenger Platform overview |
| App Review | Standard Access covers people with a role on the app or Page. Advanced Access (needed to answer the public) requires App Review; Business Verification if used by people without a role. The overview notes App Review is not required if you only message for your own Page — confirm for RestoBoom's case. | Messenger Platform overview |
| Webhook | HTTPS with a valid certificate (no self-signed); GET verification with `hub.verify_token` / `hub.challenge`; validate `X-Hub-Signature-256` (HMAC-SHA256 with the app secret); answer 200 within 5 s; retries mean deduplicate; out-of-order delivery possible (order by `timestamp`); failures for 1 h disable the webhook. Fields: `messages`, `messaging_postbacks`, `messaging_handovers`, `standby` at minimum. | Messenger Platform webhooks |
| Reply window | Standard messaging window: 24 h after the person's last message. Ads (Click-to-Messenger) can extend it up to 7 days. | Messenger Platform overview |
| Message tags | Per a third-party summary (not Meta): since Apr 27 2026 only `HUMAN_AGENT` remains (a person, not a bot, may reply up to 7 days later; needs Meta's Human Agent permission); `CONFIRMED_EVENT_UPDATE`, `ACCOUNT_UPDATE`, `POST_PURCHASE_UPDATE` rejected. **Verify in Meta's docs before relying on it.** | replyninja.net blog |

The bot only replies inside the 24-hour window and never uses tags. No promotional or follow-up messages.

## Owner approvals required (in order)

1. Approve Phase 2 scope and wording.
2. Create or choose the Meta app; owner connects the RestoBoom Page (owner signs in; Claude never does).
3. App Review / Business Verification submission, if Meta requires it for RestoBoom's case.
4. Privacy notice update (Messenger conversations, retention period, processors: Meta, Supabase, and Anthropic if a model
   is used).
5. **Importing past messages: off by default.** Only with a separate yes, and with a retention limit.
6. **Sending any reply: off by default.** First run in "shadow mode" (drafts logged for owner review, nothing sent),
   then on with the owner's yes.

## Future restaurant-client version (per client)

- One config per brand and per location: approved fact sheet, hours, menu facts, handoff contact.
- Credentials per Page, stored as server-side secrets per tenant; never shared across clients.
- Conversation history scoped per Page and location, with each client's own retention setting and deletion on request.
- Each client approves their own fact sheet and the go-live; demos stay fictional and labelled.

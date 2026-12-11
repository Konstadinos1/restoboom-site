/**
 * POST /functions/v1/diagnostic-lead — server-side lead intake for the static site.
 *
 * Deploy: supabase functions deploy diagnostic-lead --no-verify-jwt
 * Secrets (all optional): ALLOWED_ORIGINS (defaults to restoboom.com + the GitHub Pages copy),
 * IP_HASH_SALT (defaults to the service-role key), LEAD_WEBHOOK_URL,
 * RESEND_API_KEY + LEAD_ALERT_TO (email alert per lead; LEAD_ALERT_FROM optional, see alert.ts).
 * Logic lives in handler.ts so it can be tested without a running server.
 */
import { handleLeadRequest } from "./handler.ts";

Deno.serve(handleLeadRequest);

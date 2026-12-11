/**
 * /functions/v1/restoboom-admin — backend for restoboom.com/admin (see handler.ts for routes).
 *
 * Deploy: supabase functions deploy restoboom-admin --no-verify-jwt
 *   (no Supabase JWT: the function checks its own signed session token)
 * Secret (required): RESTOBOOM_ADMIN_PASSWORD, at least 12 characters. Until it is set every
 *   route answers 503 not_configured. Changing it signs every session out.
 * Secret (optional): ADMIN_ALLOWED_ORIGINS, comma-separated (default https://restoboom.com).
 * Uses the shared admin_login_* SQL functions (CyberSentinelPro migration 003) for the lockout.
 */
import { handleAdminRequest } from "./handler.ts";

Deno.serve(handleAdminRequest);

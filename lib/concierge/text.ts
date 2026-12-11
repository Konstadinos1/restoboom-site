/** Text helpers for the concierge: matching is accent- and case-insensitive, and nothing personal is echoed back. */

/** Hard cap on a visitor message, enforced by the input and again by the engine. */
export const MAX_MESSAGE_LENGTH = 280;

const EMAIL_PATTERN = /[^\s@]+@[^\s@]+\.[^\s@]+/g;
// 10 or 11 digits, with the usual separators: (514) 555-0123, 514.555.0123, +1 514 555 0123.
const PHONE_PATTERN = /(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g;

export function normalizeForMatching(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9+]+/g, " ")
    .trim();
}

export function clampMessage(text: string): string {
  return text.replace(/\s+/g, " ").trim().slice(0, MAX_MESSAGE_LENGTH);
}

export function containsContactDetails(text: string): boolean {
  return new RegExp(EMAIL_PATTERN.source).test(text) || new RegExp(PHONE_PATTERN.source).test(text);
}

/** What the chat log shows for a visitor message: emails and phone numbers are masked, never stored. */
export function maskContactDetails(text: string, mask: string): string {
  return text.replace(EMAIL_PATTERN, mask).replace(PHONE_PATTERN, mask);
}

/** True when a keyword (already normalized) appears as whole words in the normalized text. */
export function hasKeyword(normalizedText: string, keyword: string): boolean {
  return ` ${normalizedText} `.includes(` ${keyword} `);
}

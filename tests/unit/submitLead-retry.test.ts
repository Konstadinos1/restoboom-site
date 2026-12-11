import { afterEach, describe, expect, it, vi } from "vitest";
import { LEAD_RETRY_DELAY_MS, LEAD_TIMEOUT_MS, isTransientFailure, submitLead, submitLeadWithRetry } from "@/lib/submitLead";
import { leadSchema } from "@/lib/lead";

const lead = leadSchema.parse({ name: "Julie", email: "julie@resto.ca", restaurant: "Resto", locale: "fr", consent: true });
const endpoint = "https://abc.supabase.co/functions/v1/diagnostic-lead";
const noWait = vi.fn(async () => undefined);

/** A fetch that answers each call with the next status in the list; "throw" simulates a dropped connection. */
function scriptedFetch(...steps: (number | "throw")[]) {
  const queue = [...steps];
  return vi.fn(async () => {
    const step = queue.shift();
    if (step === undefined) throw new Error("unexpected extra request");
    if (step === "throw") throw new TypeError("Failed to fetch");
    return new Response(null, { status: step });
  }) as unknown as typeof fetch & { mock: { calls: unknown[] } };
}

afterEach(() => {
  vi.useRealTimers();
  noWait.mockClear();
});

describe("isTransientFailure", () => {
  it("retries only what a second attempt can fix", () => {
    expect(isTransientFailure("network")).toBe(true);
    expect(isTransientFailure("server")).toBe(true);
    for (const reason of ["rate_limited", "invalid", "not_configured", "timeout"] as const) expect(isTransientFailure(reason)).toBe(false);
  });
});

describe("submitLeadWithRetry", () => {
  it("saves the lead when a cold Edge Function fails once with a 500", async () => {
    const f = scriptedFetch(500, 201);
    const onRetry = vi.fn();
    await expect(submitLeadWithRetry(lead, { endpoint }, { fetchImpl: f, sleep: noWait, onRetry })).resolves.toEqual({ ok: true, via: "endpoint" });
    expect(f.mock.calls).toHaveLength(2);
    expect(onRetry).toHaveBeenCalledWith("server");
    expect(noWait).toHaveBeenCalledWith(LEAD_RETRY_DELAY_MS);
  });

  it("saves the lead when the phone's connection drops on the first try", async () => {
    const f = scriptedFetch("throw", 201);
    await expect(submitLeadWithRetry(lead, { endpoint }, { fetchImpl: f, sleep: noWait })).resolves.toEqual({ ok: true, via: "endpoint" });
  });

  it("gives up after one retry and reports the second failure", async () => {
    const f = scriptedFetch(500, "throw");
    await expect(submitLeadWithRetry(lead, { endpoint }, { fetchImpl: f, sleep: noWait })).resolves.toEqual({ ok: false, reason: "network" });
    expect(f.mock.calls).toHaveLength(2);
  });

  it.each([
    [429, "rate_limited"],
    [422, "invalid"],
  ] as const)("does not retry HTTP %i (%s)", async (status, reason) => {
    const f = scriptedFetch(status);
    const onRetry = vi.fn();
    await expect(submitLeadWithRetry(lead, { endpoint }, { fetchImpl: f, sleep: noWait, onRetry })).resolves.toEqual({ ok: false, reason });
    expect(f.mock.calls).toHaveLength(1);
    expect(onRetry).not.toHaveBeenCalled();
  });

  it("sends once when the first attempt succeeds", async () => {
    const f = scriptedFetch(201);
    await submitLeadWithRetry(lead, { endpoint }, { fetchImpl: f, sleep: noWait });
    expect(f.mock.calls).toHaveLength(1);
    expect(noWait).not.toHaveBeenCalled();
  });

  it("does not retry when nothing is configured", async () => {
    await expect(submitLeadWithRetry(lead, {}, { sleep: noWait })).resolves.toEqual({ ok: false, reason: "not_configured" });
    expect(noWait).not.toHaveBeenCalled();
  });
});

describe("timeout", () => {
  it("reports a hung request as timeout (not retried) instead of a generic network error", async () => {
    vi.useFakeTimers();
    const hang = vi.fn((_url: string, init?: RequestInit) =>
      new Promise<Response>((_resolve, reject) => init?.signal?.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")))),
    ) as unknown as typeof fetch;
    const pending = submitLeadWithRetry(lead, { endpoint }, { fetchImpl: hang, sleep: noWait });
    await vi.advanceTimersByTimeAsync(LEAD_TIMEOUT_MS);
    await expect(pending).resolves.toEqual({ ok: false, reason: "timeout" });
    expect(noWait).not.toHaveBeenCalled();
  });

  it("keeps plain submitLead's single attempt", async () => {
    const f = scriptedFetch(500);
    await expect(submitLead(lead, { endpoint }, f)).resolves.toEqual({ ok: false, reason: "server" });
    expect(f.mock.calls).toHaveLength(1);
  });
});

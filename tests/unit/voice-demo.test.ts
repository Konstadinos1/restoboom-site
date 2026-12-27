import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import DemoCall from "@/components/services/DemoCall";
import type { DemoCallConfig } from "@/lib/demoCall";
import { canUseMicrophone, isWidgetShown, loadVoiceWidget, VOICE_DEMO_ATTR, VOICE_WIDGET_SRC, WIDGET_TIMEOUT_MS } from "@/lib/voiceDemo";

const AGENT = "CA_9PP9wSPGPDLB";
const OPTIONS = { agentId: AGENT, listeningText: "On vous écoute…", color: "#d3261a" };

/** Just enough of a page to load the widget into: one place for its wrapper, one list of added scripts. */
function fakePage() {
  const scripts: { src: string; attrs: Record<string, string>; fail: () => void }[] = [];
  const html: Record<string, string> = {};
  const state = { wrapper: false, buttons: 0 };
  const widgetStyle: Record<string, string> = {};
  const root = () => ({ childElementCount: state.buttons, style: { setProperty: (k: string, v: string) => (widgetStyle[k] = v) } });
  const doc = {
    documentElement: { setAttribute: (k: string, v: string) => (html[k] = v) },
    getElementById: () => (state.wrapper ? { shadowRoot: { querySelector: root } } : null),
    createElement: () => {
      const attrs: Record<string, string> = {};
      const script = { src: "", attrs, fail: () => {}, setAttribute: (k: string, v: string) => (attrs[k] = v), addEventListener: (_: string, fn: () => void) => (script.fail = fn) };
      return script;
    },
    body: { appendChild: (el: (typeof scripts)[number]) => scripts.push(el) },
  };
  return { doc: doc as unknown as Document, scripts, html, state, widgetStyle };
}

const navigatorWith = (getUserMedia: unknown) => ({ mediaDevices: { getUserMedia } }) as unknown as Navigator;

describe("canUseMicrophone", () => {
  const allowing = (allowed: boolean) => ({ featurePolicy: { allowsFeature: () => allowed } }) as unknown as Document;

  it("is true when the browser has a microphone API and nothing blocks it", () => {
    expect(canUseMicrophone(allowing(true), navigatorWith(() => {}))).toBe(true);
    expect(canUseMicrophone({} as Document, navigatorWith(() => {}))).toBe(true);
  });

  it("is false when a site header blocks the microphone, or the browser has no microphone API", () => {
    expect(canUseMicrophone(allowing(false), navigatorWith(() => {}))).toBe(false);
    expect(canUseMicrophone({} as Document, {} as Navigator)).toBe(false);
  });
});

describe("loadVoiceWidget", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("adds LiveKit's script with the agent id and the French listening text, then resolves once the button shows", async () => {
    const page = fakePage();
    const loaded = loadVoiceWidget(page.doc, OPTIONS);
    expect(page.scripts).toHaveLength(1);
    expect(page.scripts[0].src).toBe(VOICE_WIDGET_SRC);
    expect(page.scripts[0].attrs).toMatchObject({ "data-lk-agent": AGENT, "data-lk-listening-text": "On vous écoute…" });
    Object.assign(page.state, { wrapper: true, buttons: 1 });
    await vi.advanceTimersByTimeAsync(300);
    await expect(loaded).resolves.toBe(true);
    expect(page.html[VOICE_DEMO_ATTR]).toBe("on");
    expect(page.widgetStyle["pointer-events"]).toBe("auto");
  });

  it("resolves false when LiveKit refuses the site: its wrapper is there but stays empty", async () => {
    const page = fakePage();
    const loaded = loadVoiceWidget(page.doc, OPTIONS);
    page.state.wrapper = true;
    await vi.advanceTimersByTimeAsync(WIDGET_TIMEOUT_MS + 300);
    await expect(loaded).resolves.toBe(false);
    expect(isWidgetShown(page.doc)).toBe(false);
    expect(page.html[VOICE_DEMO_ATTR]).toBeUndefined();
  });

  it("resolves false at once when the script can't load (offline, ad blocker)", async () => {
    const page = fakePage();
    const loaded = loadVoiceWidget(page.doc, OPTIONS);
    page.scripts[0].fail();
    await expect(loaded).resolves.toBe(false);
  });

  it("never loads the widget twice on one page", async () => {
    const page = fakePage();
    Object.assign(page.state, { wrapper: true, buttons: 1 });
    const loaded = loadVoiceWidget(page.doc, OPTIONS);
    await vi.advanceTimersByTimeAsync(300);
    await expect(loaded).resolves.toBe(true);
    expect(page.scripts).toHaveLength(0);
  });
});

describe("the demo section", () => {
  const render = (config: Partial<DemoCallConfig>, locale: "fr" | "en" = "fr") =>
    renderToStaticMarkup(createElement(DemoCall, { locale, config: { phone: null, agent: null, audio: { fr: null, en: null }, ...config } }));

  it("with an assistant and no number: offers to talk, and drops the « number coming soon » box", () => {
    const html = render({ agent: AGENT });
    expect(html).toContain("Parlez à la démo.");
    expect(html).toContain("Parler à l&#x27;assistant IA");
    expect(html).not.toContain("demo-number-soon");
    expect(render({ agent: AGENT }, "en")).toContain("Talk to the AI assistant");
  });

  it("does not load anything from LiveKit before the visitor asks", () => {
    expect(render({ agent: AGENT })).not.toContain("cloud.livekit.io");
  });

  it("with an assistant and a number: shows both", () => {
    const html = render({ agent: AGENT, phone: { e164: "+15145550100", display: "(514) 555-0100" } });
    expect(html).toContain('data-testid="voice-demo"');
    expect(html).toContain("tel:+15145550100");
  });

  it("with neither (production today): unchanged, the number is coming soon", () => {
    const html = render({});
    expect(html).toContain("Voir un exemple d&#x27;appel.");
    expect(html).toContain("demo-number-soon");
    expect(html).not.toContain("voice-demo");
  });
});

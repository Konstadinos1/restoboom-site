/**
 * Loads LiveKit's hosted voice widget for the Appels IA demo. It loads on the visitor's click only, so nobody's browser
 * contacts LiveKit before they ask for the demo. LiveKit decides which sites may show the widget (its allowed origins)
 * and holds the keys; the page only names a public agent id.
 */
export const VOICE_WIDGET_SRC = "https://cloud.livekit.io/embed-popup.js";
/** Element the widget adds to the page, with its button inside an open shadow root. */
const WRAPPER_ID = "lk-embed-wrapper";
const WIDGET_ROOT = "[data-embed-popup]";
const POLL_MS = 250;
/** The widget reports a refused site or a used-up plan in the console only, so an empty widget after this long means no demo. */
export const WIDGET_TIMEOUT_MS = 15_000;
/** Set on <html> once the widget shows, so the site's own chat button makes room for it (globals.css). */
export const VOICE_DEMO_ATTR = "data-voice-demo";

export type VoiceWidgetOptions = { agentId: string; listeningText: string; color: string; timeoutMs?: number };

type PolicyDocument = Document & { featurePolicy?: { allowsFeature: (feature: string) => boolean } };

/** False when the browser has no microphone access here: an old browser, a page without HTTPS, or a site header that blocks it. */
export function canUseMicrophone(doc: Document, nav: Navigator): boolean {
  if (!nav.mediaDevices?.getUserMedia) return false;
  return (doc as PolicyDocument).featurePolicy?.allowsFeature("microphone") ?? true;
}

function widgetRoot(doc: Document): HTMLElement | null {
  return doc.getElementById(WRAPPER_ID)?.shadowRoot?.querySelector<HTMLElement>(WIDGET_ROOT) ?? null;
}

export function isWidgetShown(doc: Document): boolean {
  return (widgetRoot(doc)?.childElementCount ?? 0) > 0;
}

/** globals.css stretches the widget's wrapper over the page and lets clicks through it; the widget itself must still get them. */
function acceptClicks(doc: Document) {
  widgetRoot(doc)?.style.setProperty("pointer-events", "auto");
}

function addWidgetScript(doc: Document, { agentId, listeningText, color }: VoiceWidgetOptions): HTMLScriptElement {
  const script = doc.createElement("script");
  script.src = VOICE_WIDGET_SRC;
  script.setAttribute("data-lk-agent", agentId);
  script.setAttribute("data-lk-theme", "light");
  script.setAttribute("data-lk-color", color);
  script.setAttribute("data-lk-listening-text", listeningText);
  doc.body.appendChild(script);
  return script;
}

/** Resolves true once the widget's button is on the page, false if it can't load, is refused or never shows. */
export function loadVoiceWidget(doc: Document, options: VoiceWidgetOptions): Promise<boolean> {
  return new Promise((resolve) => {
    const deadline = Date.now() + (options.timeoutMs ?? WIDGET_TIMEOUT_MS);
    const settle = (shown: boolean) => {
      clearInterval(poll);
      if (shown) {
        acceptClicks(doc);
        doc.documentElement.setAttribute(VOICE_DEMO_ATTR, "on");
      }
      resolve(shown);
    };
    const poll = setInterval(() => {
      if (isWidgetShown(doc)) settle(true);
      else if (Date.now() >= deadline) settle(false);
    }, POLL_MS);
    // The widget stays on the page when the visitor moves between pages, and refuses to load twice.
    if (doc.getElementById(WRAPPER_ID)) return;
    addWidgetScript(doc, options).addEventListener("error", () => settle(false));
  });
}

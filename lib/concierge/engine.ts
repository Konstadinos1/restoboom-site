/**
 * The concierge's decision logic: pure and synchronous, so every answer is unit-tested and nothing leaves the
 * browser. Visitor text is only ever matched against keyword lists; it is never treated as an instruction, never
 * stored outside the open panel, and never sent to a server.
 */
import type { Locale } from "../i18n";
import {
  AI_CALLS_PRICE_INTENT, CONTACT_DETAILS_REFUSED, GREETING, HUMAN_HANDOFF, INTENTS, LANGUAGE_SWITCHED, MASK, OPTION_LABELS, RATE_LIMITED,
  SERVICE_ANSWERS, SERVICES_OVERVIEW, START_OPTIONS, UNKNOWN, type Intent, type OptionId, type PageLink,
} from "./facts";
import { DEMO_EXITED, DEMO_MENU, DEMOS, type DemoId } from "./demos";
import { GUIDE_CHOICES, GUIDE_QUESTIONS, guideLinks, guideRecommendation, isGuideChoice, nextGuideStep, type GuideAnswers, type GuideStep } from "./guide";
import { checkRateLimit } from "./rateLimit";
import { clampMessage, containsContactDetails, hasKeyword, maskContactDetails, normalizeForMatching } from "./text";

export type Choice = { id: string; label: string };
export type BotMessage = { from: "bot"; text: string; choices?: readonly Choice[]; formLink?: boolean; pricingLink?: boolean; pageLink?: PageLink; demo?: DemoId };
export type VisitorMessage = { from: "visitor"; text: string };
export type ChatMessage = BotMessage | VisitorMessage;

type Mode = { kind: "chat" } | { kind: "guide"; answers: GuideAnswers } | { kind: "demo"; demo: DemoId };
export type ConciergeState = { locale: Locale; mode: Mode; sentAt: readonly number[] };
export type VisitorInput = { kind: "text"; text: string } | { kind: "choice"; id: string; label: string };
export type Turn = { state: ConciergeState; messages: ChatMessage[] };

const SWITCH_TO: Record<Locale, readonly string[]> = {
  en: ["english", "en anglais", "anglais", "in english", "speak english", "parle anglais"],
  fr: ["francais", "en francais", "french", "in french", "parlez francais", "parle francais"],
};
const GUIDE_PREFIX = "guide:";
const NEXT_STEP_OPTIONS: readonly OptionId[] = ["services", "guide"];
const CHAT: Mode = { kind: "chat" };

export function initialState(locale: Locale): ConciergeState {
  return { locale, mode: CHAT, sentAt: [] };
}

function optionChoices(ids: readonly OptionId[], locale: Locale): Choice[] {
  return ids.map((id) => ({ id, label: OPTION_LABELS[id][locale] }));
}

function bot(text: string, extra: Omit<BotMessage, "from" | "text"> = {}): BotMessage {
  return { from: "bot", text, ...extra };
}

export function greeting(locale: Locale): BotMessage {
  return bot(GREETING[locale], { choices: optionChoices(START_OPTIONS, locale) });
}

const AI_INTENT_IDS = new Set(["ai-calls", "ai"]);

/**
 * Highest keyword score wins; a phrase counts for its number of words, so "call overflow" beats "call".
 * A price question that also names Appels IA goes to the Appels IA price answer, not the video packages;
 * one about AI agents, LLMs or AI consulting goes to the quote-only Sur mesure answer.
 */
export function matchIntent(text: string): Intent | null {
  const normalized = normalizeForMatching(text);
  let best: { intent: Intent; score: number } | null = null;
  const hits = new Set<string>();
  const scores = new Map<string, number>();
  for (const intent of INTENTS) {
    const score = intent.keywords.filter((k) => hasKeyword(normalized, k)).reduce((sum, k) => sum + k.split(" ").length, 0);
    if (score > 0) {
      hits.add(intent.id);
      scores.set(intent.id, score);
    }
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  if (best && hits.has("price")) {
    const aiScore = Math.max(...[...AI_INTENT_IDS].map((id) => scores.get(id) ?? 0));
    const customScore = scores.get("software") ?? 0;
    // "How much for AI agents?" is custom work (quote only); "How much are AI calls?" is Appels IA.
    if (customScore > 0 && customScore >= aiScore) return INTENTS.find((i) => i.id === "software") ?? best.intent;
    if (aiScore > 0 && (best.intent.id === "price" || AI_INTENT_IDS.has(best.intent.id))) return AI_CALLS_PRICE_INTENT;
  }
  return best?.intent ?? null;
}

export function requestedLocale(text: string, current: Locale): Locale | null {
  const normalized = normalizeForMatching(text);
  const other: Locale = current === "fr" ? "en" : "fr";
  return SWITCH_TO[other].some((k) => hasKeyword(normalized, k)) ? other : null;
}

export function demoReply(demo: DemoId, text: string, locale: Locale): string {
  const normalized = normalizeForMatching(text);
  const hit = DEMOS[demo].intents.find((intent) => intent.keywords.some((k) => hasKeyword(normalized, k)));
  return (hit?.answer ?? DEMOS[demo].unknown)[locale];
}

function guideQuestion(step: GuideStep, locale: Locale): BotMessage {
  const stepChoices = GUIDE_CHOICES[step].map((c) => ({ id: `${GUIDE_PREFIX}${step}:${c.id}`, label: c.label[locale] }));
  return bot(GUIDE_QUESTIONS[step][locale], { choices: stepChoices });
}

function answerGuide(state: ConciergeState, answers: GuideAnswers, choiceId: string): Turn {
  const [step, value] = choiceId.slice(GUIDE_PREFIX.length).split(":") as [GuideStep, string];
  if (!isGuideChoice(step, value)) return { state: { ...state, mode: CHAT }, messages: [bot(UNKNOWN[state.locale], { formLink: true })] };
  const next = { ...answers, [step]: value };
  const nextStep = nextGuideStep(next);
  if (nextStep) return { state: { ...state, mode: { kind: "guide", answers: next } }, messages: [guideQuestion(nextStep, state.locale)] };
  const done = bot(guideRecommendation(next, state.locale), { ...guideLinks(next), choices: optionChoices(["restart"], state.locale) });
  return { state: { ...state, mode: CHAT }, messages: [done] };
}

function startDemo(state: ConciergeState, demo: DemoId): Turn {
  const intro = bot(DEMOS[demo].intro[state.locale], { demo, choices: optionChoices(["demo-exit"], state.locale) });
  return { state: { ...state, mode: { kind: "demo", demo } }, messages: [intro] };
}

function chatReply(state: ConciergeState, message: BotMessage): Turn {
  return { state: { ...state, mode: CHAT }, messages: [message] };
}

/** Quick-reply buttons. Unknown ids (a tampered page, say) fall back to the honest "I don't know". */
function respondToChoice(state: ConciergeState, id: string): Turn {
  const { locale } = state;
  if (id.startsWith(GUIDE_PREFIX) && state.mode.kind === "guide") return answerGuide(state, state.mode.answers, id);
  switch (id) {
    case "services": return chatReply(state, bot(SERVICES_OVERVIEW[locale], { choices: optionChoices(["svc-growth", "svc-ai", "svc-software"], locale) }));
    case "svc-growth": return chatReply(state, bot(SERVICE_ANSWERS[id][locale], { formLink: true, pricingLink: true }));
    // Appels IA has its own demo request on its page, so the diagnostic form isn't offered for it.
    case "svc-ai": return chatReply(state, bot(SERVICE_ANSWERS[id][locale], { pageLink: "aiCalls" }));
    case "svc-software": return chatReply(state, bot(SERVICE_ANSWERS[id][locale], { formLink: true, pageLink: "custom" }));
    case "guide": return { state: { ...state, mode: { kind: "guide", answers: {} } }, messages: [guideQuestion("type", locale)] };
    case "demos": return chatReply(state, bot(DEMO_MENU[locale], { choices: optionChoices(["demo-pizzeria", "demo-franchise"], locale) }));
    case "demo-pizzeria": return startDemo(state, "pizzeria");
    case "demo-franchise": return startDemo(state, "franchise");
    case "demo-exit": return chatReply(state, bot(DEMO_EXITED[locale], { choices: optionChoices(START_OPTIONS, locale) }));
    case "human": return chatReply(state, bot(HUMAN_HANDOFF[locale], { formLink: true }));
    case "restart": return chatReply(state, greeting(locale));
    default: return chatReply(state, bot(UNKNOWN[locale], { formLink: true }));
  }
}

function respondToText(state: ConciergeState, text: string): BotMessage {
  const { locale, mode } = state;
  if (mode.kind === "demo") return bot(demoReply(mode.demo, text, locale), { demo: mode.demo, choices: optionChoices(["demo-exit"], locale) });
  const intent = matchIntent(text);
  if (!intent) return bot(UNKNOWN[locale], { formLink: true, choices: optionChoices(["services", "human"], locale) });
  return bot(intent.answer[locale], { formLink: intent.formLink, pricingLink: intent.pricingLink, pageLink: intent.pageLink, choices: intent.options ? optionChoices(intent.options, locale) : undefined });
}

function handleText(state: ConciergeState, text: string, visitor: VisitorMessage): Turn {
  if (containsContactDetails(text)) return { state, messages: [visitor, bot(CONTACT_DETAILS_REFUSED[state.locale], { formLink: true })] };
  const switchTo = state.mode.kind === "demo" ? null : requestedLocale(text, state.locale);
  if (switchTo) {
    const switched: ConciergeState = { ...state, locale: switchTo, mode: CHAT };
    return { state: switched, messages: [visitor, bot(LANGUAGE_SWITCHED[switchTo], { choices: optionChoices(START_OPTIONS, switchTo) })] };
  }
  // Typing during the guided path leaves it: the visitor asked something else.
  const next = state.mode.kind === "guide" ? { ...state, mode: CHAT } : state;
  return { state: next, messages: [visitor, respondToText(next, text)] };
}

/**
 * One visitor turn in, the bot's answer out. Only typed messages count toward the rate limit: button presses can only
 * pick fixed answers, and counting them throttled ordinary visitors walking through the guided path.
 */
export function respond(state: ConciergeState, input: VisitorInput, now: number): Turn {
  return withNextSteps(respondOnce(state, input, now));
}

/** Every answer leaves a way forward: an answer with no buttons of its own gets "Your services" and "Where do I start?". */
function withNextSteps(turn: Turn): Turn {
  const last = turn.messages.at(-1);
  if (!last || last.from !== "bot" || (last.choices && last.choices.length > 0)) return turn;
  const choices = optionChoices(NEXT_STEP_OPTIONS, turn.state.locale);
  return { ...turn, messages: [...turn.messages.slice(0, -1), { ...last, choices }] };
}

function respondOnce(state: ConciergeState, input: VisitorInput, now: number): Turn {
  if (input.kind === "choice") {
    const turn = respondToChoice(state, input.id);
    return { state: turn.state, messages: [{ from: "visitor", text: input.label }, ...turn.messages] };
  }
  const text = clampMessage(input.text);
  if (text === "") return { state, messages: [] };
  const visitor: VisitorMessage = { from: "visitor", text: maskContactDetails(text, MASK[state.locale]) };
  const rate = checkRateLimit(state.sentAt, now);
  if (!rate.allowed) return { state, messages: [visitor, bot(RATE_LIMITED[state.locale], { formLink: true })] };
  return handleText({ ...state, sentAt: rate.sentAt }, text, visitor);
}

/** The panel's FR/EN button: same effect as asking for the other language. */
export function switchLocale(state: ConciergeState, locale: Locale): Turn {
  if (locale === state.locale) return { state, messages: [] };
  const switched: ConciergeState = { ...state, locale, mode: CHAT };
  return { state: switched, messages: [bot(LANGUAGE_SWITCHED[locale], { choices: optionChoices(START_OPTIONS, locale) })] };
}

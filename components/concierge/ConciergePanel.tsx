"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { greeting, initialState, respond, switchLocale, type BotMessage, type ChatMessage, type Choice, type ConciergeState, type VisitorInput } from "@/lib/concierge/engine";
import { frenchNonBreakingSpaces } from "@/lib/content";
import { MAX_MESSAGE_LENGTH } from "@/lib/concierge/text";
import { CONCIERGE_UI, type ConciergeCopy } from "@/lib/concierge/ui";
import { ROUTES } from "../home/shared";

export type ConciergePanelProps = { routeLocale: Locale; open: boolean; onClose: () => void };
type Conversation = { state: ConciergeState; messages: ChatMessage[] };

/** Conversation state lives in memory only: closing keeps it, a reload or a new tab starts over. */
function useConversation(routeLocale: Locale) {
  const [conversation, setConversation] = useState<Conversation>(() => ({ state: initialState(routeLocale), messages: [greeting(routeLocale)] }));
  const apply = (next: (c: Conversation) => { state: ConciergeState; messages: ChatMessage[] }) =>
    setConversation((c) => {
      const turn = next(c);
      return { state: turn.state, messages: [...c.messages, ...turn.messages] };
    });
  return {
    conversation,
    send: (input: VisitorInput) => apply((c) => respond(c.state, input, Date.now())),
    toggleLocale: () => apply((c) => switchLocale(c.state, c.state.locale === "fr" ? "en" : "fr")),
  };
}

function Bubble({ message, t, locale, onNavigate }: { message: ChatMessage; t: ConciergeCopy; locale: Locale; onNavigate: () => void }) {
  const mine = message.from === "visitor";
  const bot = message as BotMessage;
  return (
    <li className={mine ? "concierge-msg concierge-msg-visitor" : "concierge-msg concierge-msg-bot"} data-from={message.from}>
      <span className="sr-only">{`${mine ? t.you : t.assistant}${locale === "fr" ? "\u00a0:" : ":"} `}</span>
      {!mine && bot.demo && <span className="concierge-demo-badge">{t.demoBadge}</span>}
      <p>{mine || locale !== "fr" ? message.text : frenchNonBreakingSpaces(message.text)}</p>
      {!mine && (bot.formLink || bot.pricingLink || bot.pageLink) && (
        <div className="concierge-links">
          {bot.pageLink && (
            <Link href={ROUTES[locale][bot.pageLink]} className="btn btn-outline concierge-form-link" onClick={onNavigate} data-track="cta_click" data-track-label={`concierge_${bot.pageLink}`}>
              {bot.pageLink === "aiCalls" ? t.aiCallsLink : t.customLink}
            </Link>
          )}
          {bot.pricingLink && (
            <Link href={ROUTES[locale].pricing} className="btn btn-outline concierge-form-link" onClick={onNavigate} data-track="cta_click" data-track-label="concierge_pricing">
              {t.pricingLink}
            </Link>
          )}
          {bot.formLink && (
            <Link href={ROUTES[locale].diagnostic} className="btn btn-primary concierge-form-link" onClick={onNavigate} data-track="cta_click" data-track-label="concierge_form">
              {t.formLink}
            </Link>
          )}
        </div>
      )}
    </li>
  );
}

function Choices({ choices, onPick, locale }: { choices: readonly Choice[]; onPick: (c: Choice) => void; locale: Locale }) {
  return (
    <div className="concierge-choices" data-testid="concierge-choices">
      {choices.map((c) => (
        <button key={c.id} type="button" className="concierge-chip" onClick={() => onPick(c)}>
          {locale === "fr" ? frenchNonBreakingSpaces(c.label) : c.label}
        </button>
      ))}
    </div>
  );
}

function Composer({ t, onSend, inputRef }: { t: ConciergeCopy; onSend: (text: string) => void; inputRef: React.RefObject<HTMLInputElement | null> }) {
  const [draft, setDraft] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSend(draft);
    setDraft("");
  };
  return (
    <form onSubmit={submit} className="concierge-composer">
      <label htmlFor="rb-concierge-input" className="sr-only">{t.inputLabel}</label>
      <input ref={inputRef} id="rb-concierge-input" type="text" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={MAX_MESSAGE_LENGTH} placeholder={t.placeholder} autoComplete="off" aria-describedby="rb-concierge-privacy" className="concierge-input" />
      <button type="submit" className="btn btn-ink concierge-send" disabled={!draft.trim()}>{t.send}</button>
    </form>
  );
}

export default function ConciergePanel({ routeLocale, open, onClose }: ConciergePanelProps) {
  const { conversation, send, toggleLocale } = useConversation(routeLocale);
  const { state, messages } = conversation;
  const t = CONCIERGE_UI[state.locale];
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const last = messages[messages.length - 1];

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages.length]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  };
  const pick = (c: Choice) => {
    send({ kind: "choice", id: c.id, label: c.label });
    input.current?.focus();
  };

  return (
    <section id="rb-concierge" role="dialog" aria-modal="false" aria-labelledby="rb-concierge-title" hidden={!open} onKeyDown={onKeyDown} lang={state.locale === "fr" ? "fr-CA" : "en-CA"} className="concierge-panel flex flex-col" data-testid="concierge-panel" data-mode={state.mode.kind}>
      <header className="concierge-header">
        <div className="min-w-0">
          <h2 id="rb-concierge-title" className="font-display text-lg font-extrabold">{t.title}</h2>
          <p className="text-[0.8125rem] text-muted">{t.subtitle}</p>
        </div>
        <button type="button" onClick={toggleLocale} className="concierge-icon-btn text-sm font-bold" lang={state.locale === "fr" ? "en" : "fr"}>
          {t.switchTo}
          <span className="sr-only"> — {t.switchLabel}</span>
        </button>
        <button type="button" onClick={onClose} className="concierge-icon-btn text-xl">
          <span aria-hidden="true">×</span>
          <span className="sr-only">{t.close}</span>
        </button>
      </header>
      {/* Focusable so keyboard users can scroll back through the conversation (WCAG 2.1.1). */}
      <div ref={log} role="log" aria-live="polite" aria-relevant="additions" aria-label={t.logLabel} tabIndex={0} className="concierge-log" data-testid="concierge-log">
        <ol className="concierge-thread">
          {messages.map((m, i) => (
            <Bubble key={i} message={m} t={t} locale={state.locale} onNavigate={onClose} />
          ))}
        </ol>
      </div>
      {last.from === "bot" && last.choices && last.choices.length > 0 && <Choices choices={last.choices} onPick={pick} locale={state.locale} />}
      <Composer t={t} onSend={(text) => send({ kind: "text", text })} inputRef={input} />
      <p id="rb-concierge-privacy" className="concierge-privacy">{t.privacy}</p>
    </section>
  );
}

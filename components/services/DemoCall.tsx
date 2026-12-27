import type { Locale } from "@/lib/i18n";
import { DEMO_CALL, demoCallConfig, type DemoCallConfig } from "@/lib/demoCall";
import { assetPath } from "@/lib/site";
import MockCall from "@/components/services/MockCall";
import VoiceDemo from "@/components/services/VoiceDemo";

export const DEMO_ANCHOR = "demo";

function PhoneIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}

function CallBox({ locale, config }: { locale: Locale; config: DemoCallConfig }) {
  const t = DEMO_CALL[locale];
  if (!config.phone) {
    return (
      <p className="copy rounded-[28px] border-2 border-dashed border-ink p-6 md:p-8" data-testid="demo-number-soon">
        {t.numberSoon}
      </p>
    );
  }
  return (
    <div className="rounded-[28px] border-2 border-ink p-6 md:p-8" data-testid="demo-number">
      <a
        href={`tel:${config.phone.e164}`}
        className="btn btn-primary btn-lg inline-flex max-w-full items-center gap-3"
        data-track="cta_click"
        data-track-label="ai_calls_demo_call"
      >
        <PhoneIcon />
        <span>{t.call(config.phone.display)}</span>
      </a>
      <p className="fine mt-4 max-w-[30em]">{t.callNote}</p>
    </div>
  );
}

function SampleCall({ locale, audio }: { locale: Locale; audio: string | null }) {
  const t = DEMO_CALL[locale];
  const src = audio && audio.startsWith("/") ? assetPath(audio) : audio;
  return (
    <div className="min-w-0 rounded-[28px] bg-surface p-6 md:p-8">
      <h3 className="display-md">{t.listen.h}</h3>
      {src ? (
        <figure className="mt-5">
          <audio controls preload="none" src={src} className="w-full" data-testid="demo-audio" data-track="demo_audio" data-track-label={`ai_calls_sample_${locale}`}>
            <a href={src}>{t.listen.caption}</a>
          </audio>
          <figcaption className="fine mt-2">{t.listen.caption}</figcaption>
        </figure>
      ) : (
        <p className="copy mt-4" data-testid="demo-audio-soon">{t.listen.soon}</p>
      )}
      <MockCall locale={locale} />
      <details className="mt-5 border-t border-line pt-4" data-testid="demo-transcript">
        <summary className="cursor-pointer font-semibold">{t.listen.transcript}</summary>
        <dl className="mt-4 space-y-3">
          {t.lines.map((line, i) => (
            <div key={i} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
              <dt className={line.who === "assistant" ? "font-semibold text-ketchup" : "font-semibold"}>{t.speakers[line.who]}</dt>
              <dd className="copy">{line.text}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}

/**
 * The demo section of the Appels IA page: the assistant to talk to in the browser and/or the demo number (a "coming
 * soon" note when the build has neither), and the sample call.
 */
export default function DemoCall({ locale, config = demoCallConfig() }: { locale: Locale; config?: DemoCallConfig }) {
  const t = DEMO_CALL[locale];
  const intro = config.agent ? t.talk : config.phone ? t : t.noNumber;
  return (
    <section id={DEMO_ANCHOR} className="wrap grid scroll-mt-6 gap-x-16 gap-y-10 pb-16 md:pb-20 lg:grid-cols-2" aria-labelledby="ai-calls-demo-h2">
      <div className="min-w-0">
        <h2 id="ai-calls-demo-h2" className="display-lg">{intro.h}</h2>
        <p className="lede mt-7">{intro.p}</p>
        <div className="mt-8 space-y-6">
          {config.agent && <VoiceDemo locale={locale} agentId={config.agent} />}
          {(config.phone || !config.agent) && <CallBox locale={locale} config={config} />}
        </div>
      </div>
      <SampleCall locale={locale} audio={config.audio[locale]} />
    </section>
  );
}

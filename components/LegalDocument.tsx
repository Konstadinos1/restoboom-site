import type { ReactNode } from "react";

export type LegalSection = { h: string; body: ReactNode };

type LegalDocumentProps = {
  title: string;
  titleId: string;
  /** Shown above the text until a lawyer has reviewed it. */
  draftNote: string;
  sections: readonly LegalSection[];
};

/** Privacy policy and terms (FR and EN): one readable column, nothing else competing for attention. */
export default function LegalDocument({ title, titleId, draftNote, sections }: LegalDocumentProps) {
  return (
    <section className="wrap pb-20 pt-8 md:pb-24 md:pt-14" aria-labelledby={titleId}>
      <div className="max-w-[44rem]">
        <h1 id={titleId} className="display-xl">
          {title}
        </h1>
        <p className="mt-8 rounded-2xl bg-ketchup px-4 py-3 font-semibold text-white">{draftNote}</p>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="display-md">{s.h}</h2>
              <p className="copy mt-3">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

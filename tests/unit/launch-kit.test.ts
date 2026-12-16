import { describe, expect, it } from "vitest";
import { formatCad, HOME, PRICE_CAD } from "@/lib/content";
import { AI_CALLS, CUSTOM, MONDAY_REPORT, mondayTotal, pizzasToBreakEven } from "@/lib/services";

describe("Sur mesure: the Monday report (fictional figures from the owner's PDF, Dec 16 2026)", () => {
  it("shows eight more pizzas leaving $16 less before campaign costs", () => {
    expect(MONDAY_REPORT.offer.pizzas - MONDAY_REPORT.baseline.pizzas).toBe(8);
    expect(mondayTotal(MONDAY_REPORT.baseline)).toBe(400);
    expect(mondayTotal(MONDAY_REPORT.offer)).toBe(384);
    expect(pizzasToBreakEven()).toBe(50);
  });

  it("prints the same figures in both languages, in each locale's currency format", () => {
    for (const locale of ["fr", "en"] as const) {
      const rows = CUSTOM[locale].example.rows;
      expect(rows.map((r) => r.baseline)).toEqual(["40", formatCad(18, locale), formatCad(8, locale), formatCad(10, locale), formatCad(400, locale)]);
      expect(rows.map((r) => r.offer)).toEqual(["48", formatCad(16, locale), formatCad(8, locale), formatCad(8, locale), formatCad(384, locale)]);
      expect(CUSTOM[locale].example.lede).toContain(formatCad(16, locale));
      expect(CUSTOM[locale].example.decide.p).toContain("50");
    }
  });

  it("labels the example as fictional and keeps the assessment and the build quote-only", () => {
    expect(CUSTOM.fr.example.tag).toBe("Exemple fictif");
    expect(CUSTOM.en.example.tag).toBe("Fictional example");
    expect(CUSTOM.fr.note).toContain("Diagnostic sur soumission. Implantation chiffrée séparément.");
    expect(CUSTOM.en.note).toContain("Paid assessment by quote. Implementation quoted separately.");
    expect(CUSTOM.fr.steps.items.map((s) => s.h)).toEqual(["Observer.", "Comparer.", "Décider."]);
    expect(CUSTOM.en.steps.items.map((s) => s.h)).toEqual(["Observe.", "Compare.", "Decide."]);
  });
});

describe("Appels IA: answering and transfer only, demo first", () => {
  it("keeps $297 a month per location with no setup fee", () => {
    expect(PRICE_CAD.aiCalls).toBe(297);
    expect(AI_CALLS.fr.price.monthly).toBe(formatCad(297, "fr"));
    expect(AI_CALLS.en.price.setup).toBe("No setup fee.");
  });

  it("leaves minutes and overages to the written agreement and excludes ordering, POS entry and payments", () => {
    expect(AI_CALLS.fr.price.note).toMatch(/minutes incluses, les dépassements/);
    expect(AI_CALLS.fr.price.note).toMatch(/prise de commandes, l'envoi à la caisse et les paiements ne font pas partie/);
    expect(AI_CALLS.en.price.note).toMatch(/Included minutes, overages/);
    expect(AI_CALLS.en.price.note).toMatch(/Order taking, POS entry and payments are not part of this base plan/);
  });

  it("checks answers, both languages and transfers in the demo, including nobody picking up", () => {
    expect(AI_CALLS.en.steps.items.map((s) => s.h)).toEqual(["Approved answers.", "Language switches.", "Staff transfers."]);
    expect(AI_CALLS.en.steps.items[2].p).toContain("what happens if nobody picks up");
    expect(AI_CALLS.fr.doesNot.items.join(" ")).toContain("transfert a réussi avant qu'une personne soit au bout du fil");
  });

  it("makes no live-integration or payment claim", () => {
    for (const locale of ["fr", "en"] as const) {
      const all = JSON.stringify(AI_CALLS[locale]);
      expect(all).not.toMatch(/envoie (?:la|les) commandes? (?:à|dans) (?:la|votre) caisse|sends? (?:the )?orders? to (?:the|your) POS|intégr[ée] à votre caisse|integrates with your POS/i);
    }
  });
});

describe("FR and EN stay in step", () => {
  it("has the same number of FAQ items, demo checks and example rows in both languages", () => {
    expect(HOME.en.faq.items.length).toBe(HOME.fr.faq.items.length);
    expect(AI_CALLS.en.faq.items.length).toBe(AI_CALLS.fr.faq.items.length);
    expect(CUSTOM.en.example.rows.length).toBe(CUSTOM.fr.example.rows.length);
  });
});

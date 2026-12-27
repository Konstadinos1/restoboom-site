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
  it("shows the owner's Dec 27 preview price: $497 a month per location, a $495 setup, 1,000 minutes, $0.49 after", () => {
    expect(PRICE_CAD.aiCalls).toBe(497);
    expect(PRICE_CAD.aiCallsSetup).toBe(495);
    expect(AI_CALLS.fr.price.monthly).toBe(formatCad(497, "fr"));
    expect(AI_CALLS.en.price.setup).toBe("Setup: $495, one time, for new clients.");
    expect(AI_CALLS.fr.price.setup).toMatch(/^Mise en place\s:\s495\s\$, une fois, pour les nouveaux clients\.$/);
    expect(JSON.stringify(AI_CALLS)).not.toMatch(/Aucuns frais de mise en place|No setup fee/);
    expect(JSON.stringify(HOME)).not.toMatch(/Aucuns frais de mise en place|sans frais de mise en place|No setup fee|no setup fee/);
  });

  it("states the minute limit and the budget stop, includes order-taking after a POS test, and takes no payment", () => {
    expect(AI_CALLS.fr.price.note).toMatch(/1\u00a0000 minutes incluses par mois\. Ensuite, 0,49\u00a0\$ la minute, jusqu'au budget que vous fixez/);
    expect(AI_CALLS.en.price.note).toMatch(/1,000 minutes included each month\. After that, \$0\.49 a minute, up to the budget you set/);
    expect(AI_CALLS.fr.price.note).toMatch(/prise de commandes est incluse, après un essai réussi avec votre caisse\. L'assistant ne prend aucun paiement/);
    expect(AI_CALLS.en.price.note).toMatch(/Order-taking is included, after a successful test with your POS\. The assistant never takes a payment/);
  });

  it("checks answers, both languages and transfers in the demo, including nobody picking up", () => {
    expect(AI_CALLS.en.steps.items.map((s) => s.h)).toEqual(["Approved answers.", "Language switches.", "Staff transfers."]);
    expect(AI_CALLS.en.steps.items[2].p).toContain("what happens if nobody picks up");
    expect(AI_CALLS.fr.doesNot.items.join(" ")).toContain("transfert a réussi avant qu'une personne soit au bout du fil");
  });

  it("keeps POS order entry in the order-taking section, after a test, with no integration or payment claim", () => {
    const posClaim = /envoie (?:la|les) commandes? (?:à|dans) (?:la|votre) caisse|sends? (?:the )?orders? to (?:the|your) POS/i;
    for (const locale of ["fr", "en"] as const) {
      const { ordering, faq, ...base } = AI_CALLS[locale];
      // The base plan never says it sends orders to the POS.
      expect(JSON.stringify(base)).not.toMatch(posClaim);
      const all = JSON.stringify(AI_CALLS[locale]);
      expect(all).not.toMatch(/intégr[ée] à votre caisse|integrates with your POS|paiement en ligne|online payment/i);
      // Order-taking is included in the plan and goes live after a test with the restaurant's own POS.
      expect(ordering.price.value).toBe(locale === "fr" ? "Incluse" : "Included");
      expect(JSON.stringify(ordering)).toMatch(locale === "fr" ? /essai (?:réussi )?avec votre caisse/ : /test with your POS/);
      expect(ordering.rules.items.join(" ")).toMatch(locale === "fr" ? /aucun numéro de carte/ : /never takes a card number/);
      // Any FAQ answer about the POS ties it to the test.
      for (const item of faq.items.filter((i) => posClaim.test(i.a) || /caisse|POS/.test(i.q))) {
        expect(item.a).toMatch(locale === "fr" ? /essai/ : /test/);
      }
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

describe("second-opinion changes (Dec 16 2026)", () => {
  it("keeps proposed terms out of production builds", async () => {
    const { SHOW_PROPOSALS, PROPOSALS } = await import("../../lib/proposals");
    expect(SHOW_PROPOSALS).toBe(false);
    for (const locale of ["fr", "en"] as const) {
      for (const p of Object.values(PROPOSALS[locale])) expect(p.label).toMatch(locale === "fr" ? /Proposition à approuver/ : /Proposal for approval/);
    }
    expect(PROPOSALS.fr.customFee.text).toContain("1 495 $");
  });

  it("calls the demo section a sample call until a number exists, and labels the order ticket a simulation", async () => {
    const { DEMO_CALL } = await import("../../lib/demoCall");
    expect(DEMO_CALL.fr.noNumber.h).toBe("Voir un exemple d'appel.");
    expect(DEMO_CALL.en.noNumber.h).toBe("See a sample call.");
    expect(AI_CALLS.fr.ordering.ticket.label).toBe("Simulation");
    expect(AI_CALLS.en.ordering.ticket.label).toBe("Simulation");
    expect(AI_CALLS.fr.ordering.steps[2].p).not.toMatch(/caisse/);
  });

  it("asks the Sur mesure question on the home card", () => {
    expect(HOME.fr.services.items.find((s) => s.id === "custom")?.h).toBe("Quelle tâche vous prend du temps chaque semaine\u00a0?");
  });
});

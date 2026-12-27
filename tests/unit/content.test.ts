import { describe, expect, it } from "vitest";
import { formatCad, frenchNonBreakingSpaces, HOME, LAUNCH_PACKAGE, PACKAGES, PRICE_CAD } from "@/lib/content";
import { AI_CALLS } from "@/lib/services";

// "garanti" as a claim is banned; the copy may still say it can't guarantee ("garantir", "Garantissez-vous").
const BANNED = /puissant|innovant|solution complète|seamless|robust|powerful|innovative|#1|best-in-class|guaranteed|\bgaranti(?:e|s|es)?\b/i;
/** The retired texting-platform pitch and its prices: none of it may come back into the marketing copy. */
const RETIRED_PITCH = /texto|\bSMS\b|appel manqué|missed call|15 secondes|15 seconds|LCAP|CASL|diagnostic gratuit|free diagnostic|\b149\b|\b449\b|1[\s\u00a0\u202f,]?299|réception automatisée|front desk/i;
const STAT = /\b\d{2,3}\s?%|\bx\d+\b|\d+\s?(clients|restaurants|customers)\b/i;

describe("copy deck rules", () => {
  it("FR and EN mirror each other section by section", () => {
    const { fr, en } = HOME;
    expect(en.services.items.map((s) => [s.id, s.anchor])).toEqual(fr.services.items.map((s) => [s.id, s.anchor]));
    expect(en.trust.items.length).toBe(fr.trust.items.length);
    expect(en.faq.items.length).toBe(fr.faq.items.length);
    expect(en.hero.proof.length).toBe(fr.hero.proof.length);
    expect(Object.keys(en.hero.phone)).toEqual(Object.keys(fr.hero.phone));
    expect(en.hero.phone.order.lines.length).toBe(fr.hero.phone.order.lines.length);
    expect(Object.keys(en.proof)).toEqual(Object.keys(fr.proof));
  });

  it("uses no banned adjectives and no unsourced stats", () => {
    const all = JSON.stringify(HOME);
    expect(all).not.toMatch(BANNED);
    expect(all).not.toMatch(STAT);
  });

  it("keeps meta descriptions within the ~160 char snippet budget", () => {
    for (const c of Object.values(HOME)) expect(c.meta.description.length).toBeLessThanOrEqual(170);
  });
});

describe("Québec QSR offer", () => {
  it("never brings back the texting-platform pitch or its prices", () => {
    expect(JSON.stringify(HOME)).not.toMatch(RETIRED_PITCH);
    expect(JSON.stringify(PACKAGES)).not.toMatch(RETIRED_PITCH);
  });

  it("offers three monthly video plans with Croissance featured, at the plan's floor prices", () => {
    expect(PACKAGES.map((p) => p.id)).toEqual(["essentiel", "croissance", "premium"]);
    expect(PACKAGES.filter((p) => p.featured).map((p) => p.id)).toEqual(["croissance"]);
    expect(PACKAGES.map((p) => p.name.fr)).toEqual(["Essentiel", "Croissance", "Premium"]);
    expect(PACKAGES.map((p) => p.monthlyCad)).toEqual([1195, 1895, 3295]);
    expect(LAUNCH_PACKAGE.priceCad).toBe(1695);
  });

  it("states the same prices in the FAQ as on the plan cards, in both languages", () => {
    const prices = [...PACKAGES.map((p) => p.monthlyCad), LAUNCH_PACKAGE.priceCad];
    for (const locale of ["fr", "en"] as const) {
      const answer = HOME[locale].faq.items.map((i) => i.a).join(" ");
      for (const price of prices) expect(answer).toContain(formatCad(price, locale));
    }
  });

  it("keeps the video packages about video: no voice AI or phone answering in them", () => {
    expect(JSON.stringify(PACKAGES)).not.toMatch(/voix|vocal|voice|\bIA\b|\bAI\b|téléphoniste|receptionist/i);
  });

  it("leads with video (owner's brief, Dec 16 2026), then three services in order: Vidéo, Appels IA, Sur mesure", () => {
    expect(HOME.fr.hero.h1).toBe("On filme votre plat vedette. On vérifie ce qui se vend.");
    expect(HOME.en.hero.h1).toBe("We film your signature dish. You see what sells.");
    expect(HOME.fr.hero.sub).toContain("Après 30\u00a0jours");
    expect(HOME.en.hero.sub).toContain("After 30\u00a0days");
    expect(HOME.fr.services.items[1].h).toBe("Vendredi, 18\u00a0h. Qui répond au téléphone\u00a0?");
    expect(HOME.en.services.items[1].h).toBe("Friday at 6 p.m. Who picks up the phone?");
    expect(HOME.fr.services.items.map((s) => s.tag)).toEqual(["Vidéo", "Appels IA", "Sur mesure"]);
    expect(HOME.en.services.items.map((s) => s.tag)).toEqual(["Video", "AI calls", "Custom"]);
    // The header's « Vidéo » link points to #plateforme: the video block keeps that anchor.
    expect(HOME.fr.services.items[0].anchor).toBe("plateforme");
  });

  it("shows the same prices on the home page as on the packages and Appels IA pages", () => {
    for (const locale of ["fr", "en"] as const) {
      const [video, aiCalls, custom] = HOME[locale].services.items;
      expect(video.price).toBe(formatCad(PACKAGES[0].monthlyCad, locale));
      expect(video.priceNote).toContain(formatCad(LAUNCH_PACKAGE.priceCad, locale));
      expect(aiCalls.price).toBe(AI_CALLS[locale].price.monthly);
      expect(aiCalls.priceUnit).toBe(AI_CALLS[locale].price.monthlyUnit);
      expect(custom.price).not.toMatch(/\d/);
      expect(HOME[locale].faq.items.map((i) => i.a).join(" ")).toContain(formatCad(PRICE_CAD.aiCalls, locale));
    }
  });

  it("proves with the founder's years and a labelled demo, never with clients or testimonials", () => {
    expect(HOME.fr.proof.years).toBe("30 ans");
    expect(HOME.en.proof.years).toBe("30 years");
    expect(HOME.fr.proof.honest).toBe("Pour voir comment ça marche, regardez l'appel de démo.");
    expect(HOME.en.proof.honest).toBe("To see how it works, watch the demo call.");
    expect(HOME.fr.proof.demo.p).toContain("inventée pour la démo");
    expect(JSON.stringify(HOME)).not.toMatch(/nos clients|our clients|témoignage client|customer testimonial/i);
  });

  it("speaks to Québec fast food in both languages, not pizzerias alone", () => {
    for (const fmt of ["pizzerias", "casse-croûtes"]) {
      expect(HOME.fr.meta.description).toContain(fmt);
      expect(HOME.en.meta.description).toContain(fmt);
    }
    expect(HOME.fr.meta.description).toContain("restauration rapide");
    expect(JSON.stringify(HOME.fr)).not.toContain("volant");
    expect(HOME.en.meta.description).toContain("fast food");
    expect(JSON.stringify(HOME.en)).not.toMatch(/drive-through/i);
    expect(HOME.fr.hero.ctaPrimary).toBe("Parlons de votre resto");
    expect(HOME.en.hero.ctaPrimary).toBe("Let's talk about your restaurant");
  });

  it("keeps French typography in package copy (no breakable space before a colon)", () => {
    expect(PACKAGES.map((p) => p.scope.fr).join(" ")).not.toMatch(/ [:;?!]/);
    expect(HOME.fr.faq.items.map((i) => i.a).join(" ")).toContain("Lancement\u00a0:");
  });
});



describe("frenchNonBreakingSpaces", () => {
  it("binds ? ! : ; and guillemets to the preceding word", () => {
    expect(frenchNonBreakingSpaces("Où sont mes données ? Oui : « ARRET » !")).toBe("Où sont mes données\u00a0? Oui\u00a0: «\u00a0ARRET\u00a0»\u00a0!");
  });

  it("is applied to every french string, never to english", () => {
    expect(JSON.stringify(HOME.fr)).not.toMatch(/ [?!:;»]/);
    expect(HOME.en.faq.items[0].q).toBe("Where do I start?");
  });
});

describe("Appels IA order-taking", () => {
  it("mirrors FR and EN, step for step and line for line", () => {
    const { fr, en } = { fr: AI_CALLS.fr.ordering, en: AI_CALLS.en.ordering };
    expect(Object.keys(en)).toEqual(Object.keys(fr));
    expect(en.steps.length).toBe(fr.steps.length);
    expect(en.rules.items.length).toBe(fr.rules.items.length);
    expect(en.ticket.lines.length).toBe(fr.ticket.lines.length);
    expect(en.ticket.destinations.length).toBe(fr.ticket.destinations.length);
  });

  it("is included in the $497 plan: no extra price, no brand of POS, no promise", () => {
    for (const locale of ["fr", "en"] as const) {
      const ordering = AI_CALLS[locale].ordering;
      expect(ordering.price.value).toBe(locale === "fr" ? "Incluse" : "Included");
      expect(ordering.price.note).toMatch(/497/);
      expect(ordering.price.note.replace(/497/g, "")).not.toMatch(/\d/);
      expect(JSON.stringify(ordering)).not.toMatch(/Square|Clover|Lightspeed|Toast|Maitre|Veloce|Moneris|TouchBistro/i);
      expect(JSON.stringify(ordering)).not.toMatch(BANNED);
      expect(JSON.stringify(ordering)).not.toMatch(STAT);
    }
  });

  it("is offered on the home page's Appels IA block, in both languages, pointing at the same anchor", () => {
    const fr = HOME.fr.services.items.find((s) => s.id === "aiCalls")?.addon;
    const en = HOME.en.services.items.find((s) => s.id === "aiCalls")?.addon;
    expect(fr?.anchor).toBe("commandes");
    expect(en?.anchor).toBe(fr?.anchor);
    expect(fr?.text).toMatch(/^Inclus/);
    expect(en?.text).toMatch(/^Included/);
  });

  it("keeps French typography in the order-taking copy", () => {
    expect(JSON.stringify(AI_CALLS.fr.ordering)).not.toMatch(/ [?!:;»]/);
  });
});

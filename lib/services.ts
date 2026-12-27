/**
 * Copy for the two service lines beside video: « Appels IA » and « Sur mesure » (AI consulting, paid assessment first).
 * FR master / EN mirror. Appels IA price on the preview (owner, Dec 27 2026): $497 a month per location, minutes and
 * setup in PRICE_CAD / AI_CALLS_MINUTES; the live site keeps $297 until the owner says publish.
 * limited to answering and transfer, and the page leads with a demo request (owner's brief, Dec 16 2026). Never claim
 * clients already use it or quote results, never promise orders, ROI, availability or dates, and send
 * allergy questions to staff. Order-taking into the POS (or a kitchen tablet or printer) is included in the plan
 * (owner, Dec 27 2026), live only after a test with the restaurant's own POS: no live integration or payment is claimed
 * and no POS brand is named. Sur mesure starts with a paid assessment of one task, quoted in writing; implementation is
 * quoted separately. The Monday report is a fictional worked example (owner's PDF, Dec 16 2026).
 */
import type { Locale } from "./i18n";
import { AI_CALLS_MINUTES, deepMapStrings, formatCad, frenchNonBreakingSpaces, PRICE_CAD } from "./content";

type Card = { t: string; d: string };
type Step = { h: string; p: string };
type Qa = { q: string; a: string };

export type AiCallsContent = {
  meta: { title: string; description: string };
  eyebrow: string;
  h1: string;
  lede: string;
  price: { monthly: string; monthlyUnit: string; setup: string; note: string };
  cta: string;
  ctaNote: string;
  audience: { h: string; items: readonly Card[] };
  does: { h: string; items: readonly string[] };
  doesNot: { h: string; items: readonly string[] };
  steps: { h: string; items: readonly Step[] };
  ordering: OrderingContent;
  faq: { h: string; items: readonly Qa[] };
  apply: { h: string; p: string; badge: string };
};

/** One row of the Monday report: a label, the baseline value and the offer value, already formatted. */
export type ExampleRow = { label: string; baseline: string; offer: string };
/** The order-taking option: the assistant takes the order, reads it back, and sends it to the POS or the kitchen. */
export type OrderingContent = {
  eyebrow: string;
  h: string;
  p: string;
  steps: readonly Step[];
  rules: { h: string; items: readonly string[] };
  ticket: {
    label: string;
    title: string;
    meta: string;
    lines: readonly { qty: string; item: string }[];
    confirmed: string;
    sentTo: string;
    destinations: readonly string[];
    or: string;
  };
  price: { tag: string; value: string; note: string };
  cta: string;
};

export type CustomContent = {
  meta: { title: string; description: string };
  eyebrow: string;
  h1: string;
  lede: string;
  examples: { h: string; items: readonly string[] };
  steps: { h: string; items: readonly Step[] };
  example: {
    tag: string;
    h: string;
    lede: string;
    head: { item: string; baseline: string; offer: string };
    rows: readonly ExampleRow[];
    footnote: string;
    decide: Step;
    verify: Step;
  };
  note: string;
  closer: { h: string; cta: string };
};

/** Owner's price for Appels IA, CAD before tax, per location; setup and minutes in PRICE_CAD / AI_CALLS_MINUTES. */
export const AI_CALLS_MONTHLY_CAD = PRICE_CAD.aiCalls;

/**
 * The Monday report from the owner's PDF (fictional figures, CAD before tax): eight more pizzas sold at a discount
 * leave $16 less before campaign costs. Contribution = net price - variable cost.
 */
export const MONDAY_REPORT = {
  baseline: { pizzas: 40, netPrice: 18, variableCost: 8 },
  offer: { pizzas: 48, netPrice: 16, variableCost: 8 },
} as const;

type Side = (typeof MONDAY_REPORT)["baseline"] | (typeof MONDAY_REPORT)["offer"];
const contributionPerPizza = (s: Side): number => s.netPrice - s.variableCost;
export const mondayTotal = (s: Side): number => s.pizzas * contributionPerPizza(s);
/** Pizzas the offer needed to match the baseline's total, before campaign costs. */
export const pizzasToBreakEven = (): number =>
  Math.ceil(mondayTotal(MONDAY_REPORT.baseline) / contributionPerPizza(MONDAY_REPORT.offer));

function mondayRows(locale: Locale): ExampleRow[] {
  const { baseline: b, offer: o } = MONDAY_REPORT;
  const cad = (n: number) => formatCad(n, locale);
  const labels =
    locale === "fr"
      ? ["Pizzas vendues", "Prix net par pizza", "Coût variable par pizza", "Marge par pizza", "Marge avant les frais de campagne"]
      : ["Pizzas sold", "Net price per pizza", "Variable cost per pizza", "Contribution per pizza", "Total before campaign costs"];
  const values: [string, string][] = [
    [String(b.pizzas), String(o.pizzas)],
    [cad(b.netPrice), cad(o.netPrice)],
    [cad(b.variableCost), cad(o.variableCost)],
    [cad(contributionPerPizza(b)), cad(contributionPerPizza(o))],
    [cad(mondayTotal(b)), cad(mondayTotal(o))],
  ];
  return labels.map((label, i) => ({ label, baseline: values[i][0], offer: values[i][1] }));
}

const aiCallsFr: AiCallsContent = {
  meta: {
    title: "Appels IA : qui répond au téléphone en plein rush ?",
    description:
      `Un assistant répond en français ou en anglais quand l'équipe est au comptoir, et passe l'appel à une personne au besoin. Démo sur demande. ${formatCad(AI_CALLS_MONTHLY_CAD, "fr")} par mois par adresse.`,
  },
  eyebrow: "Appels IA · démo sur demande",
  h1: "Vendredi, 18\u00a0h. Qui répond au téléphone ?",
  lede:
    "Quand l'équipe est au comptoir, un assistant peut prendre le relais en français ou en anglais. Vous choisissez les réponses et les situations où une personne doit intervenir. On commence par une démo avec vos propres exemples.",
  price: {
    monthly: formatCad(AI_CALLS_MONTHLY_CAD, "fr"),
    monthlyUnit: "par mois, par adresse",
    setup: `Mise en place : ${formatCad(PRICE_CAD.aiCallsSetup, "fr")}, une fois, pour les nouveaux clients.`,
    note: `Taxes en sus. ${AI_CALLS_MINUTES.includedFr} minutes incluses par mois. Ensuite, ${AI_CALLS_MINUTES.extraFr} la minute, jusqu'au budget que vous fixez : une fois le budget atteint, les appels vont à votre équipe. La prise de commandes est incluse, après un essai réussi avec votre caisse. L'assistant ne prend aucun paiement. La durée et la résiliation sont écrites dans l'entente avant la mise en service.`,
  },
  cta: "Demander une démo",
  ctaNote: "Sans engagement. Trois questions sur votre resto.",
  audience: {
    h: "Pour qui ?",
    items: [
      { t: "Restos rapides achalandés", d: "Le vendredi soir, le téléphone sonne pendant que toute l'équipe est au four et au comptoir." },
      { t: "Plusieurs adresses ou une franchise", d: "Les mêmes questions reviennent à chaque succursale : les heures, l'adresse, la zone de livraison." },
      { t: "Le téléphone qui sonne dans le vide", d: "À l'heure de pointe, personne ne peut décrocher, et le client raccroche." },
    ],
  },
  does: {
    h: "Ce que l'assistant fait",
    items: [
      "Il répond en français ou en anglais, dans la langue de la personne qui appelle.",
      "Il répond aux questions simples à partir des informations que vous approuvez : heures, adresses, zone de livraison.",
      "Il passe l'appel à votre équipe dès que la question sort de ce qu'il sait, ou quand la personne demande à parler à quelqu'un.",
      "Une question d'allergie va toujours à votre équipe : l'assistant ne confirme jamais qu'un plat est sans danger.",
    ],
  },
  doesNot: {
    h: "Ce qu'il ne fait pas",
    items: [
      "Il n'envoie aucune commande dans votre caisse avant un essai réussi. Il ne prend aucun paiement.",
      "Il ne dit jamais qu'un transfert a réussi avant qu'une personne soit au bout du fil.",
      "Il ne remplace pas votre équipe.",
      "On ne promet ni un nombre de commandes ni un rendement.",
    ],
  },
  steps: {
    h: "Ce qu'on vérifie en démo",
    items: [
      { h: "Les réponses.", p: "Vous validez les heures, les adresses et les zones de livraison. Si un renseignement manque, l'assistant passe la question à l'équipe." },
      { h: "Les deux langues.", p: "On commence en français et on poursuit en anglais en gardant le fil de la conversation. On vérifie la compréhension sur vos propres exemples." },
      { h: "Le transfert.", p: "Une allergie, une exception ou une demande de parler à quelqu'un passe à votre équipe. On vérifie aussi ce qui se produit si personne ne répond." },
    ],
  },
  ordering: {
    eyebrow: "Prise de commandes IA · incluse dans le forfait",
    h: "La commande prise au téléphone, envoyée à votre caisse.",
    p: `L'assistant prend la commande au complet, la relit au client, puis l'envoie là où l'essai a fonctionné chez vous : votre caisse, ou une tablette ou une imprimante en cuisine. C'est inclus dans le forfait à ${formatCad(AI_CALLS_MONTHLY_CAD, "fr")}. On teste votre menu et votre caisse avant la mise en service.`,
    steps: [
      { h: "Le client commande.", p: "L'assistant prend les plats, les formats et les extras, puis demande si c'est pour emporter ou pour livrer." },
      { h: "Il relit la commande.", p: "Le client confirme chaque item avant que la commande parte. Au moindre doute, l'appel passe à votre équipe." },
      { h: "La commande arrive chez vous.", p: "À l'endroit validé pendant l'essai. Votre équipe la prépare comme les autres." },
    ],
    rules: {
      h: "Ce qui ne change pas",
      items: [
        "Il ne prend que ce qui est sur le menu que vous approuvez, à vos prix.",
        "Une question d'allergie va toujours à votre équipe.",
        "Il ne prend aucun numéro de carte : le paiement se fait comme aujourd'hui.",
        "Rien n'est mis en service avant un essai réussi avec votre caisse. Si elle ne peut pas recevoir les commandes, on vous le dit.",
      ],
    },
    ticket: {
      label: "Simulation",
      title: "Commande au téléphone",
      meta: "Pizzéria Boom · pour emporter · 18 h 30",
      lines: [
        { qty: "1", item: "Grande toute garnie" },
        { qty: "1", item: "Poutine régulière" },
        { qty: "2", item: "Liqueurs" },
      ],
      confirmed: "Relue au client et confirmée",
      sentTo: "Envoyée, selon l'essai, à",
      destinations: ["votre caisse", "une tablette en cuisine", "une imprimante en cuisine"],
      or: "ou",
    },
    price: {
      tag: "Prix",
      value: "Incluse",
      note: `Dans le forfait Appels IA à ${formatCad(AI_CALLS_MONTHLY_CAD, "fr")} par mois, par adresse. Mise en service après un essai réussi avec votre caisse.`,
    },
    cta: "Essayer avec ma caisse",
  },
  faq: {
    h: "Les questions sur Appels IA.",
    items: [
      { q: "Combien ça coûte ?", a: `${formatCad(AI_CALLS_MONTHLY_CAD, "fr")} par mois, par adresse, taxes en sus, avec ${AI_CALLS_MINUTES.includedFr} minutes incluses. La mise en place coûte ${formatCad(PRICE_CAD.aiCallsSetup, "fr")}, une fois.` },
      { q: "Combien de minutes sont incluses ?", a: `${AI_CALLS_MINUTES.includedFr} minutes par mois, par adresse. Ensuite, ${AI_CALLS_MINUTES.extraFr} la minute, jusqu'au budget que vous fixez. Une fois le budget atteint, l'assistant ne prend plus d'appels et votre équipe répond. On vous avise avant.` },
      { q: "Est-ce que ça fonctionne avec ma caisse ?", a: "L'assistant envoie la commande dans votre caisse si elle peut la recevoir, sinon sur une tablette ou une imprimante en cuisine. On le vérifie par un essai avec votre caisse avant la mise en service. Dites-nous quel système vous utilisez dans la demande." },
      { q: "Combien coûte la prise de commandes ?", a: `Elle est incluse dans le forfait à ${formatCad(AI_CALLS_MONTHLY_CAD, "fr")} par mois, par adresse. On la met en service après un essai réussi avec votre caisse.` },
      { q: "Et si un client a une allergie ?", a: "L'assistant passe l'appel à votre équipe. Il ne confirme jamais qu'un plat est sans danger." },
      { q: "Et si personne ne répond au transfert ?", a: "L'assistant le dit au client en français ou en anglais et l'oriente vers votre boîte vocale ou votre façon habituelle de rappeler. On vérifie ce cas pendant la démo." },
      { q: "Je peux arrêter quand ?", a: "La durée de l'entente et la résiliation sont écrites avant la mise en service." },
    ],
  },
  apply: {
    h: "Demander une démo.",
    p: "Combien d'appels restent sans réponse en plein rush ? Trois questions sur votre resto, plus vos coordonnées. On vous écrit dans les 2 jours ouvrables pour fixer la démo.",
    badge: "Sans engagement.",
  },
};

const aiCallsEn: AiCallsContent = {
  meta: {
    title: "AI calls: who picks up the phone during the rush?",
    description:
      `An assistant answers in French or English when the team is at the counter, and passes the call to a person when needed. Demo on request. ${formatCad(AI_CALLS_MONTHLY_CAD, "en")} a month per location.`,
  },
  eyebrow: "AI calls · demo on request",
  h1: "Friday at 6 p.m. Who picks up the phone?",
  lede:
    "When everyone is at the counter, a phone assistant can take overflow calls in French or English. You decide what it can say and when a person needs to step in. We start with a demo using your own examples.",
  price: {
    monthly: formatCad(AI_CALLS_MONTHLY_CAD, "en"),
    monthlyUnit: "a month, per location",
    setup: `Setup: ${formatCad(PRICE_CAD.aiCallsSetup, "en")}, one time, for new clients.`,
    note: `Plus tax. ${AI_CALLS_MINUTES.includedEn} minutes included each month. After that, ${AI_CALLS_MINUTES.extraEn} a minute, up to the budget you set: once the budget is reached, calls go to your staff. Order-taking is included, after a successful test with your POS. The assistant never takes a payment. The term and cancellation are written into the agreement before it goes live.`,
  },
  cta: "Book a demo",
  ctaNote: "No commitment. Three questions about your restaurant.",
  audience: {
    h: "Who is it for?",
    items: [
      { t: "Busy fast-food restaurants", d: "On Friday night the phone rings while the whole team is at the oven and the counter." },
      { t: "Several locations or a franchise", d: "Every location gets the same questions: the hours, the address, the delivery area." },
      { t: "The phone that rings out", d: "At rush hour nobody can pick up, and the customer hangs up." },
    ],
  },
  does: {
    h: "What the assistant does",
    items: [
      "It answers in French or English, in the caller's language.",
      "It answers simple questions from information you approve: hours, addresses, delivery area.",
      "It hands the call to your staff as soon as a question goes beyond what it knows, or when the caller asks for a person.",
      "An allergy question always goes to your staff: the assistant never confirms that a dish is safe.",
    ],
  },
  doesNot: {
    h: "What it doesn't do",
    items: [
      "It doesn't send any order to your POS before a successful test. It never takes a payment.",
      "It never says a transfer worked before a person is on the line.",
      "It doesn't replace your team.",
      "We don't promise a number of orders or any return.",
    ],
  },
  steps: {
    h: "What we check in a demo",
    items: [
      { h: "Approved answers.", p: "You approve hours, addresses and delivery areas. If the information is missing, the assistant refers the question to your staff." },
      { h: "Language switches.", p: "We start in French and switch to English partway through the call. We use your examples to check that the assistant keeps the details straight." },
      { h: "Staff transfers.", p: "Allergy questions, exceptions and requests for a person go to your team. We also check what happens if nobody picks up." },
    ],
  },
  ordering: {
    eyebrow: "AI order-taking · included in the plan",
    h: "The order taken over the phone, sent to your POS.",
    p: `The assistant takes the whole order, reads it back to the customer, then sends it wherever the test worked for you: your POS, or a tablet or a printer in the kitchen. It's included in the ${formatCad(AI_CALLS_MONTHLY_CAD, "en")} plan. We test your menu and your POS before it goes live.`,
    steps: [
      { h: "The customer orders.", p: "The assistant takes the items, sizes and extras, then asks whether it's for pickup or delivery." },
      { h: "It reads the order back.", p: "The customer confirms every item before the order goes out. At the slightest doubt, the call goes to your staff." },
      { h: "The order reaches you.", p: "Wherever the test confirmed it works. Your team makes it like any other." },
    ],
    rules: {
      h: "What doesn't change",
      items: [
        "It only takes what's on the menu you approve, at your prices.",
        "An allergy question always goes to your staff.",
        "It never takes a card number: payment works the way it does today.",
        "Nothing goes live before a successful test with your POS. If it can't receive orders, we tell you.",
      ],
    },
    ticket: {
      label: "Simulation",
      title: "Phone order",
      meta: "Pizzéria Boom · pickup · 6:30 PM",
      lines: [
        { qty: "1", item: "Large all-dressed" },
        { qty: "1", item: "Regular poutine" },
        { qty: "2", item: "Soft drinks" },
      ],
      confirmed: "Read back to the customer and confirmed",
      sentTo: "Sent, depending on the test, to",
      destinations: ["your POS", "a kitchen tablet", "a kitchen printer"],
      or: "or",
    },
    price: {
      tag: "Price",
      value: "Included",
      note: `In the ${formatCad(AI_CALLS_MONTHLY_CAD, "en")}-a-month AI calls plan, per location. It goes live after a successful test with your POS.`,
    },
    cta: "Test it with my POS",
  },
  faq: {
    h: "AI calls questions.",
    items: [
      { q: "How much does it cost?", a: `${formatCad(AI_CALLS_MONTHLY_CAD, "en")} a month, per location, plus tax, with ${AI_CALLS_MINUTES.includedEn} minutes included. Setup costs ${formatCad(PRICE_CAD.aiCallsSetup, "en")}, one time.` },
      { q: "How many minutes are included?", a: `${AI_CALLS_MINUTES.includedEn} minutes a month, per location. After that, ${AI_CALLS_MINUTES.extraEn} a minute, up to the budget you set. Once the budget is reached, the assistant stops taking calls and your staff answer. We let you know before.` },
      { q: "Does it work with my POS?", a: "The assistant sends the order to your POS if it can receive it, or else to a tablet or a printer in the kitchen. We check it with a test on your POS before it goes live. Tell us which system you use in the request." },
      { q: "How much does order-taking cost?", a: `It's included in the ${formatCad(AI_CALLS_MONTHLY_CAD, "en")}-a-month plan, per location. It goes live after a successful test with your POS.` },
      { q: "What if a customer has an allergy?", a: "The assistant hands the call to your staff. It never confirms that a dish is safe." },
      { q: "What if nobody picks up the transfer?", a: "The assistant tells the caller in French or English and points them to your voicemail or your usual callback. We check this case in the demo." },
      { q: "Can I stop anytime?", a: "The agreement's term and cancellation are written down before it goes live." },
    ],
  },
  apply: {
    h: "Book a demo.",
    p: "How many calls go unanswered during your busiest shift? Three questions about your restaurant, plus your contact details. We write back within 2 business days to set up the demo.",
    badge: "No commitment.",
  },
};

const customFr: CustomContent = {
  meta: {
    title: "Sur mesure : diagnostic IA payé pour restos rapides",
    description:
      "Conseil et implantation en IA pour la restauration rapide au Québec. On commence par un diagnostic payé d'une seule tâche, chiffré par écrit. L'implantation est chiffrée à part.",
  },
  eyebrow: "Sur mesure · conseil et implantation en IA",
  h1: "Quelle tâche vous prend du temps chaque semaine ?",
  lede: "On examine une tâche avec la personne qui la fait. Vous repartez avec une recommandation écrite et une estimation de l'effort avant de décider si une automatisation vaut le coût.",
  examples: {
    h: "Ce que le diagnostic vous donne",
    items: [
      "Le déroulement actuel de la tâche, et la solution la plus simple pour la faire.",
      "Les coûts à vérifier, les risques et un critère de réussite.",
      "Notre avis écrit, même s'il est de garder votre méthode.",
    ],
  },
  steps: {
    h: "Le diagnostic payé porte sur une seule tâche",
    items: [
      { h: "Observer.", p: "Montrez-nous un exemple sans renseignements personnels. Qui fait le travail ? Avec quels outils ? Combien de minutes et de corrections par semaine ?" },
      { h: "Comparer.", p: "On décrit la méthode actuelle, puis la solution la plus simple. Un calcul peut suffire. Un assistant IA peut aussi préparer un résumé que le gérant révise." },
      { h: "Décider.", p: "Vous recevez le déroulement proposé, les coûts à vérifier, les risques, un critère de réussite et notre avis. On peut recommander de garder votre méthode." },
    ],
  },
  example: {
    tag: "Exemple fictif",
    h: "Le bilan du lundi",
    lede: `Huit pizzas de plus, mais ${formatCad(mondayTotal(MONDAY_REPORT.baseline) - mondayTotal(MONDAY_REPORT.offer), "fr")} de moins pour couvrir les frais fixes. Avant de relancer le rabais, regardons la marge de la soirée.`,
    head: { item: "Pizza vedette", baseline: "Référence", offer: "Promo" },
    rows: mondayRows("fr"),
    footnote: "Tous les montants sont en dollars canadiens, avant taxes. La référence est la moyenne des quatre jeudis précédents, aux mêmes heures. Le prix est net des rabais et remboursements.",
    decide: {
      h: "Ce que le gérant peut décider",
      p: `À ${formatCad(MONDAY_REPORT.offer.netPrice - MONDAY_REPORT.offer.variableCost, "fr")} de marge par pizza, il en aurait fallu ${pizzasToBreakEven()} pour égaler les ${formatCad(mondayTotal(MONDAY_REPORT.baseline), "fr")} habituels, avant les frais de campagne. Pour le prochain test, comparez deux soirées au prix courant, avec et sans vidéo. Vérifiez aussi les ventes des autres plats.`,
    },
    verify: {
      h: "Ce qu'on vérifie avant d'automatiser",
      p: "La marge correspond au prix net moins les aliments, l'emballage, les commissions et la main-d'œuvre additionnelle. Le gérant vérifie les totaux avec la caisse, les coûts et les événements inhabituels. La comparaison seule ne prouve pas l'effet de la promo.",
    },
  },
  note: "Diagnostic sur soumission. Implantation chiffrée séparément. On convient du prix du diagnostic par écrit avant de commencer. Toute mise en œuvre exige une soumission et votre accord. L'accès à la caisse, le développement, l'hébergement et le soutien ne font pas partie du diagnostic.",
  closer: { h: "Montrez-nous le dernier rapport refait à la main.", cta: "Parlons-en" },
};
const customEn: CustomContent = {
  meta: {
    title: "Custom: a paid AI assessment for fast-food restaurants",
    description:
      "AI consulting and implementation for Québec fast-food restaurants. We start with a paid assessment of one task, quoted in writing. Implementation is quoted separately.",
  },
  eyebrow: "Custom · AI consulting and implementation",
  h1: "Which task takes up your time every week?",
  lede: "We study one recurring task with the person who does it. You get a written recommendation and an estimate of the work involved before you decide whether to automate it.",
  examples: {
    h: "What the assessment gives you",
    items: [
      "The task's current steps, and the simplest way to do it.",
      "Cost assumptions to check, the risks and one success measure.",
      "Our written recommendation, even if it's to keep your current process.",
    ],
  },
  steps: {
    h: "The paid assessment covers one task",
    items: [
      { h: "Observe.", p: "Show us a sample with personal information removed. Who does the work? Which tools do they use? How many minutes and corrections does it take each week?" },
      { h: "Compare.", p: "We map the current steps and the simplest alternative. A formula may be enough. An AI assistant could draft a summary for the manager to review." },
      { h: "Decide.", p: "You receive a proposed workflow, cost assumptions, risks, a success measure and our recommendation. Keeping the current process is a valid outcome." },
    ],
  },
  example: {
    tag: "Fictional example",
    h: "The Monday report",
    lede: `Eight more pizzas sold, yet the store had ${formatCad(mondayTotal(MONDAY_REPORT.baseline) - mondayTotal(MONDAY_REPORT.offer), "en")} less to cover fixed costs. Before repeating the discount, look at the evening's contribution.`,
    head: { item: "Featured pizza", baseline: "Baseline", offer: "Offer" },
    rows: mondayRows("en"),
    footnote: "All amounts in Canadian dollars before tax. The baseline averages the previous four Thursdays during the same hours. Prices are net of discounts and refunds.",
    decide: {
      h: "What the manager can decide",
      p: `At ${formatCad(MONDAY_REPORT.offer.netPrice - MONDAY_REPORT.offer.variableCost, "en")} per pizza, the store needed ${pizzasToBreakEven()} pizzas to match its usual ${formatCad(mondayTotal(MONDAY_REPORT.baseline), "en")} before campaign costs. For the next test, compare two shifts at the regular price, with and without video. Check sales of other dishes as well.`,
    },
    verify: {
      h: "What we verify before automating",
      p: "Contribution is the net price less ingredients, packaging, commissions and extra labour. The manager checks the totals against the register, cost records and unusual events. A difference between shifts alone cannot establish the impact of the promotion.",
    },
  },
  note: "Paid assessment by quote. Implementation quoted separately. We agree on the assessment fee in writing before starting. Any build requires a separate written proposal and your approval. Register access, development, hosting and ongoing support are outside the assessment.",
  closer: { h: "Show us the last report you put together by hand.", cta: "Let's talk" },
};

export const AI_CALLS: Record<Locale, AiCallsContent> = { fr: deepMapStrings(aiCallsFr, frenchNonBreakingSpaces), en: aiCallsEn };
export const CUSTOM: Record<Locale, CustomContent> = { fr: deepMapStrings(customFr, frenchNonBreakingSpaces), en: customEn };

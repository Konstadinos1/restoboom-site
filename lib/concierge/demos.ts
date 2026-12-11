/**
 * Fictional demos, kept apart from the concierge's fact sheet on purpose: nothing here is about RestoBoom, and the
 * engine never answers a concierge question from this data. Both businesses are invented. The franchise demo is
 * text only: it shows written answers to simple questions during a rush, with no phone or voice feature implied.
 */
import type { Bilingual } from "./facts";

export type DemoId = "pizzeria" | "franchise";
type DemoIntent = { keywords: readonly string[]; answer: Bilingual };
export type Demo = { badge: Bilingual; intro: Bilingual; intents: readonly DemoIntent[]; unknown: Bilingual };

const PIZZERIA: Demo = {
  badge: { fr: "Démo fictive : Pizzeria Démo", en: "Fictional demo: Demo Pizzeria" },
  intro: {
    fr: "Démo fictive. Vous êtes un client de la « Pizzeria Démo », qui n'existe pas. Posez une question sur le menu, par exemple : « Avez-vous des pizzas végé ? ». Rien de ce que vous écrivez n'est envoyé.",
    en: "Fictional demo. You're a customer of “Demo Pizzeria”, which doesn't exist. Ask about the menu, for example: “Do you have veggie pizzas?”. Nothing you type is sent anywhere.",
  },
  intents: [
    {
      keywords: ["allergie", "allergies", "allergique", "arachide", "noix", "allergy", "allergic", "peanut", "nuts"],
      answer: {
        fr: "Pour une allergie, cette pizzeria fictive vous dirait de vérifier directement avec l'équipe avant de commander. Un assistant ne devrait jamais confirmer qu'un plat est sans danger.",
        en: "For an allergy, this fictional pizzeria would tell you to check directly with the staff before ordering. An assistant should never confirm a dish is safe.",
      },
    },
    {
      keywords: ["vege", "vegetarien", "vegetarienne", "vegetarian", "veggie", "sans viande", "meatless"],
      answer: {
        fr: "Démo : deux pizzas sans viande au menu fictif, la Margherita et la Végé du jardin (poivrons, champignons, oignons, olives).",
        en: "Demo: two meatless pizzas on the fictional menu, the Margherita and the Garden Veggie (peppers, mushrooms, onions, olives).",
      },
    },
    {
      keywords: ["gluten", "sans gluten", "gluten free", "celiaque", "celiac"],
      answer: {
        fr: "Démo : une croûte sans gluten est offerte, préparée dans une cuisine où il y a du gluten.",
        en: "Demo: a gluten-free crust is available, made in a kitchen that also handles gluten.",
      },
    },
    {
      keywords: ["grandeur", "grandeurs", "format", "formats", "taille", "pouces", "size", "sizes", "inch", "inches"],
      answer: { fr: "Démo : trois formats, petite 10 po, moyenne 12 po et grande 14 po.", en: "Demo: three sizes, small 10 in, medium 12 in and large 14 in." },
    },
    {
      keywords: ["heure", "heures", "ouvert", "ouverte", "ferme", "fermez", "horaire", "hours", "open", "close", "closing"],
      answer: { fr: "Démo : ouvert tous les jours de 11 h à 23 h (horaire fictif).", en: "Demo: open every day from 11 am to 11 pm (fictional hours)." },
    },
    {
      keywords: ["livraison", "livrez", "livrer", "delivery", "deliver"],
      answer: { fr: "Démo : livraison dans un rayon de 5 km (zone fictive).", en: "Demo: delivery within 5 km (fictional zone)." },
    },
    {
      keywords: ["prix", "combien", "cout", "price", "cost", "how much"],
      answer: { fr: "Cette démo n'affiche aucun prix.", en: "This demo doesn't show any prices." },
    },
    {
      keywords: ["menu", "pizza", "pizzas", "carte", "choix", "garnie"],
      answer: {
        fr: "Démo : Margherita, Pepperoni, Végé du jardin et Toute garnie, en trois formats.",
        en: "Demo: Margherita, Pepperoni, Garden Veggie and All-Dressed, in three sizes.",
      },
    },
  ],
  unknown: {
    fr: "La Pizzeria Démo n'a pas cette info. Un bon assistant dirait de vérifier avec le resto plutôt que d'inventer.",
    en: "Demo Pizzeria doesn't have that info. A good assistant would say to check with the restaurant rather than make something up.",
  },
};

const FRANCHISE: Demo = {
  badge: { fr: "Démo fictive : Franchise Démo", en: "Fictional demo: Demo Franchise" },
  intro: {
    fr: "Démo fictive. « Franchise Démo » a trois adresses inventées : Nord, Centre et Sud. À l'heure de pointe, quand l'équipe est débordée, l'assistant répond par écrit aux questions simples. Essayez : « Laquelle ferme le plus tard ? ». Rien n'est envoyé.",
    en: "Fictional demo. “Demo Franchise” has three made-up locations: North, Centre and South. During the rush, when the team is swamped, the assistant answers simple questions in writing. Try: “Which one closes latest?”. Nothing is sent.",
  },
  intents: [
    {
      keywords: ["commande", "ma commande", "statut", "suivi", "order", "my order", "status", "tracking"],
      answer: {
        fr: "Démo : l'assistant ne voit pas les commandes. Il dirait de vérifier auprès de la succursale qui l'a reçue. Ici, rien n'est transmis.",
        en: "Demo: the assistant can't see orders. It would say to check with the location that took it. Here, nothing is passed on.",
      },
    },
    {
      keywords: ["traiteur", "groupe", "evenement", "catering", "group", "event", "party"],
      answer: {
        fr: "Démo : une vraie version noterait que c'est une demande pour l'équipe, sans rien promettre. Dans cette démo, rien n'est envoyé.",
        en: "Demo: a real version would flag this as a request for the team, without promising anything. In this demo, nothing is sent.",
      },
    },
    {
      keywords: ["tard", "plus tard", "minuit", "soir", "late", "latest", "midnight", "tonight"],
      answer: { fr: "Démo : la succursale Centre ferme le plus tard, à minuit.", en: "Demo: the Centre location closes latest, at midnight." },
    },
    {
      keywords: ["heure", "heures", "ouvert", "ouverte", "horaire", "ferme", "hours", "open", "close"],
      answer: {
        fr: "Démo : Nord 11 h à 22 h, Centre 11 h à minuit, Sud 16 h à 22 h (horaires fictifs).",
        en: "Demo: North 11 am to 10 pm, Centre 11 am to midnight, South 4 pm to 10 pm (fictional hours).",
      },
    },
    {
      keywords: ["adresse", "adresses", "succursale", "succursales", "proche", "address", "location", "locations", "where", "nearest"],
      answer: {
        fr: "Démo : trois succursales fictives, Nord, Centre et Sud. Une vraie version donnerait leurs adresses réelles.",
        en: "Demo: three fictional locations, North, Centre and South. A real version would give their real addresses.",
      },
    },
  ],
  unknown: {
    fr: "Franchise Démo n'a pas cette info. Une vraie version dirait de vérifier avec la succursale plutôt que d'inventer.",
    en: "Demo Franchise doesn't have that info. A real version would say to check with the location rather than make something up.",
  },
};

export const DEMOS: Record<DemoId, Demo> = { pizzeria: PIZZERIA, franchise: FRANCHISE };

export const DEMO_EXITED: Bilingual = {
  fr: "Fin de la démo. On revient aux questions sur RestoBoom.",
  en: "Demo over. Back to questions about RestoBoom.",
};

export const DEMO_MENU: Bilingual = {
  fr: "Deux démos fictives, avec des entreprises inventées. Laquelle voulez-vous essayer ?",
  en: "Two fictional demos, with made-up businesses. Which one do you want to try?",
};

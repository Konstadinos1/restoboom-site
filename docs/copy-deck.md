# RestoBoom Marketing Site — Copy Deck v3.3

v3.3 (Dec 16 2026, preview only, pending the owner's approval): video leads the home page. Basis: the owner's email « RestoBoom | USP and three services for Claude Duet » and its PDF « RestoBoom-Services-FR-EN » (Dec 16 2026). Hero « On filme votre plat vedette. On vérifie ce qui se vend. » / "We film your signature dish. You see what sells.", with the 30-day review of traceable orders in the subline (flagged for the owner's approval before it becomes a commitment); hero phone shows a 30-day campaign (dish, on-site shoot, 30-day review); service cards: Vidéo « Savoir quelle promo refaire. », Appels IA « Vendredi, 18 h. Qui répond au téléphone ? », Sur mesure « Une tâche, un diagnostic payé. »; new FAQ on how the review works; closer « Quel plat voulez-vous mettre en vedette ? ». /appels-ia/ leads with the demo request, lists what the demo checks (answers, two languages, transfer incl. nobody picking up), keeps $297/month per location with no setup fee for answering and transfer only, and says included minutes and overages are set in writing; ordering, POS entry and payments are excluded from the base plan (PR #38's ordering option stays separate). /sur-mesure/ starts with a paid assessment of one task (Observer, Comparer, Décider), shows the fictional Monday report (40 pizzas × $10 = $400 vs 48 × $8 = $384; 50 needed to match) and quotes implementation separately. /tarifs/ and /en/pricing/: same prices, new h1, lede and a « Que contient le bilan ? » FAQ. Prices, routes, forms and design unchanged.

## Claim register additions (v3.3)

| Claim on the site | Basis |
|---|---|
| After 30 days, review the orders we can trace to the offer and decide together whether to run it again | Owner's email, Dec 16 2026 (proposed homepage copy). Monthly plans only; Lancement's scope has no 30-day report. Needs the owner's yes as a commitment |
| The review compares four similar weeks and separates views, clicks and confirmed orders traced to a link or code; says so when data can't settle it | Owner's email and PDF p.1, Dec 16 2026; positioning brief (measurement), Dec 15 2026 |
| Appels IA: included minutes, overages, term and cancellation set in the written agreement; ordering, POS entry and payments outside the base plan | Owner's email and PDF p.2, Dec 16 2026 |
| Appels IA demo checks answers, both languages and staff transfers, including nobody picking up | PDF p.2; voice test runbook, Dec 15 2026 |
| Sur mesure: paid assessment of one task, fee agreed in writing; implementation quoted separately; register access, development, hosting and support outside the assessment | PDF p.3, Dec 16 2026 |
| Monday report (fictional figures) | PDF p.4, Dec 16 2026; arithmetic checked in tests/unit/launch-kit.test.ts |

# Copy Deck v3.2 (kept for history)

v3.2 (Dec 14 2026): the home page sells one outcome, more orders for Québec fast-food restaurants without taking the owner's time, with the three services as the ways in: 1. Vidéo (from $1,195/mo), 2. Appels IA ($297/mo per location), 3. Sur mesure (quoted). New hero « Plus de commandes. Zéro casse-tête. » / "More orders. Zero headaches." (owner's pick, Dec 15 2026: "Option 1", confirmed "1" after comparing all three on the preview; replaces « Plus de commandes pour votre resto rapide. »), the hero phone kept from v3.1, showing a message exchange again: the owner asks for more orders, RestoBoom answers with the three services as an order ticket, the owner says OK (owner's asks, Dec 14 2026: "i liked the phone we had last version can we keep that and add this on the phone inside"; Dec 15 2026: "i atill like when the phone shoews it like text messages can you do tht"), three priced service blocks linking to /tarifs/, /appels-ia/ and /sur-mesure/, a proof band (the founder's 30 years on a fast-food floor, then the Appels IA mock call), an approval band for all three services, a six-question FAQ and the « Parlons de votre resto » closer. Video detail (modules, steps, plan cards) now lives on /tarifs/ only. Basis: owner's « Yes, build a preview » (Dec 14 2026, 11:44 AM) to the three-services proposal. Pending his review before merge.

Date: 2026-12-11 · Change: the owner widened the target from pizzerias alone to Québec quick-service restaurants, mainly pizzerias, drive-throughs and casse-croûtes (owner's words, Dec 10 2026: "Not just pizzeria, qsr in quebec is the target, mainly pizzeria drive through and casse croutes"). Same offer, packages, sections and rules as v3.0; only the audience wording changes. Dec 11 follow-up: owner asked to drop « service au volant » ("sounds corny") and focus on Québec fast food in proper French: the site says « restauration rapide » and « restos rapides », and never names drive-throughs. Dec 11 second follow-up: owner asked for "different plans for videos", on the site, with no mention of voice AI. The site now shows three monthly plans with prices and a one-time Launch package (see claim register). Pending owner review of the copy before merge.
Source of truth for the offer: RestoBoom 2027 Business Plan, Québec QSR revision (Dec 11 2026), which supersedes the Dec 10 review draft.
Offer: French-first marketing strategy and short-form video for Québec fast food (restauration rapide), from pizzerias to casse-croûtes. Filming starts in Laval and Greater Montréal. RestoBoom plans, films on site and edits. Two packages from launch: Strategy + Shoot (one time) and Monthly Strategy + Content, plus a custom quote. No public prices.
The text lives in lib/content.ts, components/PricingTable.tsx, components/SiteHeader.tsx, components/SiteFooter.tsx, components/diagnostic/copy.tsx and the tarifs / pricing / diagnostic page files.

v3.0 (Dec 10 2026): owner approved the pizzeria strategy + video copy map (Claude Doc "restoboom.com copy map: pizzeria marketing and video").

## Claim register (v3.1)

| Claim on the site | Basis |
|---|---|
| RestoBoom plans, films on location and edits | 2027 plan §1–2 |
| Strategy + Shoot: brief, hooks and shot list, shoot, captioned vertical clips, release plan | 2027 plan §2 |
| Monthly: recurring shoots and edits, content calendar, monthly results review shaping the next shoot | 2027 plan §2 |
| Clip count, filming time, revisions, footage rights and turnaround agreed in writing | 2027 plan §2 |
| Posting, community management, paid media and ad spend not included unless scoped separately | 2027 plan §2 |
| Owner approves before release; talent and music permissions confirmed before filming | 2027 plan §5 |
| Reporting keeps reach, intent (menu clicks, confirmed calls) and matched orders separate; matched ≠ incremental | 2027 plan §2 scorecard |
| Plans, CAD plus GST/QST: Essentiel $1,195/mo (1 shoot, 3 clips, written report), Croissance $1,895/mo (1 shoot, 6 clips, calendar, review call), Premium $3,295/mo (2 shoots, 12 clips, calendar, review call, ad-ready cuts); Lancement $1,695 one time (brief, 1 shoot, 4 clips, release plan); custom on quote; travel extra outside Laval and Greater Montréal; ad budget separate | Owner's ask Dec 11 2026; prices = 2027 plan floor formula (8 / 14 / 24 / 12 delivery hours at $60/h, $100 direct per shoot, 50% margin), rounded up to the next $95. Pending owner approval before publishing |
| No guarantee of virality, reach, sales or payback | 2027 plan §1 |
| Québec fast food (restauration rapide): pizzerias, casse-croûtes, restos rapides; filming starts in Laval and Greater Montréal; Québec French first | Owner's message Dec 10 2026; 2027 plan (QSR revision) §1 |
| Form requests stored in Canada | Supabase project in ca-central-1 |
| « Appels IA »: sold as a service at $297 CAD a month per location, plus tax, no setup fee; answers calls in French or English, simple questions from owner-approved info, hands the call to staff; allergy questions always go to staff; enters no order into the POS without the order-taking option (next row); no claim that clients already use it, no dates, no promise of orders or return | Owner's message Dec 13 2026 (« I should have voice ai in my website »), then « we need to sell as it should be » and his pick of $297/mo with no setup fee after a competitor check (Maple, Loman, Slang pricing pages), Dec 13 2026, 11:33 PM |
| « Prise de commandes IA » (« AI order-taking »): an option on Appels IA, section `#commandes` on /appels-ia/ and /en/ai-calls/, plus one line on the home page's Appels IA block. The assistant takes the whole order, reads it back, and sends it to the POS, or to a tablet or printer in the kitchen when the POS can't receive it; menu and prices the owner approves; allergy questions go to staff; no card number taken, payment as today; POS fit checked during the demo. Price: quote-based (« Sur soumission »), written into the agreement. No POS brand named until one is confirmed to work. Example ticket labelled « Exemple ». | Owner's voice message in his main channel, Dec 16 2026 (relayed): « I want in the site, and then I need a doc or like architecture of how to build it so it could be able to take orders and place them in a POS » and « able to take orders and bring them to the POS system ». Preview only; price and the no-card rule pending his review |
| « Appels IA » demo request: three questions (calls a week, locations, ordering system), same form queue as the diagnostic | Same thread, Dec 13 2026 |
| « Appels IA » call-in demo: « Appelez la démo » section under the price, a number answered as Pizzéria Boom (made up, says early it's a RestoBoom demo, no real order, 3 minutes max) and a sample call with its written exchange; allergy line goes to staff. Number and recordings come from env vars; none set until the owner picks a provider. Details: `docs/appels-ia-demo.md` | Owner's pick in the Appels IA thread, Dec 14 2026 (« On the Appels IA page ») |
| « Appels IA » voice demo in the browser: « Parlez à la démo », a button that loads LiveKit's widget on click, with a note saying it's an AI assistant, a made-up pizzeria, no real order, and that LiveKit, a U.S. service, records the conversation. Shown only when the build has a LiveKit agent id; production has none. Details: `docs/appels-ia-demo.md` | Owner's request, Dec 25 2026 (« add the LiveKit demo to the RestoBoom website (not Twilio) »). Pending owner review of the wording |
| Home: « Plus de commandes. Zéro casse-tête. » / "More orders. Zero headaches." as the hero line (owner's pick, Dec 15 2026), with fast food named in the meta title and proof line,, with the FAQ saying plainly that nobody can guarantee views, calls or orders | Owner's go-ahead to the three-services proposal, Dec 14 2026 |
| Home: the founder has spent 30 years on a fast-food floor | Owner's own figure (about 30 years of fast-food floor operations), in the proposal he approved Dec 14 2026 |
| Home: no testimonials (« Pas de faux témoignages ici ») | Voice rule: no testimonials unless real and sourced; none exist yet |
| « Sur mesure »: AI consulting and implementation (AI agents, LLMs), quote only; paid discovery first, then a written quote before any implementation; no implementation price; no result or integration promised up front | Owner, Dec 13 2026: "the custom should be ai consulting implementation of ai agemts llm etc" |

Not on the public site until the owner approves: deposits, shoot length, turnaround, posting promises, the voice / missed-call pilot, the drive-through pilot, any named POS integration (order-taking into « your POS » is described generically since Dec 16 2026), the campaign-tracker product, review management, customer profiles and automated follow-ups. The hero A/B test no longer varies the headline (both buckets see the same one); the experiment framework and its analytics tag are dormant.

Still describing the retired texting platform, to rewrite separately: /conditions/, /en/terms/, and the texting section of /confidentialite/ and /en/privacy/.

---

> Everything below is copy deck v2.0 (texting platform, Oct 2026), kept for history. It no longer describes the live site.

# RestoBoom Marketing Site — Copy Deck v2.0

Date: 2026-10-31 · Decision: **Option B** — platform deck (Oct 18) is authoritative.
Product: restaurant growth platform (missed-call text-back, unified inbox, reviews, follow-ups, regulars).
Pricing: Solo 149 $ / Multi 449 $ / Franchise 1 299 $ CAD + setup fees. TPS/TVQ en sus.
Languages: French master at `/`, English mirror at `/en/`. Supabase stores diagnostic leads.
Supersedes: brief's "AI copywriting $19/$49" framing (retired). Inherits voice rules + claim register discipline from restoboom-site-copy.md v1.0.

Voice rules (inherited): one screen one idea · facts over adjectives (banned: puissant, innovant, solution complète, seamless, robust) · compliance said plainly · operator vocabulary (resto, adresse, rush, trio, en service, en sus) · no testimonials, no stats, no awards unless real and sourced.

---

## ROUTE MAP

| Route (FR, default) | Route (EN mirror) | Page |
|---|---|---|
| `/` | `/en` | Home |
| `/tarifs` | `/en/pricing` | Pricing |
| `/diagnostic` | `/en/diagnostic` | Free diagnostic (Supabase lead form) |
| `/confidentialite` | `/en/privacy` | Privacy |
| `/conditions` | `/en/terms` | Terms |
| `/sitemap.xml`, `/robots.txt` | same | Generated routes |
| 404 (FR) | — | Not found |

Language switcher in header: FR | EN. French is default and at root (Law 25 / Quebec French primacy). No preloader/boot gate (Act 0 skipped for speed + Lighthouse); igloo discipline kept.

---

# PAGE 1 — HOME `/` (EN: `/en`)

## Nav (fixed)
- FR: Plateforme · Conformité · Tarifs · Diagnostic gratuit · FR/EN toggle
- EN: Platform · Compliance · Pricing · Free diagnostic · EN/FR toggle
- Wordmark: RESTOBOOM. — tagline (small): Fait au Québec. / Made in Québec.

## S1 — Hero (deck Act 1, reused verbatim)
- Kicker — FR: Plateforme de croissance pour restaurants du Québec · EN: The growth platform for Québec restaurants
- H1 — FR: « Le resto qui répond à tout. » · EN: "The restaurant that answers everything."
- Body — FR: « Appels manqués, textos, avis, relances : RestoBoom répond à chaque client, en français d'abord. Votre équipe reste en service. »
  EN: "Missed calls, texts, reviews, follow-ups: RestoBoom answers every guest, in French first. Your team stays in service."
- CTA primary — FR: Réserver une démo · EN: Book a demo → `/diagnostic`
- CTA secondary — FR: Voir la plateforme · EN: See the platform → `/#plateforme`
- Meta strip — FR: Conçu et hébergé au Canada · LCAP et Loi 25 par conception · Facturé en dollars canadiens
  EN: Built and hosted in Canada · CASL and Law 25 by design · Priced in CAD

## S2 — Pain points (deck Act 2 scene + qualitative pains, no stats)
- Kicker — FR: Le problème · EN: The problem
- Display — FR: « 12 h 15. » · EN: "12:15."
- Body — FR: « Le téléphone sonne en plein rush. Personne ne peut décrocher. À 12 h 16, le trio commande ailleurs. »
  EN: "The phone rings mid-rush. Nobody can pick up. At 12:16, the order goes somewhere else."
- Resolve (accent line) — FR: « RestoBoom envoie un texto en **15 secondes**. Avec le lien pour commander. »
  EN: "RestoBoom texts back in **15 seconds**. With the link to order."
- Pain list (H3s, FR / EN):
  1. « Le téléphone, c'est le rush. » / "The phone is the rush." — « Chaque appel manqué pendant le service est une commande qui part chez le voisin. » / "Every missed call during service is an order that goes to the place next door."
  2. « Les avis attendent. » / "Reviews wait." — « Un avis sans réponse, c'est un client qui parle dans le vide. Vous y répondrez après le service — peut-être. » / "An unanswered review is a guest talking into the void. You'll answer after service — maybe."
  3. « Les relances ne partent jamais. » / "Follow-ups never send." — « Les habitués qu'on n'a pas vus depuis 60 jours, personne n'a le temps de les rappeler un par un. » / "Regulars you haven't seen in 60 days — nobody has time to call them one by one."
  4. « Les habitués sont des inconnus. » / "Regulars are strangers." — « Vos données de caisse savent qui dépense et qui disparaît. Rien n'en sort. » / "Your POS data knows who spends and who disappears. Nothing comes of it."

## S3 — Platform (deck Act 3, id `#plateforme`; 4 sub-blocks)
### 01 — La réception / The front desk
- H3 — FR: « La réception qui ne ferme jamais. » · EN: "A front desk that never closes."
- Body — FR: « Texto, courriel, Messenger, Instagram, clavardage : toutes les conversations dans une seule boîte, par adresse. Appel manqué ? Réponse texte en 15 secondes, dans la langue du client. La réception automatisée répond aux heures, à l'adresse, au menu — jour et nuit. Elle se présente comme automatisée, d'entrée de jeu. »
  EN: "SMS, email, Messenger, Instagram, web chat: every conversation in one inbox per location. Missed call? A text goes back in 15 seconds, in the guest's language. The automated front desk answers hours, address and menu questions, day and night. It says it's automated, first thing."
- Specs — FR: Réponse aux appels manqués en 15 s · 5 canaux, une boîte · « ARRET » respecté à la lettre
  EN: Missed-call reply in 15 s · 5 channels, one inbox · "STOP" respected to the letter

### 02 — Les avis / Reviews
- H3 — FR: « Chaque avis mérite une réponse. » · EN: "Every review deserves an answer."
- Body — FR: « Après la commande, RestoBoom demande l'avis. Chaque client reçoit le lien Google, peu importe la note. Un avis serré ? Le gérant est alerté, la conversation reste privée. Une réponse à publier ? L'ébauche est rédigée, vous approuvez. »
  EN: "After the order, RestoBoom asks for the review. Every guest gets the Google link, whatever the rating. A rough one? The manager is alerted and the conversation stays private. A reply to post? The draft is written; you approve it."
- Specs — FR: Demande d'avis après commande · Réponses suggérées, vous approuvez · Aucun filtrage d'avis
  EN: Review request after each order · Suggested replies, you approve · No review gating

### 03 — Les relances / Follow-ups
- H3 — FR: « Les relances partent seules. Au bon moment. » · EN: "Follow-ups send themselves. At the right time."
- Body — FR: « Souper d'équipe, anniversaire, client absent depuis 60 jours : des séquences qui partent au bon moment, dans les heures permises, et s'arrêtent net dès que le client écrit « ARRET ». »
  EN: "Staff night, birthday, a guest absent for 60 days: sequences that send at the right moment, inside permitted hours, and stop the instant a guest texts STOP."
- Specs — FR: Heures de paix 21 h à 9 h · Désabonnement immédiat · Consentement vérifié avant chaque envoi
  EN: Quiet hours 9 pm to 9 am · Instant unsubscribe · Consent checked before every send

### 04 — Les habitués / Regulars
- H3 — FR: « Connaissez vos habitués comme un serveur de quartier. » · EN: "Know your regulars like a neighbourhood server does."
- Body — FR: « Dépense à vie, dernière visite, étiquettes : chaque client a une fiche, alimentée par vos données de caisse. Et des listes qui trouvent les VIP partis depuis 30 jours en une recherche. »
  EN: "Lifetime spend, last visit, tags: every guest has a profile, fed by your POS data. And lists that find VIPs gone 30 days in one search."
- Specs — FR: Importation CSV dès le premier jour · Profils alimentés par la caisse · Listes intelligentes
  EN: CSV import from day one · Profiles fed by your POS · Smart lists

## S4 — How it works (NEW, 3 steps)
- Kicker — FR: Comment ça marche · EN: How it works
- H2 — FR: « Trois étapes. Puis le service continue. » · EN: "Three steps. Then service carries on."
1. FR: « On branche. » — « Votre numéro reste le même. On connecte vos canaux et on importe vos clients par CSV, dès le premier jour. »
   EN: "We connect." — "Your number stays the same. We hook up your channels and import your guests by CSV, from day one."
2. FR: « RestoBoom répond. » — « Appel manqué pendant le rush ? Réponse texto en 15 secondes. La réception automatisée couvre les heures, l'adresse, le menu — jour et nuit. »
   EN: "RestoBoom answers." — "Missed call mid-rush? A text goes back in 15 seconds. The automated front desk covers hours, address, menu — day and night."
3. FR: « Vous approuvez. » — « Avis et relances : les ébauches sont rédigées, vous approuvez avant que ça parte. Le consentement est vérifié, les heures de paix respectées, 21 h à 9 h. »
   EN: "You approve." — "Reviews and follow-ups: drafts are written, you approve before anything sends. Consent checked, quiet hours respected, 9 pm to 9 am."

## S5 — Compliance (deck Act 4, id `#conformite`)
- H2 — FR: « Conforme par conception. » · EN: "Compliant by design."
- Body — FR: « Vos données et celles de vos clients restent au Canada. Aucun envoi sans consentement, et le désabonnement est immédiat : STOP, ARRET, peu importe le mot. Les droits prévus par la Loi 25 — accès, rectification, suppression — sont des fonctions du produit, pas une promesse en petits caractères. »
  EN: "Your data and your guests' data stay in Canada. No send without consent, and unsubscribing is instant: STOP, ARRET, either word. Law 25 rights — access, correction, deletion — are product features, not fine print."
- Fact rows:
  - FR: Données au Canada / Hébergement canadien, flux tiers listés · EN: Data in Canada / Canadian hosting, third-party flows listed
  - FR: LCAP / CASL · Consentement tracé avant chaque envoi · EN: CASL · Consent logged before every send
  - FR: Loi 25 / Law 25 · Accès, correction, suppression : intégrés · EN: Law 25 · Access, correction, deletion: built in

## S6 — Sample outputs (NEW; illustrative, clearly labelled)
- Kicker — FR: Exemples · EN: Examples
- H2 — FR: « Ce que RestoBoom écrit pour vous. » · EN: "What RestoBoom writes for you."
- Card 1 — label FR: Après un appel manqué · SMS · EN: After a missed call · SMS
  FR: « Bonsoir ! Désolé d'avoir manqué votre appel — le menu et la commande en ligne sont ici : [lien]. Répondez ARRET pour ne plus recevoir de messages. »
  EN: "Hi! Sorry we missed your call — the menu and online ordering are right here: [link]. Reply STOP and you won't hear from us again."
- Card 2 — label FR: Ébauche de réponse à un avis Google (2 étoiles) · EN: Draft reply to a Google review (2 stars)
  FR: « Merci d'avoir pris le temps de nous écrire, et désolé que ce soir-là n'ait pas été à la hauteur. Ce n'est pas notre standard. J'aimerais en parler — passez au resto ou écrivez-moi directement. — [Prénom], gérant »
  EN: "Thanks for taking the time to write, and sorry that night wasn't up to standard. It isn't ours either. I'd like to make it right — drop by or write me directly. — [First name], manager"
- Card 3 — label FR: Relance — client absent depuis 60 jours · EN: Follow-up — guest absent 60 days
  FR: « Bonsoir [Prénom] ! Ça fait un bout. Votre table vous attend — ce samedi, le trio est de retour : [lien] »
  EN: "Evening, [First name]! It's been a while. Your table's waiting — this Saturday the trio is back: [link]"
- Caption — FR: « Exemples illustratifs, aucun message réel. Les ébauches partent seulement après votre approbation. »
  EN: "Illustrative examples, no real messages. Drafts send only after your approval."

## S7 — Pricing summary (deck Act 5, compact) → full table on /tarifs
- Kicker — FR: Tarifs · EN: Pricing
- H2 — FR: « Trois tarifs. En dollars canadiens. » · EN: "Three plans. In Canadian dollars."
- Table: Solo 149 $/mois (une adresse) · Multi 449 $/mois (jusqu'à 5 adresses) · Franchise 1 299 $/mois (votre réseau, votre marque)
- Fine print — FR: Facturation mensuelle en CAD. TPS et TVQ en sus. Textos inclus par palier; surplus facturés au segment.
  EN: Billed monthly in CAD. GST and QST extra. SMS included by tier; overage billed per segment.
- CTA — FR: Voir les tarifs · EN: See pricing → `/tarifs`

## S8 — FAQ (home subset, 5 questions)
- Kicker — FR: Questions · EN: Questions
- H2 — FR: « Les questions qu'on nous pose. » · EN: "What people ask us."
1. Q FR: « L'automatisation se cache-t-elle ? » A FR: « Non. Elle se présente comme automatisée, d'entrée de jeu. »
   EN: "Does the automation hide itself?" / "No. It says it's automated, first thing."
2. Q FR: « Où sont hébergées mes données ? » A FR: « Au Canada. Hébergement canadien, flux tiers listés. »
   EN: "Where is my data hosted?" / "In Canada. Canadian hosting, third-party flows listed."
3. Q FR: « Et le consentement pour les textos ? » A FR: « Aucun envoi sans consentement vérifié. STOP ou ARRET, et c'est immédiat. Heures de paix : 21 h à 9 h. »
   EN: "What about texting consent?" / "No send without verified consent. STOP or ARRET, and it's instant. Quiet hours: 9 pm to 9 am."
4. Q FR: « Filtrez-vous les avis Google ? » A FR: « Non. Chaque client reçoit le lien Google, peu importe la note. »
   EN: "Do you filter Google reviews?" / "No. Every guest gets the Google link, whatever the rating."
5. Q FR: « Qui approuve ce qui part ? » A FR: « Vous. Les réponses aux avis et les relances restent des ébauches jusqu'à votre approbation. »
   EN: "Who approves what goes out?" / "You. Review replies and follow-ups stay drafts until you approve them."

## S9 — Closer (deck Act 6)
- H2 — FR: « Votre prochain appel manqué devient une commande. » · EN: "Your next missed call becomes an order."
- Sub — FR: « 30 minutes. Vos vrais scénarios. Pas de diapositives. » · EN: "30 minutes. Your real scenarios. No slide deck."
- CTA — FR: Réserver une démo · EN: Book a demo → `/diagnostic`

## Footer
- FR: RESTOBOOM. — Fait au Québec. — © 2026 · EN: RESTOBOOM. — Made in Québec. — © 2026
- Links FR: Plateforme · Conformité · Tarifs · Diagnostic gratuit · Confidentialité · Conditions · bonjour@restoboom.ca (PLACEHOLDER email)
- Links EN: Platform · Compliance · Pricing · Free diagnostic · Privacy · Terms

---

# PAGE 2 — PRICING `/tarifs` (EN: `/en/pricing`)

- SEO title FR: Tarifs — RestoBoom · EN: Pricing — RestoBoom
- SEO description FR: Trois tarifs pour restaurants du Québec : Solo 149 $, Multi 449 $, Franchise 1 299 $ par mois, en CAD. TPS et TVQ en sus.
  EN: Three plans for Québec restaurants: Solo $149, Multi $449, Franchise $1,299 a month, in CAD. GST and QST extra.

- H1 — FR: « Trois tarifs. En dollars canadiens. » · EN: "Three plans. In Canadian dollars."
- Intro — FR: « Le prix du plan suit vos adresses, pas vos fonctionnalités. Toutes les fonctions — réception, avis, relances, habitués — sont incluses partout. »
  EN: "The plan follows your locations, not your feature list. Every function — front desk, reviews, follow-ups, regulars — is included everywhere."

Tier table (columns: Solo / Multi / Franchise):
- Row prix — FR: 149 $/mois · 449 $/mois · 1 299 $/mois (+ installation : 499 $ · 1 499 $ · 4 999 $)
  EN: $149/mo · $449/mo · $1,299/mo (setup: $499 · $1,499 · $4,999)
- Row adresses — FR: Une adresse · Jusqu'à 5 adresses · Votre réseau, votre marque
  EN: One location · Up to 5 locations · Your network, your brand
- Row inclus (all three, FR: « Inclus dans les trois tarifs » / EN: "Included in all plans"):
  Réception 5 canaux, une boîte par adresse · Réponse aux appels manqués en 15 s · Réception automatisée jour et nuit, qui se présente comme automatisée · Demande d'avis après commande, sans filtrage · Réponses suggérées, vous approuvez · Relances avec heures de paix 21 h–9 h · Fiches clients alimentées par la caisse, importation CSV · Données au Canada, droits Loi 25 intégrés
  EN: 5-channel inbox, one per location · Missed-call reply in 15 s · Automated front desk day and night, disclosed as automated · Review request after every order, no gating · Suggested replies, you approve · Follow-ups with 9 pm–9 am quiet hours · Guest profiles fed by POS, CSV import · Data in Canada, Law 25 rights built in
- CTA per column — FR: Parler à un humain · EN: Talk to a human → `/diagnostic`

Fine print — FR: « Facturation mensuelle en CAD. TPS et TVQ en sus. Frais d'installation ponctuels, par adresse réseau pour Franchise. Textos inclus par palier; surplus facturés au segment. »
EN: "Billed monthly in CAD. GST and QST extra. One-time setup fees; per-network-location for Franchise. SMS included by tier; overage billed per segment."

Pricing FAQ (4):
1. Q FR: « Les frais d'installation, c'est quoi ? » A FR: « Le branchement de vos canaux, l'importation de vos clients et la configuration de vos scénarios, faits avec vous. Ponctuels. »
   EN: "What are setup fees?" / "Connecting your channels, importing your guests and configuring your scenarios, done with you. One-time."
2. Q FR: « Qu'est-ce qu'une « adresse » ? » A FR: « Un établissement avec son numéro et sa boîte. Un resto, une adresse. »
   EN: "What's a 'location'?" / "A premises with its own number and inbox. One resto, one location."
3. Q FR: « Combien de textos sont inclus ? » A FR: « Les textos sont inclus par palier, les surplus facturés au segment. On regarde votre volume réel ensemble avant de choisir. »
   EN: "How many texts are included?" / "SMS is included by tier, overage billed per segment. We look at your real volume together before you pick."
4. Q FR: « Je peux arrêter quand ? » A FR: « La facturation est mensuelle. Les conditions de résiliation sont dans les Conditions. » [PLACEHOLDER — confirm cancellation policy]
   EN: "Can I stop anytime?" / "Billing is monthly. Cancellation terms are in the Terms." [PLACEHOLDER — confirm cancellation policy]
- CTA final — FR: « Pas sûr ? Parlez à un humain. » · EN: "Not sure? Talk to a human." → `/diagnostic`

---

# PAGE 3 — FREE DIAGNOSTIC `/diagnostic` (EN: `/en/diagnostic`)

- SEO title FR: Diagnostic gratuit — RestoBoom · EN: Free diagnostic — RestoBoom
- SEO description FR: Diagnostic gratuit de votre présence en ligne : fiche Google, menu, avis. 30 minutes, vos vrais scénarios, pas de diapositives.
  EN: Free diagnostic of your online presence: Google profile, menu, reviews. 30 minutes, your real scenarios, no slide deck.

- Kicker — FR: Diagnostic gratuit · EN: Free diagnostic
- H1 — FR: « Votre resto en ligne, passé au peigne. » · EN: "Your resto online, gone over properly."
- Body — FR: « Remplissez le formulaire. On regarde votre fiche Google, votre menu en ligne et vos avis. Puis on vous rappelle : trois constats concrets, 30 minutes, pas de diapositives. »
  EN: "Fill in the form. We look at your Google profile, your online menu and your reviews. Then we call you back: three concrete findings, 30 minutes, no slide deck."
- Reassurance line — FR: « Gratuit. Sans engagement. On vous écrit sous 2 jours ouvrables. » [PLACEHOLDER — confirm SLA]
  EN: "Free. No commitment. We write back within 2 business days." [PLACEHOLDER — confirm SLA]

Form (labels FR / placeholder EN mirror):
- Nom complet / Full name — input, required
- Courriel / Email — input type email, required
- Nom du restaurant / Restaurant name — input, required
- Site web ou fiche Google (URL) / Website or Google profile (URL) — input, optional
- Consent checkbox (required) — FR: « J'accepte d'être contacté au sujet de ma demande. Désabonnement en tout temps. » + link « Confidentialité »
  EN: "I agree to be contacted about my request. Unsubscribe anytime." + Privacy link
- Submit — FR: Envoyer ma demande · EN: Send my request
- Honeypot field (hidden) + server-side rate limit; on success insert row into Supabase `diagnostic_leads`, then show inline confirmation.
- Success state — FR: « Merci ! Votre demande est bien reçue. On vous écrit dans les 2 jours ouvrables. » · EN: "Thanks! Your request is in. We'll write within 2 business days."
- Error state — FR: « Quelque chose n'a pas marché. Réessayez ou écrivez à [PLACEHOLDER email]. » · EN: "Something went wrong. Try again or write to [PLACEHOLDER email]."
- Below form — FR: « Vos données restent au Canada. Elles servent à répondre à votre demande, rien d'autre. » + link Confidentialité
  EN: "Your data stays in Canada. It's used to answer your request, nothing else." + Privacy link

---

# PAGE 4 — PRIVACY `/confidentialite` (EN: `/en/privacy`) — DRAFT, needs legal review

SEO title FR: Confidentialité — RestoBoom · EN: Privacy — RestoBoom

FR full text:
1. Qui nous sommes — « RestoBoom est exploitée par [PLACEHOLDER — entité légale], au Québec. »
2. Données que nous recueillons — « Via le formulaire de diagnostic : votre nom, votre courriel, le nom de votre restaurant et l'adresse de votre site ou fiche Google. Via le service : les données clients que vous importez ou connectez (fiches clients, conversations, avis, consentements). Des données techniques minimes (journaux) pour la sécurité et le fonctionnement. »
3. Pourquoi — « Répondre à vos demandes. Fournir, maintenir et améliorer le service. Facturer. Aucune vente de données. Aucune publicité. »
4. Où — « Au Canada. Hébergement canadien; les flux vers des tiers (ex. envoi de textos, traitement d'avis) sont listés dans notre document sous-traitants, disponible sur demande. » [PLACEHOLDER — link/attach subprocessor list]
5. Combien de temps — « Les demandes de diagnostic : [PLACEHOLDER — période, p. ex. 24 mois]. Les données du service : pendant votre abonnement, puis [PLACEHOLDER — période] pour vous permettre de les exporter ou de les supprimer. »
6. Vos droits (Loi 25) — « Accès, rectification, suppression, portabilité : écrivez à [PLACEHOLDER email]. On répond dans les 30 jours. Ces droits sont aussi des fonctions du produit. »
7. Textos et LCAP — « Aucun envoi commercial sans consentement. STOP ou ARRET, et c'est immédiat. Heures de paix : 21 h à 9 h. »
8. Cookies — « Ce site marketing n'utilise aucun traceur publicitaire et ne vend aucune donnée. »
9. Modifications — « On publiera toute modification ici, avec sa date. »
10. Contact — « [PLACEHOLDER — entité légale], [PLACEHOLDER adresse], bonjour@restoboom.ca (PLACEHOLDER). »
Note: [À FAIRE VALIDER PAR UN JURISTE AVANT LANCEMENT.]

EN mirror: full translation included in build; same 10 sections, same placeholders.

---

# PAGE 5 — TERMS `/conditions` (EN: `/en/terms`) — DRAFT, needs legal review

SEO title FR: Conditions — RestoBoom · EN: Terms — RestoBoom

FR full text:
1. Objet — « Les présentes conditions régissent l'utilisation du site restoboom.ca (PLACEHOLDER — domaine) et du service RestoBoom : plateforme de croissance pour restaurants (réception, avis, relances, habitués). »
2. Le service — « RestoBoom répond aux clients par texto, courriel, Messenger, Instagram et clavardage, demande les avis après commande, suggère des réponses et des relances, et tient les fiches clients. Les ébauches d'avis et de relances ne partent qu'après votre approbation. La réception automatisée se présente comme automatisée. »
3. Tarifs et facturation — « Facturation mensuelle en dollars canadiens. TPS et TVQ en sus. Frais d'installation ponctuels selon le tarif choisi. Textos inclus par palier; surplus facturés au segment. »
4. Résiliation — « [PLACEHOLDER — politique de résiliation à confirmer : préavis, remboursement au prorata ou non]. »
5. Consentements — « Vous êtes responsable d'obtenir le consentement requis pour contacter vos clients (LCAP). Le service vérifie et trace le consentement avant chaque envoi et respecte immédiatement STOP et ARRET. »
6. Vos données — « Vos données et celles de vos clients restent les vôtres. Hébergement au Canada. Droits d'accès, de rectification et de suppression intégrés au produit (Loi 25). »
7. Utilisation acceptable — « Pas d'envoi sans consentement, pas de contenus illégaux, pas de contournement des heures de paix ou des désabonnements. »
8. Responsabilité — « Le service est fourni avec diligence, sans garantie de résultats commerciaux (commandes, avis, revenus). Rien ici ne limite ce qui ne peut l'être par la loi. » [À FAIRE VALIDER.]
9. Droit applicable — « Les présentes conditions sont régies par les lois du Québec et du Canada. Tout litige relève des tribunaux du district judiciaire de [PLACEHOLDER — Laval]. »
10. Contact — « [PLACEHOLDER — entité légale], bonjour@restoboom.ca (PLACEHOLDER). Dernière mise à jour : [PLACEHOLDER — date]. »
Note: [À FAIRE VALIDER PAR UN JURISTE AVANT LANCEMENT.]

EN mirror: full translation included in build; same 10 sections, same placeholders.

---

# 404 PAGE
- FR: « Cette page a changé d'adresse. » + CTA « Retour à l'accueil » → `/` · EN: "This page moved." + "Back to home" → `/en`

# SEO / social meta
- FR home title: RestoBoom — Le resto qui répond à tout.
- FR home description: Appels manqués, textos, avis et relances pour restaurants du Québec. Une plateforme, en français d'abord, conforme LCAP et Loi 25, facturée en CAD.
- EN home title: RestoBoom — The restaurant that answers everything.
- EN home description: Missed calls, texts, reviews and follow-ups for Québec restaurants. One platform, French first, CASL and Law 25 compliant, priced in CAD.
- OG image: [PLACEHOLDER — generate 1200×630 og.jpg, wordmark + hero line, before launch]

---

# v2.1 CHANGES (2026-11-01 — redesign)
- Hero H1 is now an A/B test (`?ab_hero=a|b`): **A** (control) « Le resto qui répond à tout. » / "The restaurant that answers everything." · **B** « Appel manqué ? Texto en 15 secondes. » / "Missed call? Texted back in 15 seconds." (claim: 15 s text-back).
- Primary CTA → free diagnostic (lower friction than a demo): « Obtenir mon diagnostic gratuit » / "Get my free diagnostic".
- New S2 visual: illustrative missed-call timeline 12:15:00 → 12:15:15 → 12:15:40, labelled « Scénario illustratif ».
- Closer H2: « Votre prochain appel manqué devient une conversation. » (softened from « une commande » — we can't promise an order).
- New FAQ items: number stays the same (from S4 step 1); guest's language (from module 01).
- Diagnostic form adds optional phone (stored E.164, shown (514) 555-0123), number of locations, UTM + A/B attribution; privacy §2 and §8 updated accordingly (consent-gated cookieless analytics).

# CLAIM REGISTER (every factual claim → source)
| Claim | Source |
|---|---|
| Text back in 15 seconds | restoboom-v2/docs/SPEC.md, Module C |
| 5 channels, one inbox per location | SPEC.md Module C |
| Automated front desk discloses itself | SPEC.md Module G |
| Every guest gets the Google link, no gating | SPEC.md Module E |
| Suggested replies need approval | SPEC.md Module E |
| STOP/ARRET instant unsubscribe | SPEC.md §8 CASL |
| Quiet hours 21:00–09:00 | SPEC.md §8 |
| Data stays in Canada | SPEC.md §8 + docs/adr/002 |
| Law 25 rights as product features | SPEC.md §8 |
| Prices 149/449/1 299 $ CAD + setup | bot-fleet/pricing-memo.md §2 (2026-10-12) |
| TPS/TVQ extra, billed in CAD | SPEC.md §8 |
| CSV import day one, POS-fed profiles | restoboom-site-copy.md Act 3.04 (from SPEC) |
| Built and hosted in Canada | SPEC.md §8 + ADR 002 |
| Your number stays the same | Copy deck S4 step 1 (from SPEC onboarding) |
| Missed-call text in the guest's language | SPEC.md Module C |

# PLACEHOLDERS TO RESOLVE BEFORE LAUNCH
Resolved for the restoboom.com launch (01/12/2026) — defaults the owner should confirm:
- Operator: Konstadinos Aivaliotis, sole proprietorship (entreprise individuelle), Laval (Québec). No street address published.
- Contact: konsta@restoboom.com since Dec 15 2026 (owner's ask: "we need a phone numver email konsta@restoboom.com comtact"); was bonjour@restoboom.com. The mailbox must exist and receive mail. Domain: restoboom.com; restoboom.ca redirects.
- SLA: 2 business days, kept. Cancellation: monthly, no minimum term, effective end of the billing month, no proration, setup fees non-refundable.
- Retention: diagnostic requests 24 months; service data 30 days after the subscription ends.
- Subprocessors: Supabase (Canada Central) and Vercel (USA) named on the privacy page; the full list is "sent on request" and must exist.
- Legal pages show "pending legal review" until a lawyer has read them.

1. Legal entity (privacy + terms) — RestoBoom operator. NOTE: 6337902 Canada Inc. is the Bellepros entity; do NOT publish it for RestoBoom unless the user confirms it is the operator.
2. Contact email — bonjour@restoboom.ca assumed; confirm inbox exists.
3. Domain — restoboom.ca assumed, not verified.
4. Diagnostic response SLA — « 2 jours ouvrables » is an operational choice.
5. Cancellation policy — terms §4 needs the real policy.
6. Supported POS list — claimed only as « données de caisse » generally + CSV; do not name POS brands without verification.
7. Subprocessor list document — referenced on request; must exist.
8. Retention periods — privacy §5.
9. OG image — to generate.
10. Judicial district — Laval assumed in terms §9.
11. No testimonials, no stats, no awards anywhere — add only real, verifiable ones.

# BUILD NOTES (for Step 3)
- Next.js App Router + Tailwind, deploy to Vercel. No middleware; FR at `/`, EN under `/en/` with a shared `dictionary.ts` per locale.
- Diagnostic form → Route Handler `/api/diagnostic` (server-side) → Supabase insert (service-role key from env, never client-side) → honeypot + rate limit per IP.
- Env: NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_CONTACT_EMAIL. Ship `.env.example` with placeholders only.
- Accessibility: WCAG AA — semantic landmarks, one h1/page, visible focus, 4.5:1 contrast, `details/summary` FAQ, labels tied to inputs, `aria-live` on form status.
- Speed: static pages everywhere except the diagnostic route handler; no analytics by default (privacy §8); system-adjacent font stack or one self-hosted variable font; no preloader.

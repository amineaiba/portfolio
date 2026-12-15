// -----------------------------------------------------------------------------
// TRANSLATIONS
// All user-facing text lives here in three languages: English (en), French
// (fr), Arabic (ar). Components read these via the useLanguage() hook.
// To change wording, edit the string in each language below.
//
// Project text (cards and project pages) lives under `projects.items`. The
// language-neutral bits of each project (slug, tags, links, images) are in
// lib/projects.ts and matched to these items BY INDEX: PROJECTS[i] pairs with
// projects.items[i]. Keep both lists in the same order.
// -----------------------------------------------------------------------------

export type Lang = "en" | "fr" | "ar";

// The English object defines the shape; fr and ar must match it.
const en = {
  roleShort: "Software and AI engineer",
  nav: {
    services: "Services",
    work: "Work",
    process: "How I work",
    about: "About",
    faq: "FAQ",
    whatsapp: "WhatsApp",
  },
  hero: {
    title: "I build AI apps and software that do real work for your business.",
    sub: "AI assistants that answer your clients, automations that save you hours, and apps built around how you work. I'm Amine, a software and AI engineer in Algiers.",
    ctaPrimary: "Message me on WhatsApp",
    ctaSecondary: "See the work",
    photoAlt: "Portrait of Amine Aiba",
    facts: ["Algiers, Algeria", "USTHB, 4th year", "Available for freelance"],
  },
  services: {
    label: "Services",
    heading: "What I can build for you.",
    items: [
      {
        title: "AI assistants for your clients",
        text: "An assistant that answers your clients, takes orders or writes quotes, in Derja, French or Arabic. When it is not sure, it asks you first.",
        for: "For shops and services that answer the same questions every day.",
        gets: ["Answers on WhatsApp or your website", "Takes orders and writes quotes", "Asks you before it guesses"],
      },
      {
        title: "AI automations",
        text: "Repeated work done by AI: reading messages, sorting requests, filling sheets. You save hours and stay in control.",
        for: "For teams that copy the same data by hand, again and again.",
        gets: ["Reads and sorts your messages", "Fills your sheets and reports", "Sends you only what needs you"],
      },
      {
        title: "Apps for your business",
        text: "A web or mobile app made for how you work: the screens, the server and the database. AI tools make me faster, so you get it sooner.",
        for: "For a tool your business needs, or an idea you want to launch.",
        gets: ["A web or mobile app", "The server, database and admin panel", "Online, and the code is yours"],
      },
    ],
    forLabel: "Good for",
    getsLabel: "What you get",
    ask: "Ask about this",
    askMessage: "Hi Amine, I would like to talk about: ",
  },
  work: {
    label: "Work",
    heading: "Things I've built.",
    readMore: "Read the project",
    github: "GitHub",
    live: "Live",
    liveNote: "Free server: the first load can take 30 seconds",
    showMore: "Show more",
    techLabel: "Tech",
    more: {
      name: "Realtime chat",
      text: "A full chat app: rooms, typing, online status and message history. Login sessions you can end at once.",
    },
  },
  // Text inside the small pictures on the project cards and pages.
  visuals: {
    chatLabel: "Example chat: a customer orders shoes in Derja and confirms",
    shopAssistant: "Shop assistant",
    orderConfirmed: "✓ Order confirmed",
    bookingTitle: "Tax return review",
    bookingWho: "Booked by Sara · Thursday 10:00",
    confirmed: "Confirmed",
    chatWith: "Chat with your accountant",
    online: "online",
    chatLine: "I've sent the documents you asked for.",
    typing: "Karim is typing",
    codeLabel: "Transfer code, sent by SMS",
    codeTo: "25 000 DA · to Yacine B.",
    sent: "Sent",
    claimed: "Claimed",
    or: "or",
    expired: "Expired",
    refunded: "Refunded",
  },
  projects: {
    // Shared labels on every project page.
    page: {
      back: "All work",
      problem: "The problem",
      built: "What I built",
      result: "Result",
      screenshots: "Screenshots",
      nextHeading: "Want something like this?",
      otherWork: "See other work",
    },
    items: [
      {
        name: "EcomAssistant",
        kind: "AI agent · Team project",
        what: "Confirms cash-on-delivery orders on WhatsApp.",
        card: [
          { label: "", text: "Online shops confirm every order by hand. Orders that come at night wait until morning." },
          { label: "My part:", text: "the AI agent. It reads the customer in Derja, French or Arabic, fills the order, and asks for a clear yes before it writes anything. Angry customers go to a person." },
          { label: "In tests:", text: "55 of 58 chats passed, 0 wrong orders. Still in development." },
        ],
        page: {
          title: "An AI agent that confirms orders on WhatsApp.",
          intro: "Online shops in Algeria sell with cash on delivery. Every order needs a quick \"yes, send it\" from the customer. EcomAssistant asks for that yes on WhatsApp, in the customer's own words.",
          facts: [
            { label: "My role", value: "The AI agent" },
            { label: "Team", value: "Team project" },
            { label: "Status", value: "In development" },
            { label: "Stack", value: "Python, Pydantic AI, Gemini" },
          ],
          problemHeading: "Shops confirm every order by hand.",
          problem: [
            "Someone has to message or call each customer. Orders that come in the evening wait until morning, and some customers forget they ordered.",
            "Customers write the way they talk: Derja in Latin letters (\"ih s7i7\"), Derja in Arabic letters, French, or a mix. They often ask a question first, like the delivery price to Oran.",
          ],
          builtHeading: "The agent that runs each chat.",
          builtIntro: "The team built the shop dashboard and the WhatsApp connection. I built the agent: the part that reads each message and decides what to do.",
          built: [
            { title: "The AI reads, plain code acts", text: "An AI model turns each message into clear fields: yes or no, products, wilaya, a question. Then plain code, not the AI, decides the next step. Only code can create, confirm or cancel an order." },
            { title: "It answers in the customer's language", text: "A second AI call writes the reply in the same language and letters the customer used." },
            { title: "A time limit for every message", text: "8 seconds and at most 3 AI calls. If Gemini is slow, it falls back to a second model. If time runs out, the customer gets \"one moment\", never a wrong action." },
            { title: "Safe when messages repeat", text: "WhatsApp can send the same message twice. One chat runs one message at a time, and each order has one key, so it is never made twice." },
            { title: "A person takes over when needed", text: "If the customer is angry, asks for a person, or the agent fails three times in a row." },
          ],
          resultHeading: "What the tests show.",
          stats: [
            { value: "55 / 58", label: "test chats passed (Gemini)" },
            { value: "0", label: "wrong orders in those runs" },
            { value: "578", label: "automated tests on the agent" },
          ],
          result: [
            "Tests check what the shop records, not only the words: code checks every order the agent made, confirmed or cancelled. A second AI grades how the reply reads.",
            "These are test results with a fake shop and scripted chats in Derja, Arabic and French. The agent is not yet live with real shops.",
          ],
          shots: ["The shop owner sets the agent's language and tone in the dashboard (built by the team)."],
        },
      },
      {
        name: "My Accountant",
        kind: "Web app · Freelance client",
        what: "A place to find an accountant, book them and chat live.",
        card: [
          { label: "", text: "Accountants list their services. Clients book them, and the accountant confirms or declines." },
          { label: "After a booking:", text: "a private live chat with typing, online status and notifications. Login with email, Google or Facebook." },
        ],
        page: {
          title: "A booking marketplace for accountants, with live chat.",
          intro: "A client needed one place where people find an accountant, book a service, and talk to them in private.",
          facts: [
            { label: "Type", value: "Web app" },
            { label: "Client", value: "Freelance client" },
            { label: "Stack", value: "Django, Channels, PostgreSQL" },
          ],
          problemHeading: "Finding and booking an accountant is slow.",
          problem: [
            "People search by phone and word of mouth. Accountants lose time answering the same questions, and bookings get lost in messages.",
          ],
          builtHeading: "Listings, bookings and a private chat.",
          builtIntro: "",
          built: [
            { title: "Two sides, one marketplace", text: "Accountants list the services they offer. Clients post the services they need, with categories and files." },
            { title: "A clear booking flow", text: "A client books, and the booking waits. The accountant confirms or declines it." },
            { title: "Private live chat", text: "After a booking is confirmed, the two can chat live, with typing, online status and read tracking." },
            { title: "Live notifications and easy login", text: "New bookings and messages show at once. Login with email, Google or Facebook." },
          ],
          resultHeading: "Built for a real client.",
          stats: [],
          result: [
            "The app is private to the client, so there are no public screenshots. The code is on GitHub.",
          ],
          shots: [],
        },
      },
      {
        name: "Quotify",
        kind: "AI agent · Solo project",
        what: "Writes price quotes from WhatsApp messages.",
        card: [
          { label: "", text: "Print shops and service businesses write quotes by hand. Clients who wait too long go elsewhere." },
          { label: "What it does:", text: "reads the request in French or Derja, finds the items in your catalog and prices them by quantity. If it is not sure, the quote waits for you to approve." },
          { label: "Checked by", text: "188 automated tests and evals on the real AI model." },
        ],
        page: {
          title: "A WhatsApp assistant that writes price quotes.",
          intro: "A client asks \"how much for 500 flyers?\" and waits. Quotify answers with a real price from your catalog, in seconds. When it is not sure, you decide.",
          facts: [
            { label: "My role", value: "Everything" },
            { label: "Team", value: "Solo project" },
            { label: "Status", value: "Open source" },
            { label: "Stack", value: "FastAPI, LangGraph, Gemini" },
          ],
          problemHeading: "Quotes written by hand come too late.",
          problem: [
            "Small businesses get price questions all day on WhatsApp. The owner answers between other work, and clients who wait too long go elsewhere.",
          ],
          builtHeading: "An agent with a safety net.",
          builtIntro: "",
          built: [
            { title: "Reads mixed French and Derja", text: "It understands several items in one message, like \"50 affiches A3 w 200 autocollants\"." },
            { title: "Prices from your catalog", text: "It finds each item in your catalog and uses your price tiers by quantity." },
            { title: "You approve the unsure ones", text: "Replies with low confidence, or from chats that send too much, wait in a review queue. Nothing is sent until you approve." },
            { title: "A dashboard for the owner", text: "Inbox, review queue, quote history and catalog in one place." },
          ],
          resultHeading: "Tested before it talks to clients.",
          stats: [
            { value: "188", label: "automated tests" },
            { value: "3", label: "evals on the real AI model" },
          ],
          result: [
            "The code is open on GitHub.",
          ],
          shots: [
            "Review queue: quotes Quotify held back for the owner.",
            "Inbox: every client thread with its status.",
            "Catalog: items and price tiers by quantity.",
          ],
        },
      },
      {
        name: "Foton",
        kind: "Backend · Freelance client",
        what: "Money transfers through cash agents.",
        card: [
          { label: "", text: "An agent sends money. The receiver gets a code by SMS and claims the cash once. If nobody claims it, it expires and is refunded." },
          { label: "The hard part:", text: "keeping balances right when two requests come at the same second. No double claims, no lost money." },
        ],
        page: {
          title: "A money-transfer backend for cash agents.",
          intro: "Cash agents send and pay out money for their customers. Their balances must stay right, every time.",
          facts: [
            { label: "Type", value: "Backend" },
            { label: "Client", value: "Freelance client" },
            { label: "Stack", value: "Django REST, PostgreSQL" },
          ],
          problemHeading: "Money must never be counted twice.",
          problem: [
            "Two agents can try to pay the same transfer at the same second. Without care, the money goes out twice, or a balance goes wrong.",
          ],
          builtHeading: "A transfer system that stays correct.",
          builtIntro: "",
          built: [
            { title: "Send", text: "The agent's wallet pays the amount and the fee. The receiver gets a 10-digit code by SMS." },
            { title: "Claim once", text: "The cash is claimed by code, or by phone and last name. Database locks make sure it can only be claimed once." },
            { title: "Expire and refund", text: "If nobody claims it in time, the transfer expires and the money goes back." },
            { title: "Phone login", text: "Agents log in with their phone number and reset their password with an SMS code." },
          ],
          resultHeading: "Built for a real client.",
          stats: [],
          result: [
            "The code is on GitHub. A demo API runs on a free server, so the first request can take 30 seconds.",
          ],
          shots: [],
        },
      },
    ],
  },
  process: {
    label: "How I work",
    heading: "Simple, and no surprises.",
    steps: [
      { title: "We talk", text: "You tell me the problem on WhatsApp or a call. I ask questions until it is clear." },
      { title: "Fixed price", text: "You get one price and a date before we start. It does not change later." },
      { title: "I build", text: "You see progress often and can try it early. I tell you if I see a simpler way." },
      { title: "Launch", text: "I put it online and stay to help. The code is yours." },
    ],
  },
  proof: {
    label: "What clients say",
    quote: "« Amine a remis notre site à jour avec soin : tout est plus clair, et enfin lisible sur téléphone. Nous sommes très contents du résultat. »",
    who: "L'Entente Artistique de Saint-Chamond",
    whoNote: "art school, France",
    work: "Website update: clearer pages, class tables that work on phones.",
  },
  about: {
    label: "About",
    heading: "Hi, I'm Amine.",
    body: [
      "I'm a software and AI engineer, and a 4th-year software engineering student at USTHB in Algiers. I build AI agents and the backends they run on.",
      "I care about things that work every day, not only in a demo. My agents check their work, ask a person when they are not sure, and are tested before they reach your clients. If there is a simpler way to solve your problem, I will tell you.",
    ],
    toolsLabel: "Tools I use",
    toolGroups: ["AI", "Backend", "Front and deploy"],
    langsLabel: "I work in",
    langs: "Arabic, French, English",
  },
  faq: {
    label: "FAQ",
    heading: "Questions people ask.",
    items: [
      { q: "How much does it cost?", a: "It depends on the size of the work. After our first talk, I send you one fixed price. You know the full cost before we start." },
      { q: "How long does it take?", a: "A small automation can take a few days. A full agent or backend takes a few weeks. You get a date together with the price." },
      { q: "What if I want changes?", a: "Small changes during the work are included. For a new feature, I tell you the price first, and you decide." },
      { q: "Who owns the code?", a: "You do. At the end you get all the code and all the accounts." },
      { q: "What happens after launch?", a: "I stay available to fix problems and help you. We agree on support before we start." },
    ],
  },
  contact: {
    label: "Contact",
    heading: "Tell me what you want to build.",
    sub: "WhatsApp is the fastest. I usually answer the same day.",
    available: "Available for new projects",
    whatsappLabel: "WhatsApp",
    emailLabel: "Email",
    soon: "Soon",
    // The first message typed for the visitor when WhatsApp opens.
    whatsappMessage: "Hi Amine, I saw your website. I have a project I'd like to talk about.",
  },
  footer: {
    tag: "Software and AI engineer, Algiers",
    copy: "© 2026 Amine Aiba",
  },
  controls: {
    toggleTheme: "Toggle theme",
    changeLanguage: "Change language",
    skip: "Skip to content",
  },
};

// Type derived from the English dictionary. fr and ar are checked against it,
// so a missing or misnamed key becomes a TypeScript error.
export type Dictionary = typeof en;

// FR_START
const fr: Dictionary = {
  roleShort: "Ingénieur logiciel et IA",
  nav: {
    services: "Services",
    work: "Projets",
    process: "Ma méthode",
    about: "À propos",
    faq: "FAQ",
    whatsapp: "WhatsApp",
  },
  hero: {
    title: "Je crée des applications IA et des logiciels qui font un vrai travail pour votre entreprise.",
    sub: "Des assistants IA qui répondent à vos clients, des automatisations qui vous font gagner des heures, et des applications pensées pour votre façon de travailler. Je suis Amine, ingénieur logiciel et IA à Alger.",
    ctaPrimary: "Écrivez-moi sur WhatsApp",
    ctaSecondary: "Voir les projets",
    photoAlt: "Portrait d'Amine Aiba",
    facts: ["Alger, Algérie", "USTHB, 4e année", "Disponible en freelance"],
  },
  services: {
    label: "Services",
    heading: "Ce que je peux créer pour vous.",
    items: [
      {
        title: "Assistants IA pour vos clients",
        text: "Un assistant qui répond à vos clients, prend les commandes ou rédige les devis, en derja, en français ou en arabe. Quand il n'est pas sûr, il vous demande d'abord.",
        for: "Pour les boutiques et services qui répondent aux mêmes questions chaque jour.",
        gets: ["Répond sur WhatsApp ou votre site", "Prend les commandes et rédige les devis", "Vous demande avant de deviner"],
      },
      {
        title: "Automatisations IA",
        text: "Les tâches répétitives faites par l'IA : lire les messages, trier les demandes, remplir des tableaux. Vous gagnez des heures et gardez le contrôle.",
        for: "Pour les équipes qui recopient les mêmes données à la main.",
        gets: ["Lit et trie vos messages", "Remplit vos tableaux et rapports", "Ne vous envoie que ce qui vous concerne"],
      },
      {
        title: "Applications pour votre activité",
        text: "Une application web ou mobile faite pour votre façon de travailler : les écrans, le serveur et la base de données. Les outils IA me rendent plus rapide, vous l'avez plus tôt.",
        for: "Pour un outil dont votre activité a besoin, ou une idée à lancer.",
        gets: ["Une application web ou mobile", "Le serveur, la base de données et l’espace admin", "En ligne, et le code est à vous"],
      },
    ],
    forLabel: "Pour qui",
    getsLabel: "Ce que vous obtenez",
    ask: "En parler",
    askMessage: "Bonjour Amine, j’aimerais parler de : ",
  },
  work: {
    label: "Projets",
    heading: "Ce que j'ai construit.",
    readMore: "Voir le projet",
    github: "GitHub",
    live: "En ligne",
    liveNote: "Serveur gratuit : le premier chargement peut prendre 30 secondes",
    showMore: "Voir plus",
    techLabel: "Tech",
    more: {
      name: "Chat en temps réel",
      text: "Une application de chat complète : salons, indicateur de saisie, statut en ligne et historique des messages. Des sessions de connexion que l'on peut fermer d'un coup.",
    },
  },
  visuals: {
    chatLabel: "Exemple de chat : un client commande des chaussures en derja et confirme",
    shopAssistant: "Assistant de la boutique",
    orderConfirmed: "✓ Commande confirmée",
    bookingTitle: "Revue de déclaration fiscale",
    bookingWho: "Réservé par Sara · jeudi 10:00",
    confirmed: "Confirmé",
    chatWith: "Discutez avec votre comptable",
    online: "en ligne",
    chatLine: "J'ai envoyé les documents demandés.",
    typing: "Karim écrit",
    codeLabel: "Code de transfert, envoyé par SMS",
    codeTo: "25 000 DA · à Yacine B.",
    sent: "Envoyé",
    claimed: "Retiré",
    or: "ou",
    expired: "Expiré",
    refunded: "Remboursé",
  },
  projects: {
    page: {
      back: "Tous les projets",
      problem: "Le problème",
      built: "Ce que j'ai construit",
      result: "Résultat",
      screenshots: "Captures d'écran",
      nextHeading: "Vous voulez quelque chose de similaire ?",
      otherWork: "Voir d'autres projets",
    },
    items: [
      {
        name: "EcomAssistant",
        kind: "Agent IA · Projet d'équipe",
        what: "Confirme les commandes en paiement à la livraison sur WhatsApp.",
        card: [
          { label: "", text: "Les boutiques en ligne confirment chaque commande à la main. Les commandes de nuit attendent le matin." },
          { label: "Ma partie :", text: "l'agent IA. Il comprend le client en derja, en français ou en arabe, remplit la commande et demande un oui clair avant d'enregistrer quoi que ce soit. Les clients mécontents passent à une personne." },
          { label: "En tests :", text: "55 conversations sur 58 réussies, 0 commande erronée. Toujours en développement." },
        ],
        page: {
          title: "Un agent IA qui confirme les commandes sur WhatsApp.",
          intro: "En Algérie, les boutiques en ligne vendent en paiement à la livraison. Chaque commande demande un rapide « oui, envoyez » du client. EcomAssistant demande ce oui sur WhatsApp, avec les mots du client.",
          facts: [
            { label: "Mon rôle", value: "L'agent IA" },
            { label: "Équipe", value: "Projet d'équipe" },
            { label: "Statut", value: "En développement" },
            { label: "Stack", value: "Python, Pydantic AI, Gemini" },
          ],
          problemHeading: "Les boutiques confirment chaque commande à la main.",
          problem: [
            "Quelqu'un doit écrire ou appeler chaque client. Les commandes du soir attendent le matin, et certains clients oublient qu'ils ont commandé.",
            "Les clients écrivent comme ils parlent : derja en lettres latines (\"ih s7i7\"), derja en lettres arabes, français, ou un mélange. Souvent, ils posent d'abord une question, comme le prix de livraison vers Oran.",
          ],
          builtHeading: "L'agent qui gère chaque conversation.",
          builtIntro: "L'équipe a construit le tableau de bord de la boutique et la connexion WhatsApp. J'ai construit l'agent : la partie qui lit chaque message et décide quoi faire.",
          built: [
            { title: "L'IA lit, du code simple agit", text: "Un modèle d'IA transforme chaque message en champs clairs : oui ou non, produits, wilaya, une question. Ensuite, du code simple, pas l'IA, décide de l'étape suivante. Seul le code peut créer, confirmer ou annuler une commande." },
            { title: "Il répond dans la langue du client", text: "Un second appel à l'IA écrit la réponse dans la même langue et avec les mêmes lettres que le client." },
            { title: "Un temps limite pour chaque message", text: "8 secondes et au plus 3 appels à l'IA. Si Gemini est lent, il passe à un second modèle. Si le temps est écoulé, le client reçoit « un instant », jamais une mauvaise action." },
            { title: "Sûr quand les messages se répètent", text: "WhatsApp peut envoyer deux fois le même message. Chaque conversation traite un message à la fois, et chaque commande a une seule clé, donc elle n'est jamais créée deux fois." },
            { title: "Une personne prend le relais si besoin", text: "Si le client est mécontent, s'il demande une personne, ou si l'agent échoue trois fois de suite." },
          ],
          resultHeading: "Ce que montrent les tests.",
          stats: [
            { value: "55 / 58", label: "conversations de test réussies (Gemini)" },
            { value: "0", label: "commande erronée sur ces essais" },
            { value: "578", label: "tests automatisés sur l'agent" },
          ],
          result: [
            "Les tests vérifient ce que la boutique enregistre, pas seulement les mots : du code vérifie chaque commande créée, confirmée ou annulée par l'agent. Une seconde IA note la qualité de la réponse.",
            "Ce sont des résultats de tests, avec une fausse boutique et des conversations écrites à l'avance en derja, en arabe et en français. L'agent n'est pas encore utilisé par de vraies boutiques.",
          ],
          shots: ["Le gérant règle la langue et le ton de l'agent dans le tableau de bord (fait par l'équipe)."],
        },
      },
      {
        name: "My Accountant",
        kind: "Application web · Client freelance",
        what: "Un endroit pour trouver un comptable, le réserver et discuter en direct.",
        card: [
          { label: "", text: "Les comptables publient leurs services. Les clients les réservent, et le comptable confirme ou refuse." },
          { label: "Après une réservation :", text: "un chat privé en direct, avec indicateur de saisie, statut en ligne et notifications. Connexion par e-mail, Google ou Facebook." },
        ],
        page: {
          title: "Une plateforme de réservation de comptables, avec chat en direct.",
          intro: "Un client voulait un seul endroit où l'on trouve un comptable, réserve un service et lui parle en privé.",
          facts: [
            { label: "Type", value: "Application web" },
            { label: "Client", value: "Client freelance" },
            { label: "Stack", value: "Django, Channels, PostgreSQL" },
          ],
          problemHeading: "Trouver et réserver un comptable prend du temps.",
          problem: [
            "Les gens cherchent par téléphone et par le bouche-à-oreille. Les comptables perdent du temps à répondre aux mêmes questions, et les réservations se perdent dans les messages.",
          ],
          builtHeading: "Annonces, réservations et chat privé.",
          builtIntro: "",
          built: [
            { title: "Deux côtés, une plateforme", text: "Les comptables publient les services qu'ils proposent. Les clients publient les services dont ils ont besoin, avec catégories et fichiers." },
            { title: "Une réservation simple", text: "Le client réserve, et la réservation attend. Le comptable la confirme ou la refuse." },
            { title: "Chat privé en direct", text: "Une fois la réservation confirmée, les deux peuvent discuter en direct, avec indicateur de saisie, statut en ligne et suivi de lecture." },
            { title: "Notifications en direct et connexion facile", text: "Les nouvelles réservations et les nouveaux messages s'affichent tout de suite. Connexion par e-mail, Google ou Facebook." },
          ],
          resultHeading: "Fait pour un vrai client.",
          stats: [],
          result: [
            "L'application est privée, réservée au client, donc il n'y a pas de captures publiques. Le code est sur GitHub.",
          ],
          shots: [],
        },
      },
      {
        name: "Quotify",
        kind: "Agent IA · Projet solo",
        what: "Rédige des devis à partir de messages WhatsApp.",
        card: [
          { label: "", text: "Les imprimeries et les entreprises de services rédigent leurs devis à la main. Les clients qui attendent trop vont ailleurs." },
          { label: "Ce qu'il fait :", text: "il lit la demande en français ou en derja, trouve les articles dans votre catalogue et calcule le prix selon la quantité. S'il n'est pas sûr, le devis attend votre accord." },
          { label: "Vérifié par", text: "188 tests automatisés et évaluations sur le vrai modèle d'IA." },
        ],
        page: {
          title: "Un assistant WhatsApp qui rédige des devis.",
          intro: "Un client demande « combien pour 500 flyers ? » et attend. Quotify répond avec un vrai prix tiré de votre catalogue, en quelques secondes. Quand il n'est pas sûr, c'est vous qui décidez.",
          facts: [
            { label: "Mon rôle", value: "Tout" },
            { label: "Équipe", value: "Projet solo" },
            { label: "Statut", value: "Open source" },
            { label: "Stack", value: "FastAPI, LangGraph, Gemini" },
          ],
          problemHeading: "Les devis faits à la main arrivent trop tard.",
          problem: [
            "Les petites entreprises reçoivent des demandes de prix toute la journée sur WhatsApp. Le gérant répond entre deux tâches, et les clients qui attendent trop vont ailleurs.",
          ],
          builtHeading: "Un agent avec un garde-fou.",
          builtIntro: "",
          built: [
            { title: "Lit le français et la derja mélangés", text: "Il comprend plusieurs articles dans un seul message, comme \"50 affiches A3 w 200 autocollants\"." },
            { title: "Des prix tirés de votre catalogue", text: "Il trouve chaque article dans votre catalogue et applique vos paliers de prix selon la quantité." },
            { title: "Vous validez les cas incertains", text: "Les réponses peu sûres, ou celles de conversations qui envoient trop de messages, attendent dans une file de validation. Rien n'est envoyé sans votre accord." },
            { title: "Un tableau de bord pour le gérant", text: "Boîte de réception, file de validation, historique des devis et catalogue au même endroit." },
          ],
          resultHeading: "Testé avant de parler aux clients.",
          stats: [
            { value: "188", label: "tests automatisés" },
            { value: "3", label: "évaluations sur le vrai modèle d'IA" },
          ],
          result: [
            "Le code est ouvert sur GitHub.",
          ],
          shots: [
            "File de validation : les devis que Quotify a gardés pour le gérant.",
            "Boîte de réception : chaque conversation client avec son statut.",
            "Catalogue : articles et paliers de prix selon la quantité.",
          ],
        },
      },
      {
        name: "Foton",
        kind: "Backend · Client freelance",
        what: "Transferts d'argent en espèces via des agents.",
        card: [
          { label: "", text: "Un agent envoie de l'argent. Le bénéficiaire reçoit un code par SMS et retire l'argent une seule fois. Si personne ne le retire, le transfert expire et il est remboursé." },
          { label: "Le plus difficile :", text: "garder des soldes justes quand deux demandes arrivent à la même seconde. Pas de double retrait, pas d'argent perdu." },
        ],
        page: {
          title: "Un backend de transfert d'argent pour des agents en espèces.",
          intro: "Les agents envoient et versent de l'argent en espèces pour leurs clients. Leurs soldes doivent rester justes, à chaque fois.",
          facts: [
            { label: "Type", value: "Backend" },
            { label: "Client", value: "Client freelance" },
            { label: "Stack", value: "Django REST, PostgreSQL" },
          ],
          problemHeading: "L'argent ne doit jamais être compté deux fois.",
          problem: [
            "Deux agents peuvent essayer de payer le même transfert à la même seconde. Sans précaution, l'argent sort deux fois, ou un solde devient faux.",
          ],
          builtHeading: "Un système de transfert qui reste juste.",
          builtIntro: "",
          built: [
            { title: "Envoi", text: "Le portefeuille de l'agent paie le montant et les frais. Le bénéficiaire reçoit un code à 10 chiffres par SMS." },
            { title: "Un seul retrait", text: "L'argent se retire avec le code, ou avec le téléphone et le nom de famille. Des verrous dans la base de données garantissent un seul retrait." },
            { title: "Expiration et remboursement", text: "Si personne ne retire l'argent à temps, le transfert expire et l'argent revient." },
            { title: "Connexion par téléphone", text: "Les agents se connectent avec leur numéro de téléphone et changent leur mot de passe avec un code SMS." },
          ],
          resultHeading: "Fait pour un vrai client.",
          stats: [],
          result: [
            "Le code est sur GitHub. Une API de démo tourne sur un serveur gratuit, donc la première requête peut prendre 30 secondes.",
          ],
          shots: [],
        },
      },
    ],
  },
  process: {
    label: "Ma méthode",
    heading: "Simple, et sans surprises.",
    steps: [
      { title: "On échange", text: "Vous m'expliquez le problème sur WhatsApp ou par appel. Je pose des questions jusqu'à ce que tout soit clair." },
      { title: "Prix fixe", text: "Vous recevez un prix et une date avant de commencer. Ils ne changent pas ensuite." },
      { title: "Je développe", text: "Vous voyez souvent l'avancement et pouvez tester tôt. Si je vois une solution plus simple, je vous le dis." },
      { title: "Lancement", text: "Je le mets en ligne et je reste là pour vous aider. Le code est à vous." },
    ],
  },
  proof: {
    label: "Ce que disent les clients",
    quote: "« Amine a remis notre site à jour avec soin : tout est plus clair, et enfin lisible sur téléphone. Nous sommes très contents du résultat. »",
    who: "L'Entente Artistique de Saint-Chamond",
    whoNote: "école d'art, France",
    work: "Mise à jour du site : pages plus claires, tableaux des cours lisibles sur téléphone.",
  },
  about: {
    label: "À propos",
    heading: "Bonjour, je suis Amine.",
    body: [
      "Je suis ingénieur logiciel et IA, et étudiant en 4e année de génie logiciel à l'USTHB, à Alger. Je crée des agents IA et les backends sur lesquels ils tournent.",
      "Je tiens à ce que les choses marchent tous les jours, pas seulement en démo. Mes agents vérifient leur travail, demandent à une personne quand ils ne sont pas sûrs, et sont testés avant d'arriver à vos clients. S'il existe une façon plus simple de résoudre votre problème, je vous le dirai.",
    ],
    toolsLabel: "Mes outils",
    toolGroups: ["IA", "Backend", "Front et mise en ligne"],
    langsLabel: "Je travaille en",
    langs: "arabe, français, anglais",
  },
  faq: {
    label: "FAQ",
    heading: "Les questions fréquentes.",
    items: [
      { q: "Combien ça coûte ?", a: "Cela dépend de la taille du travail. Après notre premier échange, je vous envoie un prix fixe. Vous connaissez le coût total avant de commencer." },
      { q: "Combien de temps ça prend ?", a: "Une petite automatisation peut prendre quelques jours. Un agent complet ou un backend prend quelques semaines. Vous recevez une date avec le prix." },
      { q: "Et si je veux des changements ?", a: "Les petits changements pendant le travail sont inclus. Pour une nouvelle fonctionnalité, je vous donne d'abord le prix, et vous décidez." },
      { q: "À qui appartient le code ?", a: "À vous. À la fin, vous recevez tout le code et tous les comptes." },
      { q: "Que se passe-t-il après le lancement ?", a: "Je reste disponible pour corriger les problèmes et vous aider. Nous fixons le support avant de commencer." },
    ],
  },
  contact: {
    label: "Contact",
    heading: "Dites-moi ce que vous voulez créer.",
    sub: "WhatsApp est le plus rapide. Je réponds souvent le jour même.",
    available: "Disponible pour de nouveaux projets",
    whatsappLabel: "WhatsApp",
    emailLabel: "E-mail",
    soon: "Bientôt",
    whatsappMessage: "Bonjour Amine, j'ai vu votre site. J'ai un projet dont j'aimerais vous parler.",
  },
  footer: {
    tag: "Ingénieur logiciel et IA, Alger",
    copy: "© 2026 Amine Aiba",
  },
  controls: {
    toggleTheme: "Changer de thème",
    changeLanguage: "Changer de langue",
    skip: "Aller au contenu",
  },
};
// FR_END

// AR_START
const ar: Dictionary = {
  roleShort: "مهندس برمجيات وذكاء اصطناعي",
  nav: {
    services: "الخدمات",
    work: "الأعمال",
    process: "طريقة عملي",
    about: "عنّي",
    faq: "الأسئلة الشائعة",
    whatsapp: "WhatsApp",
  },
  hero: {
    title: "أبني تطبيقات ذكاء اصطناعي وبرمجيات تقوم بعمل حقيقي لمشروعك.",
    sub: "مساعدون بالذكاء الاصطناعي يردّون على عملائك، وأتمتة توفّر عليك ساعات، وتطبيقات مبنية على طريقة عملك. أنا أمين، مهندس برمجيات وذكاء اصطناعي في الجزائر العاصمة.",
    ctaPrimary: "راسلني على WhatsApp",
    ctaSecondary: "شاهد الأعمال",
    photoAlt: "صورة شخصية: Amine Aiba",
    facts: ["الجزائر العاصمة، الجزائر", "USTHB، السنة الرابعة", "متاح للعمل الحر"],
  },
  services: {
    label: "الخدمات",
    heading: "ما يمكنني بناؤه لك.",
    items: [
      {
        title: "مساعدون ذكيون لعملائك",
        text: "مساعد يردّ على عملائك، ويسجّل الطلبات أو يكتب عروض الأسعار، بالدارجة أو الفرنسية أو العربية. وعندما لا يكون متأكدًا، يسألك أولًا.",
        for: "للمحلات والخدمات التي تجيب عن الأسئلة نفسها كل يوم.",
        gets: ["يرد على WhatsApp أو على موقعك", "يسجل الطلبات ويكتب عروض الأسعار", "يسألك قبل أن يخمّن"],
      },
      {
        title: "أتمتة بالذكاء الاصطناعي",
        text: "أعمال متكررة ينجزها الذكاء الاصطناعي: قراءة الرسائل، وفرز الطلبات، وملء الجداول. توفّر ساعات وتبقى أنت المتحكم.",
        for: "للفرق التي تنسخ البيانات نفسها يدويًا مرة بعد مرة.",
        gets: ["يقرأ رسائلك ويفرزها", "يملأ جداولك وتقاريرك", "يرسل لك فقط ما يحتاجك"],
      },
      {
        title: "تطبيقات لمشروعك",
        text: "تطبيق ويب أو هاتف مصمَّم على طريقة عملك: الواجهات والخادم وقاعدة البيانات. أدوات الذكاء الاصطناعي تجعلني أسرع، فتحصل عليه في وقت أقل.",
        for: "لأداة يحتاجها مشروعك، أو فكرة تريد إطلاقها.",
        gets: ["تطبيق ويب أو هاتف", "الخادم وقاعدة البيانات ولوحة الإدارة", "على الإنترنت، والكود ملكك"],
      },
    ],
    forLabel: "لمن",
    getsLabel: "ما تحصل عليه",
    ask: "اسألني عن هذا",
    askMessage: "مرحبًا أمين، أود الحديث عن: ",
  },
  work: {
    label: "الأعمال",
    heading: "أشياء بنيتها.",
    readMore: "اقرأ عن المشروع",
    github: "GitHub",
    live: "تجربة مباشرة",
    liveNote: "خادم مجاني: قد يستغرق التحميل الأول 30 ثانية",
    showMore: "عرض المزيد",
    techLabel: "التقنيات",
    more: {
      name: "دردشة فورية",
      text: "تطبيق دردشة كامل: غرف، ومؤشر الكتابة، وحالة الاتصال، وسجل الرسائل. جلسات دخول يمكن إنهاؤها فورًا.",
    },
  },
  visuals: {
    chatLabel: "مثال محادثة: زبون يطلب حذاءً بالدارجة ثم يؤكد",
    shopAssistant: "مساعد المتجر",
    orderConfirmed: "✓ تم تأكيد الطلب",
    bookingTitle: "مراجعة التصريح الضريبي",
    bookingWho: "حجزته Sara · الخميس 10:00",
    confirmed: "مؤكَّد",
    chatWith: "تحدّث مع محاسبك",
    online: "متصل",
    chatLine: "أرسلت الوثائق التي طلبتها.",
    typing: "Karim يكتب",
    codeLabel: "رمز التحويل، أُرسل عبر SMS",
    codeTo: "25 000 DA · إلى Yacine B.",
    sent: "أُرسل",
    claimed: "تم السحب",
    or: "أو",
    expired: "انتهت صلاحيته",
    refunded: "تم الاسترجاع",
  },
  projects: {
    page: {
      back: "كل الأعمال",
      problem: "المشكلة",
      built: "ما بنيته",
      result: "النتيجة",
      screenshots: "لقطات الشاشة",
      nextHeading: "تريد شيئًا مثل هذا؟",
      otherWork: "شاهد أعمالًا أخرى",
    },
    items: [
      {
        name: "EcomAssistant",
        kind: "وكيل ذكاء اصطناعي · مشروع جماعي",
        what: "يؤكد طلبات الدفع عند الاستلام على WhatsApp.",
        card: [
          { label: "", text: "المتاجر الإلكترونية تؤكد كل طلب يدويًا. والطلبات التي تصل ليلًا تنتظر حتى الصباح." },
          { label: "دوري:", text: "وكيل الذكاء الاصطناعي. يفهم الزبون بالدارجة أو الفرنسية أو العربية، ويملأ الطلب، ويطلب موافقة واضحة قبل أن يسجّل أي شيء. الزبائن الغاضبون يُحالون إلى شخص." },
          { label: "في الاختبارات:", text: "نجحت 55 محادثة من 58، و0 طلبات خاطئة. ما زال قيد التطوير." },
        ],
        page: {
          title: "وكيل ذكاء اصطناعي يؤكد الطلبات على WhatsApp.",
          intro: "المتاجر الإلكترونية في الجزائر تبيع بالدفع عند الاستلام. كل طلب يحتاج إلى «نعم، أرسله» سريعة من الزبون. يطلب EcomAssistant هذه الموافقة على WhatsApp، بكلمات الزبون نفسه.",
          facts: [
            { label: "دوري", value: "وكيل الذكاء الاصطناعي" },
            { label: "الفريق", value: "مشروع جماعي" },
            { label: "الحالة", value: "قيد التطوير" },
            { label: "التقنيات", value: "Python, Pydantic AI, Gemini" },
          ],
          problemHeading: "المتاجر تؤكد كل طلب يدويًا.",
          problem: [
            "على شخص ما أن يراسل كل زبون أو يتصل به. الطلبات التي تصل مساءً تنتظر حتى الصباح، وبعض الزبائن ينسون أنهم طلبوا.",
            "الزبائن يكتبون كما يتكلمون: الدارجة بحروف لاتينية (\"ih s7i7\")، أو الدارجة بحروف عربية، أو الفرنسية، أو خليط منها. وغالبًا ما يطرحون سؤالًا أولًا، مثل سعر التوصيل إلى وهران.",
          ],
          builtHeading: "الوكيل الذي يدير كل محادثة.",
          builtIntro: "بنى الفريق لوحة تحكم المتجر والربط مع WhatsApp. وبنيت أنا الوكيل: الجزء الذي يقرأ كل رسالة ويقرر ماذا يفعل.",
          built: [
            { title: "الذكاء الاصطناعي يقرأ، والكود العادي ينفّذ", text: "نموذج ذكاء اصطناعي يحوّل كل رسالة إلى حقول واضحة: نعم أو لا، المنتجات، الولاية، سؤال. ثم يقرر كود عادي، لا الذكاء الاصطناعي، الخطوة التالية. الكود وحده يستطيع إنشاء طلب أو تأكيده أو إلغاءه." },
            { title: "يردّ بلغة الزبون", text: "استدعاء ثانٍ للذكاء الاصطناعي يكتب الرد بنفس اللغة والحروف التي استعملها الزبون." },
            { title: "وقت محدد لكل رسالة", text: "8 ثوانٍ و3 استدعاءات للذكاء الاصطناعي على الأكثر. إذا كان Gemini بطيئًا، ينتقل إلى نموذج ثانٍ. وإذا انتهى الوقت، يتلقى الزبون «لحظة من فضلك»، ولا يحدث أبدًا إجراء خاطئ." },
            { title: "آمن عند تكرار الرسائل", text: "قد يرسل WhatsApp الرسالة نفسها مرتين. كل محادثة تعالج رسالة واحدة في كل مرة، ولكل طلب مفتاح واحد، فلا يُنشأ مرتين أبدًا." },
            { title: "شخص يتولى الأمر عند الحاجة", text: "إذا كان الزبون غاضبًا، أو طلب التحدث إلى شخص، أو فشل الوكيل ثلاث مرات متتالية." },
          ],
          resultHeading: "ما تُظهره الاختبارات.",
          stats: [
            { value: "55 / 58", label: "محادثة اختبار ناجحة (Gemini)" },
            { value: "0", label: "طلبات خاطئة في هذه التجارب" },
            { value: "578", label: "اختبارًا آليًا على الوكيل" },
          ],
          result: [
            "الاختبارات تتحقق مما يسجله المتجر، لا من الكلمات فقط: كود يتحقق من كل طلب أنشأه الوكيل أو أكده أو ألغاه. وذكاء اصطناعي ثانٍ يقيّم جودة الرد.",
            "هذه نتائج اختبارات بمتجر وهمي ومحادثات مكتوبة مسبقًا بالدارجة والعربية والفرنسية. الوكيل لا يعمل بعد مع متاجر حقيقية.",
          ],
          shots: ["صاحب المتجر يضبط لغة الوكيل وأسلوبه في لوحة التحكم (من عمل الفريق)."],
        },
      },
      {
        name: "My Accountant",
        kind: "تطبيق ويب · عميل عمل حر",
        what: "مكان لإيجاد محاسب وحجزه والتحدث معه مباشرة.",
        card: [
          { label: "", text: "المحاسبون يعرضون خدماتهم. العملاء يحجزونهم، والمحاسب يقبل الحجز أو يرفضه." },
          { label: "بعد الحجز:", text: "محادثة خاصة مباشرة مع مؤشر الكتابة وحالة الاتصال والإشعارات. الدخول بالبريد الإلكتروني أو Google أو Facebook." },
        ],
        page: {
          title: "منصة لحجز المحاسبين، مع محادثة مباشرة.",
          intro: "احتاج عميل إلى مكان واحد يجد فيه الناس محاسبًا، ويحجزون خدمة، ويتحدثون معه بشكل خاص.",
          facts: [
            { label: "النوع", value: "تطبيق ويب" },
            { label: "العميل", value: "عميل عمل حر" },
            { label: "التقنيات", value: "Django, Channels, PostgreSQL" },
          ],
          problemHeading: "إيجاد محاسب وحجزه أمر بطيء.",
          problem: [
            "الناس يبحثون عبر الهاتف ومن خلال المعارف. والمحاسبون يضيّعون وقتهم في الرد على نفس الأسئلة، والحجوزات تضيع بين الرسائل.",
          ],
          builtHeading: "عروض وحجوزات ومحادثة خاصة.",
          builtIntro: "",
          built: [
            { title: "طرفان، منصة واحدة", text: "المحاسبون يعرضون الخدمات التي يقدمونها. والعملاء ينشرون الخدمات التي يحتاجونها، مع التصنيفات والملفات." },
            { title: "خطوات حجز واضحة", text: "العميل يحجز، والحجز ينتظر. ثم يقبله المحاسب أو يرفضه." },
            { title: "محادثة خاصة مباشرة", text: "بعد تأكيد الحجز، يمكن للطرفين التحدث مباشرة، مع مؤشر الكتابة وحالة الاتصال وتتبع القراءة." },
            { title: "إشعارات فورية ودخول سهل", text: "الحجوزات والرسائل الجديدة تظهر فورًا. الدخول بالبريد الإلكتروني أو Google أو Facebook." },
          ],
          resultHeading: "مبني لعميل حقيقي.",
          stats: [],
          result: [
            "التطبيق خاص بالعميل، لذلك لا توجد لقطات شاشة عامة. الكود موجود على GitHub.",
          ],
          shots: [],
        },
      },
      {
        name: "Quotify",
        kind: "وكيل ذكاء اصطناعي · مشروع فردي",
        what: "يكتب عروض الأسعار من رسائل WhatsApp.",
        card: [
          { label: "", text: "المطابع وشركات الخدمات تكتب عروض الأسعار يدويًا. والعملاء الذين ينتظرون طويلًا يذهبون إلى غيرهم." },
          { label: "ماذا يفعل:", text: "يقرأ الطلب بالفرنسية أو الدارجة، ويجد المنتجات في الكتالوج الخاص بك ويسعّرها حسب الكمية. وإذا لم يكن متأكدًا، ينتظر العرض موافقتك." },
          { label: "تم التحقق منه عبر", text: "188 اختبارًا آليًا وتقييمًا على نموذج الذكاء الاصطناعي الحقيقي." },
        ],
        page: {
          title: "مساعد على WhatsApp يكتب عروض الأسعار.",
          intro: "عميل يسأل «كم سعر 500 منشور؟» وينتظر. يردّ Quotify بسعر حقيقي من الكتالوج الخاص بك، في ثوانٍ. وعندما لا يكون متأكدًا، أنت من يقرر.",
          facts: [
            { label: "دوري", value: "كل شيء" },
            { label: "الفريق", value: "مشروع فردي" },
            { label: "الحالة", value: "مفتوح المصدر" },
            { label: "التقنيات", value: "FastAPI, LangGraph, Gemini" },
          ],
          problemHeading: "عروض الأسعار اليدوية تصل متأخرة.",
          problem: [
            "الشركات الصغيرة تتلقى أسئلة عن الأسعار طوال اليوم على WhatsApp. صاحبها يردّ بين أعماله الأخرى، والعملاء الذين ينتظرون طويلًا يذهبون إلى غيرهم.",
          ],
          builtHeading: "وكيل مع حماية من الأخطاء.",
          builtIntro: "",
          built: [
            { title: "يقرأ الفرنسية والدارجة معًا", text: "يفهم عدة منتجات في رسالة واحدة، مثل \"50 affiches A3 w 200 autocollants\"." },
            { title: "أسعار من الكتالوج الخاص بك", text: "يجد كل منتج في الكتالوج ويطبّق شرائح أسعارك حسب الكمية." },
            { title: "أنت توافق على الحالات غير المؤكدة", text: "الردود ذات الثقة المنخفضة، أو القادمة من محادثات ترسل الكثير، تنتظر في قائمة مراجعة. لا يُرسل شيء حتى توافق." },
            { title: "لوحة تحكم لصاحب العمل", text: "صندوق الرسائل، وقائمة المراجعة، وسجل العروض، والكتالوج في مكان واحد." },
          ],
          resultHeading: "مُختبَر قبل أن يتحدث مع العملاء.",
          stats: [
            { value: "188", label: "اختبارًا آليًا" },
            { value: "3", label: "تقييمات على نموذج الذكاء الاصطناعي الحقيقي" },
          ],
          result: [
            "الكود مفتوح على GitHub.",
          ],
          shots: [
            "قائمة المراجعة: عروض أوقفها Quotify لصاحب العمل.",
            "صندوق الرسائل: كل محادثة مع عميل وحالتها.",
            "الكتالوج: المنتجات وشرائح الأسعار حسب الكمية.",
          ],
        },
      },
      {
        name: "Foton",
        kind: "نظام خلفي · عميل عمل حر",
        what: "تحويلات مالية نقدية عبر وكلاء.",
        card: [
          { label: "", text: "وكيل يرسل المال. يتلقى المستلم رمزًا عبر SMS ويسحب المبلغ مرة واحدة. وإذا لم يسحبه أحد، تنتهي صلاحيته ويُسترجع المبلغ." },
          { label: "الجزء الصعب:", text: "إبقاء الأرصدة صحيحة عندما يصل طلبان في الثانية نفسها. لا سحب مزدوج، ولا أموال ضائعة." },
        ],
        page: {
          title: "نظام خلفي للتحويلات المالية النقدية عبر وكلاء.",
          intro: "الوكلاء يرسلون الأموال ويدفعونها نقدًا لزبائنهم. ويجب أن تبقى أرصدتهم صحيحة في كل مرة.",
          facts: [
            { label: "النوع", value: "نظام خلفي" },
            { label: "العميل", value: "عميل عمل حر" },
            { label: "التقنيات", value: "Django REST, PostgreSQL" },
          ],
          problemHeading: "يجب ألا يُحسب المال مرتين أبدًا.",
          problem: [
            "قد يحاول وكيلان دفع نفس التحويل في الثانية نفسها. ودون حذر، يخرج المال مرتين، أو يصبح الرصيد خاطئًا.",
          ],
          builtHeading: "نظام تحويل يبقى صحيحًا.",
          builtIntro: "",
          built: [
            { title: "الإرسال", text: "محفظة الوكيل تدفع المبلغ والرسوم. ويتلقى المستلم رمزًا من 10 أرقام عبر SMS." },
            { title: "سحب مرة واحدة", text: "يُسحب المبلغ بالرمز، أو برقم الهاتف واللقب. وأقفال قاعدة البيانات تضمن أنه لا يُسحب إلا مرة واحدة." },
            { title: "انتهاء الصلاحية والاسترجاع", text: "إذا لم يسحبه أحد في الوقت المحدد، تنتهي صلاحية التحويل ويعود المال." },
            { title: "الدخول برقم الهاتف", text: "يدخل الوكلاء برقم هاتفهم، ويعيدون تعيين كلمة المرور برمز يصلهم عبر SMS." },
          ],
          resultHeading: "مبني لعميل حقيقي.",
          stats: [],
          result: [
            "الكود موجود على GitHub. واجهة API تجريبية تعمل على خادم مجاني، لذلك قد يستغرق الطلب الأول 30 ثانية.",
          ],
          shots: [],
        },
      },
    ],
  },
  process: {
    label: "طريقة عملي",
    heading: "بسيطة، ودون مفاجآت.",
    steps: [
      { title: "نتحدث", text: "تشرح لي المشكلة على WhatsApp أو في مكالمة. وأطرح الأسئلة حتى تتضح الصورة." },
      { title: "سعر ثابت", text: "تحصل على سعر واحد وموعد قبل أن نبدأ. ولا يتغير لاحقًا." },
      { title: "أبني", text: "ترى التقدم باستمرار ويمكنك التجربة مبكرًا. وأخبرك إذا رأيت طريقة أبسط." },
      { title: "الإطلاق", text: "أضعه على الإنترنت وأبقى للمساعدة. والكود ملكك." },
    ],
  },
  proof: {
    label: "ماذا يقول العملاء",
    quote: "« Amine a remis notre site à jour avec soin : tout est plus clair, et enfin lisible sur téléphone. Nous sommes très contents du résultat. »",
    who: "L'Entente Artistique de Saint-Chamond",
    whoNote: "مدرسة فنون، فرنسا",
    work: "تحديث الموقع: صفحات أوضح، وجداول دروس تعمل على الهاتف.",
  },
  about: {
    label: "عنّي",
    heading: "مرحبًا، أنا أمين.",
    body: [
      "أنا مهندس برمجيات وذكاء اصطناعي، وطالب في السنة الرابعة هندسة برمجيات في USTHB بالجزائر العاصمة. أبني وكلاء الذكاء الاصطناعي والأنظمة الخلفية التي تعمل عليها.",
      "يهمني أن تعمل الأشياء كل يوم، لا في العرض التجريبي فقط. وكلائي يراجعون عملهم، ويسألون شخصًا عندما لا يكونون متأكدين، ويُختبرون قبل أن يصلوا إلى عملائك. وإذا كانت هناك طريقة أبسط لحل مشكلتك، سأخبرك بها.",
    ],
    toolsLabel: "الأدوات التي أستعملها",
    toolGroups: ["الذكاء الاصطناعي", "الأنظمة الخلفية", "الواجهة والنشر"],
    langsLabel: "أعمل بـ",
    langs: "العربية، الفرنسية، الإنجليزية",
  },
  faq: {
    label: "الأسئلة الشائعة",
    heading: "أسئلة يطرحها الناس.",
    items: [
      { q: "كم التكلفة؟", a: "يعتمد ذلك على حجم العمل. بعد حديثنا الأول، أرسل لك سعرًا ثابتًا واحدًا. وتعرف التكلفة الكاملة قبل أن نبدأ." },
      { q: "كم يستغرق العمل؟", a: "أتمتة صغيرة قد تستغرق بضعة أيام. ووكيل كامل أو نظام خلفي يستغرق بضعة أسابيع. وتحصل على موعد مع السعر." },
      { q: "ماذا لو أردت تغييرات؟", a: "التغييرات الصغيرة أثناء العمل مشمولة. أما الميزة الجديدة، فأخبرك بسعرها أولًا، وأنت تقرر." },
      { q: "لمن يعود الكود؟", a: "لك. في النهاية تحصل على كل الكود وكل الحسابات." },
      { q: "ماذا يحدث بعد الإطلاق؟", a: "أبقى متاحًا لإصلاح المشاكل ومساعدتك. ونتفق على الدعم قبل أن نبدأ." },
    ],
  },
  contact: {
    label: "تواصل",
    heading: "أخبرني بما تريد بناءه.",
    sub: "WhatsApp هو الأسرع. عادةً أردّ في اليوم نفسه.",
    available: "متاح لمشاريع جديدة",
    whatsappLabel: "WhatsApp",
    emailLabel: "البريد الإلكتروني",
    soon: "قريبًا",
    whatsappMessage: "مرحبًا أمين، رأيت موقعك. لديّ مشروع أودّ التحدث معك عنه.",
  },
  footer: {
    tag: "مهندس برمجيات وذكاء اصطناعي، الجزائر العاصمة",
    copy: "© 2026 Amine Aiba",
  },
  controls: {
    toggleTheme: "تبديل المظهر",
    changeLanguage: "تغيير اللغة",
    skip: "انتقل إلى المحتوى",
  },
};
// AR_END

export const dictionaries: Record<Lang, Dictionary> = { en, fr, ar };

// Languages shown in the switcher, with their native names.
export const languageOptions: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
];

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

import type { Lang } from "./languages";

// The English object defines the shape; fr and ar must match it.
const en = {
  nav: {
    services: "Services",
    work: "Work",
    process: "How I work",
    about: "About",
    faq: "FAQ",
    whatsapp: "WhatsApp",
  },
  hero: {
    title: "I build software and AI apps that do real work for your business.",
    sub: "Apps built around how you work, AI assistants that answer your clients, and automations that save you hours. I'm Amine, a software and AI engineer.",
    ctaPrimary: "Message me on WhatsApp",
    ctaSecondary: "See the work",
    photoAlt: "Portrait of Amine Aiba",
    facts: ["Algiers, Algeria", "Available for freelance"],
  },
  services: {
    label: "Services",
    heading: "What I can build for you.",
    items: [
      {
        title: "An AI assistant for your clients",
        text: "It answers your clients, takes orders or writes quotes, in Derja, French or Arabic. If it isn't sure, it asks you first.",
        for: "For shops and services that answer the same questions every day.",
        gets: ["Answers on WhatsApp or your website", "Takes orders and writes quotes", "Asks you before it guesses"],
      },
      {
        title: "AI automations",
        text: "The AI reads your messages, sorts requests and fills in your sheets. You save hours and stay in control.",
        for: "For teams that copy the same data by hand, again and again.",
        gets: ["Reads and sorts your messages", "Fills in your sheets and reports", "Sends you only what needs you"],
      },
      {
        title: "An app for your business",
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
    },
    items: [
      {
        name: "EcomAssistant",
        kind: "AI agent · Team project",
        what: "Confirms cash-on-delivery orders on WhatsApp.",
        card: [
          { label: "", text: "Online shops confirm every order by hand, and orders that come in at night wait until morning." },
          { label: "My part:", text: "the AI agent. It understands Derja, French and Arabic, fills in the order, and saves nothing until the customer gives a clear yes. Angry customers go to a person." },
          { label: "In tests:", text: "55 of 58 chats passed, with 0 wrong orders. Still in development." },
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
            { title: "The AI reads, the code decides", text: "An AI model pulls the facts out of each message: yes or no, products, wilaya, a question. Plain code decides what happens next, and only that code can create, confirm or cancel an order." },
            { title: "It answers in the customer's language", text: "A second AI call writes the reply in the same language and letters the customer used." },
            { title: "A time limit for every message", text: "The agent has 8 seconds and at most 3 AI calls. If Gemini is slow, a second model takes over. If time runs out, the customer gets \"one moment\" and no wrong action is taken." },
            { title: "Safe when messages repeat", text: "WhatsApp can send the same message twice. The agent handles each chat one message at a time, and every order has its own key, so it can't be created twice." },
            { title: "A person takes over when needed", text: "When the customer is angry or asks for a person, or when the agent fails three times in a row." },
          ],
          resultHeading: "What the tests show.",
          stats: [
            { value: "55 / 58", label: "test chats passed (Gemini)" },
            { value: "0", label: "wrong orders in those runs" },
            { value: "578", label: "automated tests on the agent" },
          ],
          result: [
            "The tests read the words, but mostly they check what the shop records: code verifies every order the agent made, confirmed or cancelled. A second AI grades how the reply reads.",
            "These are test results, from a fake shop and scripted chats in Derja, Arabic and French. No real shop uses the agent yet.",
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
            "People search by phone or ask around. Accountants answer the same questions over and over, and bookings get lost in messages.",
          ],
          builtHeading: "Listings, bookings and a private chat.",
          builtIntro: "",
          built: [
            { title: "Two sides, one marketplace", text: "Accountants list the services they offer. Clients post the services they need, with categories and files." },
            { title: "A clear booking flow", text: "The client books, then the accountant confirms or declines. Until then, the booking stays pending." },
            { title: "Private live chat", text: "Once a booking is confirmed, the two can chat live and see who is online, who is typing and what has been read." },
            { title: "Live notifications and easy login", text: "New bookings and messages show up right away. Login with email, Google or Facebook." },
          ],
          resultHeading: "Built for a real client.",
          stats: [],
          result: [
            "The app is private to the client, so I can't show screenshots. The code is on GitHub.",
          ],
          shots: [],
        },
      },
      {
        name: "Quotify",
        kind: "AI agent · Solo project",
        what: "Writes price quotes from WhatsApp messages.",
        card: [
          { label: "", text: "Print shops and service businesses write quotes by hand, and a client who waits too long goes elsewhere." },
          { label: "What it does:", text: "reads the request in French or Derja, finds the items in your catalog and prices them by quantity. If in doubt, the quote waits for your approval." },
          { label: "Checked by", text: "188 automated tests, plus evals on the real AI model." },
        ],
        page: {
          title: "A WhatsApp assistant that writes price quotes.",
          intro: "A client asks \"how much for 500 flyers?\" and waits. Quotify answers in seconds, with a real price from your catalog. If it hesitates, you decide.",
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
            { title: "You approve the unsure ones", text: "When Quotify isn't sure, or a chat sends too many messages, the reply waits in a review queue. It only goes out when you approve it." },
            { title: "A dashboard for the owner", text: "Inbox, review queue, quote history and catalog in one place." },
          ],
          resultHeading: "Tested before it talks to clients.",
          stats: [
            { value: "188", label: "automated tests" },
            { value: "3", label: "evals on the real AI model" },
          ],
          result: [
            "The code is public on GitHub.",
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
          { label: "", text: "An agent sends money. The receiver gets a code by SMS and claims the cash, once. If nobody claims it, it expires and is refunded." },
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
            "Agents send and pay out cash, and their balances stay right, even when two requests come at the same second. The code is on GitHub.",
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
      { title: "Fixed price", text: "You get one price and a date before we start. The price doesn't change later." },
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
    heading: "Why work with me.",
    lead: "I build software for businesses: apps your team uses every day, and AI where it saves you time.",
    points: [
      { title: "It works every day", text: "Not only on demo day. I test everything before it reaches your clients." },
      { title: "Straight answers", text: "If there's a simpler way to solve your problem, I'll tell you." },
      { title: "Software engineering", text: "4th-year student at USTHB, Algiers." },
    ],
    toolsLabel: "Tools I use",
    toolGroups: ["AI", "Backend", "Front and deploy"],
    langsLabel: "I work in",
    langs: "Derja, Arabic, French, English",
  },
  faq: {
    label: "FAQ",
    heading: "What people ask me.",
    items: [
      { q: "How much does it cost?", a: "It depends on the size of the project. After our first talk I send you one fixed price, so you know the full cost before we start." },
      { q: "Are there monthly costs after launch?", a: "Sometimes. Hosting and AI services can cost a small monthly fee. I tell you the amount before we start, and the accounts are in your name." },
      { q: "How long does it take?", a: "It depends on the project. Most take a few weeks. You get a date together with the price." },
      { q: "What if I want changes?", a: "Small changes during the work are included. For a new feature, I tell you the price first, and you decide." },
      { q: "Who owns the code?", a: "You do. At the end you get all the code and all the accounts." },
      { q: "Is my data safe?", a: "Your data stays in your own accounts and database. I don't share it or use it for anything else." },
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
  // Search engines and link previews (tab title, description, 404 page).
  seo: {
    title: "Amine Aiba · Software and AI engineer",
    description:
      "I build software, AI apps and automations that do real work for a business. Software and AI engineer in Algiers.",
  },
  notFound: {
    title: "Page not found",
    text: "This page does not exist or has moved.",
    home: "Back to the home page",
  },
};

// Type derived from the English dictionary. fr and ar are checked against it,
// so a missing or misnamed key becomes a TypeScript error.
export type Dictionary = typeof en;

// FR_START
const fr: Dictionary = {
  nav: {
    services: "Services",
    work: "Projets",
    process: "Ma méthode",
    about: "À propos",
    faq: "FAQ",
    whatsapp: "WhatsApp",
  },
  hero: {
    title: "Je crée des logiciels et des applications IA qui travaillent vraiment pour votre entreprise.",
    sub: "Une application adaptée à votre façon de travailler, un assistant IA qui répond à vos clients, des heures gagnées sur les tâches répétitives. Je m'appelle Amine, je suis ingénieur logiciel et IA.",
    ctaPrimary: "Écrivez-moi sur WhatsApp",
    ctaSecondary: "Voir les projets",
    photoAlt: "Portrait d'Amine Aiba",
    facts: ["Alger, Algérie", "Disponible en freelance"],
  },
  services: {
    label: "Services",
    heading: "Ce que je peux faire pour vous.",
    items: [
      {
        title: "Un assistant IA pour vos clients",
        text: "Il répond à vos clients, prend les commandes ou prépare les devis, en derja, en français ou en arabe. S'il a un doute, il vous pose la question.",
        for: "Pour les commerces et les services qui répondent aux mêmes questions tous les jours.",
        gets: ["Répond sur WhatsApp ou sur votre site", "Prend les commandes et prépare les devis", "Vous consulte en cas de doute"],
      },
      {
        title: "Automatisations IA",
        text: "L'IA lit vos messages, trie les demandes et remplit les tableaux à votre place. Vous gagnez des heures et vous gardez la main.",
        for: "Pour les équipes qui recopient les mêmes données à la main.",
        gets: ["Lit et trie vos messages", "Remplit vos tableaux et rapports", "Ne vous transmet que ce qui demande votre avis"],
      },
      {
        title: "Une application pour votre activité",
        text: "Une application web ou mobile faite pour votre façon de travailler, avec les écrans, le serveur et la base de données. Je travaille avec des outils IA, donc vous l'avez plus tôt.",
        for: "Pour un outil qui manque à votre activité, ou une idée à lancer.",
        gets: ["Une application web ou mobile", "Le serveur, la base de données et l'espace admin", "En ligne, et le code est à vous"],
      },
    ],
    forLabel: "Pour qui",
    getsLabel: "Concrètement",
    ask: "En parler",
    askMessage: "Bonjour Amine, j'aimerais parler de : ",
  },
  work: {
    label: "Projets",
    heading: "Ce que j'ai réalisé.",
    readMore: "Voir le projet",
    github: "GitHub",
    showMore: "Voir plus",
    techLabel: "Tech",
    more: {
      name: "Chat en temps réel",
      text: "Une application de chat complète : salons, indicateur de saisie, statut en ligne et historique des messages. On peut aussi fermer ses sessions de connexion immédiatement.",
    },
  },
  visuals: {
    chatLabel: "Exemple de chat : un client commande des chaussures en derja et confirme",
    shopAssistant: "Assistant de la boutique",
    orderConfirmed: "✓ Commande confirmée",
    bookingTitle: "Vérification de déclaration fiscale",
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
      built: "Ce que j'ai fait",
      result: "Résultat",
      screenshots: "Captures d'écran",
      nextHeading: "Un projet du même genre ?",
    },
    items: [
      {
        name: "EcomAssistant",
        kind: "Agent IA · Projet d'équipe",
        what: "Confirme sur WhatsApp les commandes payées à la livraison.",
        card: [
          { label: "", text: "Les boutiques en ligne confirment leurs commandes une par une, à la main. Celles de la nuit attendent le matin." },
          { label: "Ma partie :", text: "l'agent IA. Il comprend le client en derja, en français ou en arabe, remplit la commande et n'enregistre rien sans un oui clair. Si le client est mécontent, une personne prend le relais." },
          { label: "En tests :", text: "55 conversations réussies sur 58, aucune commande erronée. Le projet est encore en développement." },
        ],
        page: {
          title: "Un agent IA qui confirme les commandes sur WhatsApp.",
          intro: "En Algérie, les boutiques en ligne vendent en paiement à la livraison. Chaque commande demande donc un « oui, envoyez » du client. EcomAssistant le demande sur WhatsApp, avec les mots du client.",
          facts: [
            { label: "Mon rôle", value: "L'agent IA" },
            { label: "Équipe", value: "Projet d'équipe" },
            { label: "Statut", value: "En développement" },
            { label: "Stack", value: "Python, Pydantic AI, Gemini" },
          ],
          problemHeading: "Chaque commande se confirme à la main.",
          problem: [
            "Quelqu'un doit écrire à chaque client ou l'appeler. Les commandes du soir attendent le lendemain matin, et certains clients oublient même qu'ils ont commandé.",
            "Et les clients écrivent comme ils parlent : en derja avec des lettres latines (« ih s7i7 »), en derja avec des lettres arabes, en français, ou tout mélangé. Souvent, ils commencent par une question, par exemple le prix de la livraison à Oran.",
          ],
          builtHeading: "L'agent qui mène chaque conversation.",
          builtIntro: "L'équipe a fait le tableau de bord de la boutique et la connexion à WhatsApp. Moi, j'ai fait l'agent, c'est-à-dire la partie qui lit chaque message et décide de la suite.",
          built: [
            { title: "L'IA lit, le code décide", text: "Un modèle d'IA tire l'essentiel de chaque message : oui ou non, les produits, la wilaya, une question. La suite est décidée par du code classique, et lui seul peut créer, confirmer ou annuler une commande." },
            { title: "Il répond dans la langue du client", text: "Un deuxième appel à l'IA rédige la réponse dans la langue du client, et avec le même alphabet que lui." },
            { title: "Un temps limité par message", text: "L'agent a 8 secondes et 3 appels à l'IA au maximum. Si Gemini est lent, un second modèle prend la suite. Si le temps est écoulé, le client reçoit « un instant », et aucune action n'est lancée par erreur." },
            { title: "Les messages en double sont sans danger", text: "WhatsApp peut envoyer deux fois le même message. L'agent traite donc les messages d'une conversation un par un, et chaque commande a sa propre clé. Elle ne peut pas être créée deux fois." },
            { title: "Une personne prend le relais si besoin", text: "Quand le client est mécontent, quand il demande à parler à quelqu'un, ou quand l'agent échoue trois fois de suite." },
          ],
          resultHeading: "Ce que disent les tests.",
          stats: [
            { value: "55 / 58", label: "conversations de test réussies (Gemini)" },
            { value: "0", label: "commande erronée sur ces essais" },
            { value: "578", label: "tests automatisés sur l'agent" },
          ],
          result: [
            "Les tests vérifient les réponses, mais surtout ce que la boutique enregistre : du code vérifie chaque commande créée, confirmée ou annulée par l'agent. Une seconde IA note la qualité des réponses.",
            "Ce sont des résultats de tests, avec une fausse boutique et des conversations écrites à l'avance en derja, en arabe et en français. Aucune vraie boutique n'utilise encore l'agent.",
          ],
          shots: ["Le gérant choisit la langue et le ton de l'agent dans le tableau de bord (réalisé par l'équipe)."],
        },
      },
      {
        name: "My Accountant",
        kind: "Application web · Mission freelance",
        what: "Trouver un comptable, le réserver et discuter avec lui en direct.",
        card: [
          { label: "", text: "Les comptables publient leurs services et les clients réservent. Le comptable confirme ou refuse." },
          { label: "Après une réservation :", text: "un chat privé en direct, avec indicateur de saisie, statut en ligne et notifications. Connexion par e-mail, Google ou Facebook." },
        ],
        page: {
          title: "Une plateforme pour réserver un comptable et lui parler en direct.",
          intro: "Mon client voulait un seul endroit pour trouver un comptable, réserver un service et lui parler en privé.",
          facts: [
            { label: "Type", value: "Application web" },
            { label: "Client", value: "Mission freelance" },
            { label: "Stack", value: "Django, Channels, PostgreSQL" },
          ],
          problemHeading: "Trouver et réserver un comptable prend du temps.",
          problem: [
            "On cherche un comptable par téléphone ou par le bouche-à-oreille. De leur côté, les comptables répondent sans cesse aux mêmes questions, et des réservations se perdent au milieu des messages.",
          ],
          builtHeading: "Annonces, réservations et chat privé.",
          builtIntro: "",
          built: [
            { title: "Les comptables proposent, les clients demandent", text: "Les comptables publient les services qu'ils proposent. Les clients publient ceux dont ils ont besoin, avec des catégories et des fichiers." },
            { title: "Une réservation simple", text: "Le client réserve, puis le comptable confirme ou refuse. D'ici là, la réservation reste en attente." },
            { title: "Chat privé en direct", text: "Une fois la réservation confirmée, les deux discutent en direct. Chacun voit si l'autre est en ligne, s'il écrit et s'il a lu le message." },
            { title: "Notifications en direct et connexion facile", text: "Une nouvelle réservation ou un nouveau message s'affiche tout de suite. On se connecte par e-mail, Google ou Facebook." },
          ],
          resultHeading: "Un projet pour un vrai client.",
          stats: [],
          result: [
            "L'application est réservée au client, je ne peux donc pas montrer de captures. Le code, lui, est sur GitHub.",
          ],
          shots: [],
        },
      },
      {
        name: "Quotify",
        kind: "Agent IA · Projet solo",
        what: "Rédige des devis à partir de messages WhatsApp.",
        card: [
          { label: "", text: "Les imprimeries et les entreprises de services font leurs devis à la main. Un client qui attend trop va voir ailleurs." },
          { label: "Ce qu'il fait :", text: "il lit la demande en français ou en derja, retrouve les articles dans votre catalogue et calcule le prix selon la quantité. En cas de doute, le devis attend votre accord." },
          { label: "Vérifié par", text: "188 tests automatisés, et des évaluations sur le vrai modèle d'IA." },
        ],
        page: {
          title: "Un assistant WhatsApp qui rédige des devis.",
          intro: "Un client demande « combien pour 500 flyers ? » et attend. Quotify lui répond en quelques secondes, avec un vrai prix tiré de votre catalogue. S'il hésite, c'est vous qui décidez.",
          facts: [
            { label: "Mon rôle", value: "Tout" },
            { label: "Équipe", value: "Projet solo" },
            { label: "Statut", value: "Open source" },
            { label: "Stack", value: "FastAPI, LangGraph, Gemini" },
          ],
          problemHeading: "Les devis faits à la main arrivent trop tard.",
          problem: [
            "Les petites entreprises reçoivent des demandes de prix toute la journée sur WhatsApp. Le gérant répond entre deux tâches, et les clients qui attendent trop vont voir ailleurs.",
          ],
          builtHeading: "Un agent avec un garde-fou.",
          builtIntro: "",
          built: [
            { title: "Lit le français et la derja mélangés", text: "Il comprend plusieurs articles dans un seul message, comme « 50 affiches A3 w 200 autocollants »." },
            { title: "Des prix tirés de votre catalogue", text: "Il retrouve chaque article dans votre catalogue et applique vos tarifs par quantité." },
            { title: "Vous validez en cas de doute", text: "Quand Quotify n'est pas sûr de lui, ou quand une conversation envoie trop de messages, la réponse attend dans une file de validation. Elle ne part qu'avec votre accord." },
            { title: "Un tableau de bord pour le gérant", text: "Boîte de réception, file de validation, historique des devis et catalogue au même endroit." },
          ],
          resultHeading: "Testé avant de parler aux clients.",
          stats: [
            { value: "188", label: "tests automatisés" },
            { value: "3", label: "évaluations sur le vrai modèle d'IA" },
          ],
          result: [
            "Le code est public, sur GitHub.",
          ],
          shots: [
            "File de validation : les devis mis de côté pour le gérant.",
            "Boîte de réception : chaque conversation client avec son statut.",
            "Catalogue : les articles et leurs tarifs par quantité.",
          ],
        },
      },
      {
        name: "Foton",
        kind: "Backend · Mission freelance",
        what: "Envoyer et retirer de l'argent liquide chez un agent.",
        card: [
          { label: "", text: "Un agent envoie de l'argent. Le bénéficiaire reçoit un code par SMS et retire la somme, une seule fois. Si personne ne la retire, le transfert expire et l'argent est remboursé." },
          { label: "Le plus difficile :", text: "garder des soldes justes quand deux demandes arrivent à la même seconde. Pas de double retrait, pas d'argent perdu." },
        ],
        page: {
          title: "Le backend d'un service de transfert d'argent.",
          intro: "Des agents envoient et remettent de l'argent liquide pour leurs clients. Leurs soldes doivent être justes à chaque opération.",
          facts: [
            { label: "Type", value: "Backend" },
            { label: "Client", value: "Mission freelance" },
            { label: "Stack", value: "Django REST, PostgreSQL" },
          ],
          problemHeading: "L'argent ne doit jamais être compté deux fois.",
          problem: [
            "Deux agents peuvent vouloir payer le même transfert à la même seconde. Si rien n'est prévu, l'argent sort deux fois ou un solde devient faux.",
          ],
          builtHeading: "Des transferts toujours justes.",
          builtIntro: "",
          built: [
            { title: "Envoi", text: "Le montant et les frais sont débités du portefeuille de l'agent. Le bénéficiaire reçoit un code à 10 chiffres par SMS." },
            { title: "Un seul retrait", text: "L'argent se retire avec le code, ou avec le téléphone et le nom de famille. Des verrous dans la base de données empêchent un deuxième retrait." },
            { title: "Expiration et remboursement", text: "Si personne ne retire l'argent à temps, le transfert expire et la somme est remboursée." },
            { title: "Connexion par téléphone", text: "Les agents se connectent avec leur numéro et réinitialisent leur mot de passe avec un code reçu par SMS." },
          ],
          resultHeading: "Un projet pour un vrai client.",
          stats: [],
          result: [
            "Les agents envoient et versent l'argent, et leurs soldes restent justes, même quand deux demandes arrivent à la même seconde. Le code est sur GitHub.",
          ],
          shots: [],
        },
      },
    ],
  },
  process: {
    label: "Ma méthode",
    heading: "Simple et sans surprise.",
    steps: [
      { title: "On discute", text: "Vous m'expliquez le problème, sur WhatsApp ou au téléphone. Je pose des questions jusqu'à ce que tout soit clair." },
      { title: "Prix fixe", text: "Vous recevez un prix et une date avant de commencer. Le prix ne bouge plus ensuite." },
      { title: "Je développe", text: "Vous voyez le projet avancer et vous pouvez l'essayer tôt. Si je vois plus simple, je vous le dis." },
      { title: "Mise en ligne", text: "Je mets le projet en ligne et je reste là pour vous aider. Le code est à vous." },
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
    heading: "Pourquoi travailler avec moi.",
    lead: "Je crée des logiciels pour les entreprises : des applications que votre équipe utilise chaque jour, et de l'IA là où elle vous fait gagner du temps.",
    points: [
      { title: "Ça marche tous les jours", text: "Pas seulement le jour de la démo. Je teste tout avant que ça arrive à vos clients." },
      { title: "Des réponses franches", text: "S'il y a plus simple pour régler votre problème, je vous le dirai." },
      { title: "Génie logiciel", text: "Étudiant en 4e année à l'USTHB, Alger." },
    ],
    toolsLabel: "Mes outils",
    toolGroups: ["IA", "Backend", "Front et mise en ligne"],
    langsLabel: "Je travaille en",
    langs: "derja, arabe, français, anglais",
  },
  faq: {
    label: "FAQ",
    heading: "Ce qu'on me demande souvent.",
    items: [
      { q: "Combien ça coûte ?", a: "Ça dépend de la taille du projet. Après notre premier échange, je vous envoie un prix fixe. Vous savez donc ce que ça coûte avant de commencer." },
      { q: "Y a-t-il des frais chaque mois ?", a: "Parfois. L'hébergement et les services d'IA peuvent coûter un petit montant chaque mois. Je vous donne ce montant avant de commencer, et les comptes sont à votre nom." },
      { q: "Combien de temps ça prend ?", a: "Ça dépend du projet. La plupart prennent quelques semaines. Je vous donne une date en même temps que le prix." },
      { q: "Et si je veux des changements ?", a: "Les petits changements en cours de route sont inclus. Pour une nouvelle fonctionnalité, je vous donne d'abord le prix et vous décidez." },
      { q: "À qui appartient le code ?", a: "À vous. À la fin, je vous remets tout le code et tous les comptes." },
      { q: "Mes données sont-elles en sécurité ?", a: "Vos données restent dans vos comptes et votre base de données. Je ne les partage pas et je ne les utilise pour rien d'autre." },
      { q: "Et après la mise en ligne ?", a: "Je reste disponible pour corriger les problèmes et vous aider. On se met d'accord sur le suivi avant de commencer." },
    ],
  },
  contact: {
    label: "Contact",
    heading: "Parlez-moi de votre projet.",
    sub: "Le plus rapide, c'est WhatsApp. Je réponds en général le jour même.",
    available: "Disponible pour de nouveaux projets",
    whatsappLabel: "WhatsApp",
    emailLabel: "E-mail",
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
  seo: {
    title: "Amine Aiba · Ingénieur logiciel et IA",
    description:
      "Je crée des logiciels, des applications IA et des automatisations qui font un vrai travail pour une entreprise. Ingénieur logiciel et IA à Alger.",
  },
  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
  },
};
// FR_END

// AR_START
const ar: Dictionary = {
  nav: {
    services: "الخدمات",
    work: "أعمالي",
    process: "كيف أعمل",
    about: "من أنا",
    faq: "أسئلة شائعة",
    whatsapp: "WhatsApp",
  },
  hero: {
    title: "أطوّر برامج، وتطبيقات ذكاء اصطناعي تحمل عنك جزءًا من العمل.",
    sub: "تطبيق على مقاس عملك، ومساعد ذكي يردّ على زبائنك، ومهام متكررة تُنجز دون أن تضيّع فيها ساعاتك. أنا أمين، مهندس برمجيات وذكاء اصطناعي.",
    ctaPrimary: "راسلني على WhatsApp",
    ctaSecondary: "شاهد أعمالي",
    photoAlt: "صورة أمين عيبة",
    facts: ["الجزائر العاصمة", "متاح للعمل الحر"],
  },
  services: {
    label: "الخدمات",
    heading: "ماذا يمكنني أن أنجز لك؟",
    items: [
      {
        title: "مساعد ذكي لزبائنك",
        text: "يردّ على زبائنك، ويسجّل الطلبات أو يُعدّ عروض الأسعار، بالدارجة أو الفرنسية أو العربية. وإذا تردّد في شيء، سألك أولًا.",
        for: "للمحلات والخدمات التي تتلقى الأسئلة نفسها كل يوم.",
        gets: ["يردّ على WhatsApp أو في موقعك", "يسجّل الطلبات ويُعدّ عروض الأسعار", "يسألك ولا يخمّن"],
      },
      {
        title: "أتمتة بالذكاء الاصطناعي",
        text: "يقرأ الذكاء الاصطناعي رسائلك، ويفرز الطلبات، ويملأ الجداول بدلًا منك. توفّر ساعات من العمل، ويبقى القرار لك.",
        for: "للفرق التي تنقل البيانات نفسها يدويًا كل مرة.",
        gets: ["يقرأ رسائلك ويفرزها", "يملأ جداولك وتقاريرك", "لا يرسل إليك إلا ما يحتاج إلى رأيك"],
      },
      {
        title: "تطبيق لمشروعك",
        text: "تطبيق ويب أو هاتف على مقاس عملك، بواجهاته وخادمه وقاعدة بياناته. أستعين بأدوات الذكاء الاصطناعي لأعمل أسرع، فيصلك التطبيق في وقت أقل.",
        for: "لأداة تنقص مشروعك، أو فكرة تريد إطلاقها.",
        gets: ["تطبيق ويب أو هاتف", "الخادم وقاعدة البيانات ولوحة الإدارة", "جاهز على الإنترنت، والكود لك"],
      },
    ],
    forLabel: "لمن؟",
    getsLabel: "على ماذا تحصل؟",
    ask: "اسألني عن هذه الخدمة",
    askMessage: "مرحبًا أمين، أودّ أن أسألك عن: ",
  },
  work: {
    label: "أعمالي",
    heading: "مشاريع أنجزتها.",
    readMore: "تفاصيل المشروع",
    github: "GitHub",
    showMore: "عرض المزيد",
    techLabel: "التقنيات",
    more: {
      name: "دردشة فورية",
      text: "تطبيق دردشة كامل: غرف، وسجلّ للرسائل، وترى من يكتب ومن هو متصل. ويمكن إنهاء جلسات الدخول في الحال.",
    },
  },
  // The pictures are left-to-right, so \u2067...\u2069 (right-to-left) and
  // \u2066...\u2069 (left-to-right) keep mixed Arabic/Latin text in the right order.
  visuals: {
    chatLabel: "مثال محادثة: زبون يطلب حذاءً بالدارجة ثم يؤكّد طلبه",
    shopAssistant: "مساعد المتجر",
    orderConfirmed: "✓ تأكّد الطلب",
    bookingTitle: "مراجعة التصريح الضريبي",
    bookingWho: "\u2067حجز باسم Sara · الخميس 10:00\u2069",
    confirmed: "مؤكَّد",
    chatWith: "تحدّث مع محاسبك",
    online: "متصل",
    chatLine: "\u2067أرسلتُ الوثائق التي طلبتها.\u2069",
    typing: "\u2067Karim يكتب\u2069",
    codeLabel: "\u2067رمز التحويل، أُرسل عبر SMS\u2069",
    codeTo: "\u2067\u206625 000 DA\u2069 · إلى \u2066Yacine B.\u2069\u2069",
    sent: "أُرسل",
    claimed: "سُحب",
    or: "أو",
    expired: "انتهى",
    refunded: "استُرجع",
  },
  projects: {
    page: {
      back: "كل المشاريع",
      problem: "المشكلة",
      built: "ما أنجزته",
      result: "النتيجة",
      screenshots: "صور من التطبيق",
      nextHeading: "تريد شيئًا كهذا؟",
    },
    items: [
      {
        name: "EcomAssistant",
        kind: "مساعد ذكي · عمل جماعي",
        what: "يؤكّد طلبات الدفع عند الاستلام عبر WhatsApp.",
        card: [
          { label: "", text: "تؤكّد المتاجر الإلكترونية طلباتها يدويًا، واحدًا واحدًا. وما يصل منها ليلًا ينتظر حتى الصباح." },
          { label: "دوري:", text: "المساعد الذكي. يفهم الزبون بالدارجة والفرنسية والعربية، ويملأ الطلب، ولا يسجّل شيئًا قبل موافقة صريحة. وإذا غضب الزبون، حوّله إلى شخص يتكفّل به." },
          { label: "في الاختبارات:", text: "نجحت 55 محادثة من 58، دون أي طلب خاطئ. والمشروع لا يزال قيد التطوير." },
        ],
        page: {
          title: "مساعد ذكي يؤكّد الطلبات على WhatsApp.",
          intro: "تبيع المتاجر الإلكترونية في الجزائر بالدفع عند الاستلام، فيحتاج كل طلب إلى «نعم، أرسله» من الزبون. هذا ما يطلبه EcomAssistant على WhatsApp، وبكلام الزبون نفسه.",
          facts: [
            { label: "دوري", value: "المساعد الذكي" },
            { label: "الفريق", value: "عمل جماعي" },
            { label: "الحالة", value: "قيد التطوير" },
            { label: "التقنيات", value: "Python, Pydantic AI, Gemini" },
          ],
          problemHeading: "كل طلب يُؤكَّد يدويًا.",
          problem: [
            "لا بدّ أن يراسل أحدهم كل زبون أو يتصل به. وتنتظر طلبات المساء حتى الصباح، ومن الزبائن من ينسى أنه طلب أصلًا.",
            "ثم إن الزبائن يكتبون كما يتكلمون: دارجة بحروف لاتينية مثل «ih s7i7»، أو دارجة بحروف عربية، أو فرنسية، أو خليطًا من ذلك كله. وكثيرًا ما يبدأ الزبون بسؤال، كسعر التوصيل إلى وهران.",
          ],
          builtHeading: "مساعد يدير كل محادثة.",
          builtIntro: "تولّى الفريق لوحة تحكم المتجر والربط مع WhatsApp. أما أنا فبنيت المساعد، أي الجزء الذي يقرأ كل رسالة ويقرّر ما العمل.",
          built: [
            { title: "الذكاء الاصطناعي يقرأ، والكود يقرّر", text: "يستخرج نموذج ذكاء اصطناعي المهمّ من كل رسالة: نعم أو لا، والمنتجات، والولاية، والسؤال إن وُجد. أما الخطوة التالية فيحدّدها كود عادي، وهو وحده من ينشئ الطلب أو يؤكّده أو يلغيه." },
            { title: "يردّ بلغة الزبون", text: "يكتب الذكاء الاصطناعي الردّ في استدعاء ثانٍ، باللغة والحروف التي كتب بها الزبون." },
            { title: "وقت محدود لكل رسالة", text: "أمام المساعد 8 ثوانٍ و3 استدعاءات للذكاء الاصطناعي على الأكثر. إذا تأخّر Gemini، حلّ محلّه نموذج ثانٍ. وإذا انتهى الوقت، تلقّى الزبون رسالة «لحظة من فضلك»، ولا يُنفَّذ أي إجراء خاطئ." },
            { title: "لا مشكلة في الرسائل المكررة", text: "قد يرسل WhatsApp الرسالة نفسها مرتين. لذلك يعالج المساعد رسائل كل محادثة واحدة تلو الأخرى، ولكل طلب مفتاح خاص به، فلا يُسجَّل مرتين." },
            { title: "شخص يتدخّل عند الحاجة", text: "حين يغضب الزبون، أو يطلب التحدث إلى شخص، أو يفشل المساعد ثلاث مرات متتالية." },
          ],
          resultHeading: "ماذا تقول الاختبارات؟",
          stats: [
            { value: "55 / 58", label: "محادثة اختبار ناجحة (Gemini)" },
            { value: "0", label: "طلبات خاطئة خلال هذه الاختبارات" },
            { value: "578", label: "اختبارًا آليًا للمساعد" },
          ],
          result: [
            "لا تكتفي الاختبارات بقراءة الكلام، بل تراجع ما سُجّل في المتجر: يتحقق كود من كل طلب أنشأه المساعد أو أكّده أو ألغاه، ثم يقيّم ذكاء اصطناعي ثانٍ جودة الردّ.",
            "هذه نتائج اختبارات، في متجر وهمي وبمحادثات مكتوبة مسبقًا بالدارجة والعربية والفرنسية. ولم يستعمل أي متجر حقيقي هذا المساعد بعد.",
          ],
          shots: ["يختار صاحب المتجر لغة المساعد وأسلوبه من لوحة التحكم (من عمل الفريق)."],
        },
      },
      {
        name: "My Accountant",
        kind: "تطبيق ويب · عمل حر",
        what: "تجد محاسبًا، وتحجز خدمته، وتتحدث معه مباشرة.",
        card: [
          { label: "", text: "يعرض المحاسبون خدماتهم ويحجزها الزبائن، ثم يقبل المحاسب الحجز أو يرفضه." },
          { label: "بعد الحجز:", text: "محادثة خاصة ومباشرة، مع إشعارات، وترى فيها من يكتب ومن هو متصل. والدخول بالبريد الإلكتروني أو Google أو Facebook." },
        ],
        page: {
          title: "منصة لحجز محاسب والتحدث معه مباشرة.",
          intro: "أراد الزبون مكانًا واحدًا يجد فيه الناس محاسبًا، ويحجزون خدمة، ويتحدثون معه على انفراد.",
          facts: [
            { label: "النوع", value: "تطبيق ويب" },
            { label: "الزبون", value: "من عملي الحر" },
            { label: "التقنيات", value: "Django, Channels, PostgreSQL" },
          ],
          problemHeading: "العثور على محاسب وحجزه يأخذ وقتًا.",
          problem: [
            "يبحث الناس عن محاسب بالهاتف أو بسؤال معارفهم. ويضيع وقت المحاسبين في الردّ على الأسئلة نفسها، وتضيع الحجوزات بين الرسائل.",
          ],
          builtHeading: "عروض وحجوزات ومحادثة خاصة.",
          builtIntro: "",
          built: [
            { title: "المحاسب يعرض، والزبون يطلب", text: "ينشر المحاسبون الخدمات التي يقدّمونها، وينشر الزبائن الخدمات التي يحتاجون إليها، مع التصنيفات والملفات." },
            { title: "حجز واضح", text: "يحجز الزبون، ويبقى الحجز معلّقًا إلى أن يقبله المحاسب أو يرفضه." },
            { title: "محادثة خاصة ومباشرة", text: "بعد تأكيد الحجز، يتحدث الطرفان مباشرة، ويرى كل منهما إن كان الآخر متصلًا، أو يكتب، أو قرأ الرسالة." },
            { title: "إشعارات فورية ودخول سهل", text: "تظهر الحجوزات والرسائل الجديدة في الحال. والدخول بالبريد الإلكتروني أو Google أو Facebook." },
          ],
          resultHeading: "أُنجز لزبون حقيقي.",
          stats: [],
          result: [
            "التطبيق خاص بالزبون، فلا أستطيع عرض صور منه. أما الكود فمنشور على GitHub.",
          ],
          shots: [],
        },
      },
      {
        name: "Quotify",
        kind: "مساعد ذكي · عمل فردي",
        what: "يُعدّ عروض الأسعار من رسائل WhatsApp.",
        card: [
          { label: "", text: "تُعدّ المطابع وشركات الخدمات عروض أسعارها يدويًا، والزبون الذي ينتظر طويلًا يذهب إلى غيرها." },
          { label: "ما يفعله:", text: "يقرأ الطلب بالفرنسية أو الدارجة، ويبحث عن المنتجات في قائمتك، ويحسب السعر حسب الكمية. وإن لم يكن متأكدًا، بقي العرض في انتظار موافقتك." },
          { label: "اختباره:", text: "188 اختبارًا آليًا، وتقييمات على نموذج الذكاء الاصطناعي الحقيقي." },
        ],
        page: {
          title: "مساعد على WhatsApp يُعدّ عروض الأسعار.",
          intro: "يسأل الزبون «بكم 500 منشور؟» وينتظر. فيردّ Quotify في ثوانٍ بسعر حقيقي من قائمة منتجاتك. وإن تردّد، فالقرار لك.",
          facts: [
            { label: "دوري", value: "المشروع كله" },
            { label: "الفريق", value: "عمل فردي" },
            { label: "الحالة", value: "مفتوح المصدر" },
            { label: "التقنيات", value: "FastAPI, LangGraph, Gemini" },
          ],
          problemHeading: "عرض السعر اليدوي يصل متأخرًا.",
          problem: [
            "تتلقى المؤسسات الصغيرة أسئلة عن الأسعار طوال اليوم على WhatsApp. ويردّ صاحب المؤسسة بين عمل وآخر، ومن ينتظر طويلًا من الزبائن يذهب إلى غيره.",
          ],
          builtHeading: "مساعد لا يرسل ما يشكّ فيه.",
          builtIntro: "",
          built: [
            { title: "يفهم الفرنسية والدارجة معًا", text: "يلتقط عدة منتجات من رسالة واحدة، مثل «\u206650 affiches A3 w 200 autocollants\u2069»." },
            { title: "الأسعار أسعارك", text: "يجد كل منتج في قائمتك، ويطبّق أسعارك حسب الكمية." },
            { title: "ما يشكّ فيه يمرّ عليك", text: "إذا لم يكن متأكدًا من الردّ، أو وصلت رسائل كثيرة من محادثة واحدة، وضع الردّ في قائمة المراجعة. ولا يُرسَل إلا بموافقتك." },
            { title: "لوحة تحكم لصاحب العمل", text: "الرسائل الواردة، وقائمة المراجعة، وسجلّ العروض، وقائمة المنتجات، كلها في مكان واحد." },
          ],
          resultHeading: "اختُبر قبل أن يكلّم الزبائن.",
          stats: [
            { value: "188", label: "اختبارًا آليًا" },
            { value: "3", label: "تقييمات على نموذج الذكاء الاصطناعي الحقيقي" },
          ],
          result: [
            "الكود منشور للجميع على GitHub.",
          ],
          shots: [
            "قائمة المراجعة: عروض تركها Quotify لصاحب العمل.",
            "الرسائل الواردة: كل محادثة مع زبون وحالتها.",
            "قائمة المنتجات: كل منتج وأسعاره حسب الكمية.",
          ],
        },
      },
      {
        name: "Foton",
        kind: "برمجة الخادم · عمل حر",
        what: "إرسال المال وسحبه نقدًا عند الوكلاء.",
        card: [
          { label: "", text: "يرسل الوكيل المال، فيتلقى المستلم رمزًا عبر SMS يسحب به المبلغ مرة واحدة. وإن لم يسحبه أحد، انتهت صلاحية التحويل وأُعيد المبلغ." },
          { label: "الأصعب:", text: "أن تبقى الأرصدة صحيحة حين يصل طلبان في الثانية نفسها، فلا يُسحب مبلغ مرتين ولا يضيع مال." },
        ],
        page: {
          title: "نظام لتحويل الأموال عبر الوكلاء.",
          intro: "يرسل الوكلاء الأموال ويسلّمونها نقدًا لزبائنهم، ولا بدّ أن تبقى أرصدتهم صحيحة بعد كل عملية.",
          facts: [
            { label: "النوع", value: "برمجة الخادم" },
            { label: "الزبون", value: "من عملي الحر" },
            { label: "التقنيات", value: "Django REST, PostgreSQL" },
          ],
          problemHeading: "لا يجوز أن يُحسب المال مرتين.",
          problem: [
            "قد يحاول وكيلان دفع التحويل نفسه في الثانية نفسها. وإن لم يُحسب حساب ذلك، خرج المال مرتين أو اختلّ أحد الأرصدة.",
          ],
          builtHeading: "تحويلات لا تختلّ حساباتها.",
          builtIntro: "",
          built: [
            { title: "الإرسال", text: "يُخصم المبلغ والرسوم من محفظة الوكيل، ويتلقى المستلم رمزًا من 10 أرقام عبر SMS." },
            { title: "سحب لمرة واحدة", text: "يُسحب المبلغ بالرمز، أو برقم الهاتف واللقب. وتمنع أقفال قاعدة البيانات سحبه مرة ثانية." },
            { title: "انتهاء الصلاحية والاسترجاع", text: "إذا لم يسحب أحد المبلغ في الوقت المحدد، انتهت صلاحية التحويل وعاد المال." },
            { title: "الدخول برقم الهاتف", text: "يدخل الوكيل برقم هاتفه، ويعيد تعيين كلمة المرور برمز يصله عبر SMS." },
          ],
          resultHeading: "أُنجز لزبون حقيقي.",
          stats: [],
          result: [
            "يرسل الوكلاء المال ويسلّمونه، وتبقى أرصدتهم صحيحة حتى حين يصل طلبان في الثانية نفسها. والكود منشور على GitHub.",
          ],
          shots: [],
        },
      },
    ],
  },
  process: {
    label: "كيف أعمل",
    heading: "خطوات بسيطة، بلا مفاجآت.",
    steps: [
      { title: "نتحدث", text: "تشرح لي المشكلة على WhatsApp أو في مكالمة، وأسألك حتى يتضح لي كل شيء." },
      { title: "سعر ثابت", text: "أعطيك سعرًا واحدًا وموعدًا قبل أن نبدأ، ولا يتغيّر السعر بعد ذلك." },
      { title: "أبدأ العمل", text: "تتابع تقدّم المشروع وتجرّبه مبكرًا. وإن رأيت حلًا أبسط، أخبرتك به." },
      { title: "الإطلاق", text: "أنشر المشروع على الإنترنت وأبقى معك للمساعدة. والكود لك." },
    ],
  },
  proof: {
    label: "ماذا يقول الزبائن",
    quote: "« Amine a remis notre site à jour avec soin : tout est plus clair, et enfin lisible sur téléphone. Nous sommes très contents du résultat. »",
    who: "L'Entente Artistique de Saint-Chamond",
    whoNote: "مدرسة فنون، فرنسا",
    work: "تحديث الموقع: صفحات أوضح، وجداول دروس تُقرأ على الهاتف.",
  },
  about: {
    label: "من أنا",
    heading: "لماذا تعمل معي؟",
    lead: "أطوّر برمجيات للمؤسسات: تطبيقات يستعملها فريقك كل يوم، وذكاء اصطناعي حيث يوفّر عليك الوقت.",
    points: [
      { title: "يعمل كل يوم", text: "وليس يوم العرض فقط. أختبر كل شيء قبل أن يصل إلى زبائنك." },
      { title: "أجوبة صريحة", text: "إن كان لمشكلتك حلّ أبسط، فسأخبرك به." },
      { title: "هندسة البرمجيات", text: "طالب في السنة الرابعة بجامعة USTHB، الجزائر." },
    ],
    toolsLabel: "أدواتي",
    toolGroups: ["الذكاء الاصطناعي", "برمجة الخادم", "الواجهات والنشر"],
    langsLabel: "لغات العمل",
    langs: "الدارجة، العربية، الفرنسية، الإنجليزية",
  },
  faq: {
    label: "أسئلة شائعة",
    heading: "أسئلة تتكرر.",
    items: [
      { q: "كم يكلّف المشروع؟", a: "حسب حجم العمل. بعد حديثنا الأول أرسل لك سعرًا ثابتًا، فتعرف التكلفة كاملة قبل أن نبدأ." },
      { q: "هل هناك تكاليف شهرية بعد الإطلاق؟", a: "أحيانًا. قد تكلّف الاستضافة وخدمات الذكاء الاصطناعي مبلغًا شهريًا صغيرًا. أخبرك به قبل أن نبدأ، وتكون الحسابات باسمك." },
      { q: "كم يستغرق العمل؟", a: "حسب المشروع، ومعظم المشاريع تأخذ بضعة أسابيع. وأعطيك الموعد مع السعر." },
      { q: "وإذا أردت تعديلات؟", a: "التعديلات الصغيرة أثناء العمل داخلة في السعر. وإن أردت ميزة جديدة، أخبرتك بسعرها أولًا ثم تقرّر." },
      { q: "لمن يعود الكود؟", a: "لك. في النهاية أسلّمك الكود كله والحسابات كلها." },
      { q: "هل بياناتي في أمان؟", a: "تبقى بياناتك في حساباتك وقاعدة بياناتك. لا أشاركها مع أحد ولا أستعملها لأي غرض آخر." },
      { q: "وماذا بعد الإطلاق؟", a: "أبقى متاحًا لإصلاح المشاكل ومساعدتك. ونتفق على الدعم قبل أن نبدأ." },
    ],
  },
  contact: {
    label: "تواصل معي",
    heading: "حدّثني عن مشروعك.",
    sub: "أسرع طريقة هي WhatsApp، وعادةً أردّ في اليوم نفسه.",
    available: "متاح لمشاريع جديدة",
    whatsappLabel: "WhatsApp",
    emailLabel: "البريد الإلكتروني",
    whatsappMessage: "مرحبًا أمين، رأيت موقعك ولديّ مشروع أودّ أن أحدّثك عنه.",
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
  seo: {
    title: "Amine Aiba · مهندس برمجيات وذكاء اصطناعي",
    description:
      "أبني برمجيات وتطبيقات ذكاء اصطناعي وأتمتة تؤدي عملًا حقيقيًا لمشروعك. مهندس برمجيات وذكاء اصطناعي في الجزائر العاصمة.",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    text: "هذه الصفحة غير موجودة أو تم نقلها.",
    home: "العودة إلى الصفحة الرئيسية",
  },
};
// AR_END

export const dictionaries: Record<Lang, Dictionary> = { en, fr, ar };

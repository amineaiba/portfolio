// -----------------------------------------------------------------------------
// TRANSLATIONS
// All user-facing text lives here in three languages: English (en), French
// (fr), Arabic (ar). Components read these via the useLanguage() hook.
// To change wording, edit the string in each language below.
//
// The project card TEXT (name / decisions / result / desc) also lives here,
// under `projects.items`. The language-neutral bits of each project (tech
// tags, links, flags) are in lib/projects.ts and matched to these items by
// index. Skill tag lists are in lib/skills.ts (also language-neutral).
// -----------------------------------------------------------------------------

export type Lang = "en" | "fr" | "ar";

// The English object defines the shape; fr and ar must match it.
const en = {
  // Short role shown next to the name in the nav.
  roleShort: "Software Engineer",
  nav: {
    about: "About",
    process: "Process",
    services: "Services",
    skills: "Skills",
    projects: "Projects",
    contact: "Contact",
    whatsapp: "WhatsApp",
  },
  hero: {
    eyebrow: "Software Engineer, Full-stack",
    title:
      "Software engineer designing and building complete systems, from architecture to interface.",
    sub: "I design the architecture, data models, and APIs underneath an application, then build them end to end, backend-strong in Python, with a React front on top.",
    ctaPrimary: "Message me on WhatsApp",
    ctaSecondary: "See the work",
    meta: ["Algiers, Algeria", "USTHB, 4th year", "Available for freelance"],
    spec: [
      { k: "Role", v: "Software Engineer" },
      { k: "Focus", v: "Systems, APIs, Data" },
      { k: "Stack", v: "Python, FastAPI, PostgreSQL" },
      { k: "Status", v: "Available for freelance" },
    ],
    // The hero map: a simple picture of a system, in plain words.
    // `nodes` are in a fixed order (customers, app, rules, data, AI) and are
    // matched by index to the icons and positions in components/SystemMap.tsx.
    map: {
      aria: "How a system I build fits together",
      zoneTop: "What your customers see",
      zoneBottom: "The part they never see",
      hintTitle: "Tap a part of the map.",
      hintBody: "Each one does a job for your business.",
      nodes: [
        {
          label: "Your customers",
          line: "The people who buy from you. Everything below exists to serve them.",
        },
        {
          label: "The app they use",
          line: "The website or app they open. Clear, fast, and easy on a phone.",
        },
        {
          label: "The business rules",
          line: "Prices, bookings, payments, who can see what. Your way of working, built in.",
        },
        {
          label: "Your data",
          line: "Customers, orders, history. Kept safe, correct, and in one place.",
        },
        {
          label: "AI assistant",
          line: "Reads your own documents and data, and answers questions about them.",
        },
      ],
    },
  },
  about: {
    label: "About",
    heading: "Engineering first. Building the app is the last step.",
    body: [
      "I'm a software engineer who starts with the system, not the screen. Before writing code I want to understand the problem, the data, and how the pieces talk to each other. That's what decides whether a product holds up once real users arrive.",
      "My strength is the backend: designing APIs, modeling databases, and building the services underneath an app, mostly in Python with FastAPI and Django. I ship real systems for freelance clients and build the React front on top, so I deliver a project end to end. I care about clean code and honest trade-offs: if there's a simpler way, I'll tell you before it gets expensive to fix.",
    ],
    note: "Currently a 4th-year software engineering student at USTHB, Algiers. Strong fundamentals, current tools, and a bias toward shipping.",
  },
  process: {
    label: "How I Work",
    stepWord: "Step",
    heading: "How I turn an idea into a high-quality product.",
    steps: [
      {
        title: "Discovery",
        body: "Understand the problem, the requirements, and the constraints before writing a single line of code.",
      },
      {
        title: "Design",
        body: "Architect the system: data models, API contracts, and tech choices made deliberately, not by default.",
      },
      {
        title: "Build",
        body: "Iterative development, tested as it's built, with regular check-ins so there are no surprises.",
      },
      {
        title: "Deploy & Support",
        body: "Production deployment, monitoring, and real support after launch.",
      },
    ],
  },
  services: {
    label: "Services",
    heading: "Designing and building complete software systems.",
    sub: "Not just an app on top: the architecture, data, and APIs that hold up under real use.",
    items: [
      {
        title: "System design & architecture",
        body: "Data models, API contracts, and technology chosen for your constraints, so the system scales instead of surprising you.",
      },
      {
        title: "Backend engineering",
        body: "APIs, auth, background jobs, and real-time features built to handle concurrent load, in Python (FastAPI / Django).",
      },
      {
        title: "Databases & data modeling",
        body: "Schemas designed for correctness and performance: PostgreSQL, migrations, and queries that stay fast.",
      },
      {
        title: "Frontend & delivery",
        body: "A clean React interface on top of the system, deployed and ready for production.",
      },
    ],
    // The AI engineering tile (shown first, full width, in Services).
    ai: {
      title: "AI engineering",
      body: "LLM apps, RAG, agents.",
    },
  },
  skills: {
    label: "Stack",
    heading: "Tools I reach for.",
    groups: [
      "Languages",
      "Backend",
      "Databases",
      "Frontend",
      "Tools",
      "Currently exploring",
    ],
  },
  projects: {
    label: "Selected Work",
    heading: "A few things I've built.",
    sampleChip: "Placeholder",
    codeLabel: "GitHub",
    liveLabel: "Live demo",
    decisionsLabel: "Decisions",
    resultLabel: "Result",
    viewAll: "View all projects",
    viewLess: "Show fewer",
    items: [
      {
        name: "Real-time Chat Application",
        decisions:
          "REST and Socket.IO share one ASGI process and the same JWT scheme. Access tokens are bound to a refresh-token row for single-use rotation and instant logout without a blocklist. Online presence lives in Redis so it stays accurate across workers, and room membership is checked against the database on every join. Alembic handles migrations; slowapi rate-limits auth.",
        result:
          "A deployed full-stack chat (auth, rooms, typing indicators, presence, and cursor-paginated history) running live on Render, Neon, and Upstash.",
      },
      {
        name: "My Accountant",
        desc: "A two-sided marketplace connecting clients with accountants: service listings, a request-then-confirm booking flow, and a private real-time chat with presence and notifications over WebSockets.",
      },
      {
        name: "Foton",
        desc: "Backend for a cash-agent money-transfer system: wallet balances and a full transfer lifecycle (send, claim, expire, refund) kept consistent under concurrent access with row-level locking.",
      },
    ],
  },
  contact: {
    label: "Contact",
    heading: "Have a project in mind?",
    sub: "Tell me what you're building. Whether it's a full system from scratch or an existing one that needs a stronger backend, I'll tell you honestly how I'd approach it.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Chat on WhatsApp",
    whatsappNote: "The fastest way to reach me. WhatsApp opens with a short message ready, you just press send.",
    // The first message typed for the visitor when WhatsApp opens.
    whatsappMessage: "Hi Amine, I saw your website. I have a project I'd like to talk about.",
    formIntro: "Prefer email? Write here.",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    phName: "Your name",
    phEmail: "you@company.com",
    phMessage: "What are you trying to build?",
    send: "Send message",
    sending: "Sending…",
    sent: "Thanks, your message was sent. I'll be in touch soon.",
    errorGeneric: "Something went wrong.",
  },
  footer: {
    tag: "Software engineer, Algiers",
    note: "Designed and built from the backend up.",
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

const fr: Dictionary = {
  roleShort: "Ingénieur logiciel",
  nav: {
    about: "À propos",
    process: "Processus",
    services: "Services",
    skills: "Compétences",
    projects: "Projets",
    contact: "Contact",
    whatsapp: "WhatsApp",
  },
  hero: {
    eyebrow: "Ingénieur logiciel, Full-stack",
    title:
      "Ingénieur logiciel qui conçoit et construit des systèmes complets, de l'architecture à l'interface.",
    sub: "Je conçois l'architecture, les modèles de données et les API sous une application, puis je les construis de bout en bout, solide en backend Python, avec un front React par-dessus.",
    ctaPrimary: "Écrivez-moi sur WhatsApp",
    ctaSecondary: "Voir les projets",
    meta: ["Alger, Algérie", "USTHB, 4e année", "Disponible en freelance"],
    spec: [
      { k: "Rôle", v: "Ingénieur logiciel" },
      { k: "Focus", v: "Systèmes, API, Données" },
      { k: "Stack", v: "Python, FastAPI, PostgreSQL" },
      { k: "Statut", v: "Disponible en freelance" },
    ],
    // The hero map: a simple picture of a system, in plain words.
    // `nodes` are in a fixed order (customers, app, rules, data, AI) and are
    // matched by index to the icons and positions in components/SystemMap.tsx.
    map: {
      aria: "Comment s'organise un système que je construis",
      zoneTop: "Ce que vos clients voient",
      zoneBottom: "La partie qu'ils ne voient jamais",
      hintTitle: "Touchez un élément du schéma.",
      hintBody: "Chacun a un rôle dans votre activité.",
      nodes: [
        {
          label: "Vos clients",
          line: "Les personnes qui achètent chez vous. Tout ce qui est en dessous existe pour les servir.",
        },
        {
          label: "L'appli qu'ils utilisent",
          line: "Le site ou l'application qu'ils ouvrent. Clair, rapide et simple sur téléphone.",
        },
        {
          label: "Les règles métier",
          line: "Prix, réservations, paiements, qui peut voir quoi. Votre façon de travailler, intégrée au système.",
        },
        {
          label: "Vos données",
          line: "Clients, commandes, historique. En sécurité, correctes et réunies au même endroit.",
        },
        {
          label: "Assistant IA",
          line: "Lit vos propres documents et données, et répond aux questions à leur sujet.",
        },
      ],
    },
  },
  about: {
    label: "À propos",
    heading: "L'ingénierie d'abord. Construire l'app est la dernière étape.",
    body: [
      "Je suis un ingénieur logiciel qui commence par le système, pas par l'écran. Avant d'écrire du code, je veux comprendre le problème, les données et la façon dont les pièces communiquent. C'est ce qui décide si un produit tient une fois que de vrais utilisateurs arrivent.",
      "Ma force, c'est le backend : concevoir des API, modéliser des bases de données et construire les services sous une application, surtout en Python avec FastAPI et Django. Je livre de vrais systèmes pour des clients freelance et je construis le front React par-dessus, pour mener un projet de bout en bout. J'attache de l'importance à un code propre et à des compromis honnêtes : s'il existe une manière plus simple, je vous le dirai avant que ça coûte cher à corriger.",
    ],
    note: "Actuellement en 4e année d'ingénierie logicielle à l'USTHB, Alger. Bases solides, outils actuels, et le réflexe de livrer.",
  },
  process: {
    label: "Ma méthode",
    stepWord: "Étape",
    heading: "Comment je transforme une idée en produit de qualité.",
    steps: [
      {
        title: "Découverte",
        body: "Comprendre le problème, les besoins et les contraintes avant d'écrire la moindre ligne de code.",
      },
      {
        title: "Conception",
        body: "Architecturer le système : modèles de données, contrats d'API et choix techniques faits délibérément, pas par défaut.",
      },
      {
        title: "Développement",
        body: "Développement itératif, testé au fur et à mesure, avec des points réguliers pour éviter les surprises.",
      },
      {
        title: "Déploiement & Suivi",
        body: "Mise en production, monitoring, et un vrai support après le lancement.",
      },
    ],
  },
  services: {
    label: "Services",
    heading: "Concevoir et construire des systèmes logiciels complets.",
    sub: "Pas seulement une application par-dessus : l'architecture, les données et les API qui tiennent à l'usage réel.",
    items: [
      {
        title: "Conception & architecture",
        body: "Modèles de données, contrats d'API et technologies choisis pour vos contraintes, pour que le système passe à l'échelle sans surprise.",
      },
      {
        title: "Ingénierie backend",
        body: "API, authentification, tâches de fond et temps réel, conçus pour la charge concurrente, en Python (FastAPI / Django).",
      },
      {
        title: "Bases de données & modélisation",
        body: "Des schémas pensés pour la justesse et la performance : PostgreSQL, migrations, et des requêtes qui restent rapides.",
      },
      {
        title: "Frontend & livraison",
        body: "Une interface React propre au-dessus du système, déployée et prête pour la production.",
      },
    ],
    // The AI engineering tile (shown first, full width, in Services).
    ai: {
      title: "Ingénierie IA",
      body: "Applications LLM, RAG, agents.",
    },
  },
  skills: {
    label: "Stack",
    heading: "Les outils que j'utilise.",
    groups: [
      "Langages",
      "Backend",
      "Bases de données",
      "Frontend",
      "Outils",
      "En exploration",
    ],
  },
  projects: {
    label: "Sélection",
    heading: "Quelques réalisations.",
    sampleChip: "Exemple",
    codeLabel: "GitHub",
    liveLabel: "Démo",
    decisionsLabel: "Décisions",
    resultLabel: "Résultat",
    viewAll: "Voir tous les projets",
    viewLess: "Réduire",
    items: [
      {
        name: "Application de chat en temps réel",
        decisions:
          "Le REST et Socket.IO partagent un seul processus ASGI et le même schéma JWT. Chaque token d'accès est lié à une ligne de refresh token, pour une rotation à usage unique et une déconnexion instantanée sans liste de révocation. La présence en ligne est stockée dans Redis, donc exacte entre les workers, et l'appartenance à une room est vérifiée en base à chaque connexion. Alembic gère les migrations ; slowapi limite le débit sur l'auth.",
        result:
          "Un chat full-stack déployé (auth, rooms, indicateurs de frappe, présence et historique paginé par curseur), en ligne sur Render, Neon et Upstash.",
      },
      {
        name: "My Accountant",
        desc: "Une marketplace à deux faces reliant clients et comptables : listes de services, un flux de réservation (demande puis confirmation), et un chat privé en temps réel avec présence et notifications via WebSockets.",
      },
      {
        name: "Foton",
        desc: "Backend d'un système de transfert d'argent par agents : soldes de portefeuilles et cycle de vie complet d'un transfert (envoi, retrait, expiration, remboursement), maintenus cohérents en accès concurrent grâce au verrouillage au niveau des lignes.",
      },
    ],
  },
  contact: {
    label: "Contact",
    heading: "Un projet en tête\u00A0?",
    sub: "Dites-moi ce que vous construisez. Un système complet à partir de zéro ou un backend à renforcer. Je vous dirai honnêtement comment je l'aborderais.",
    emailLabel: "Email",
    phoneLabel: "Téléphone",
    whatsappLabel: "WhatsApp",
    whatsappCta: "Discuter sur WhatsApp",
    whatsappNote: "Le moyen le plus rapide de me joindre. WhatsApp s'ouvre avec un court message prêt, il suffit d'envoyer.",
    whatsappMessage: "Bonjour Amine, j'ai vu votre site. J'ai un projet dont j'aimerais vous parler.",
    formIntro: "Vous préférez l'e-mail\u00A0? Écrivez ici.",
    formName: "Nom",
    formEmail: "Email",
    formMessage: "Message",
    phName: "Votre nom",
    phEmail: "vous@entreprise.com",
    phMessage: "Que cherchez-vous à construire ?",
    send: "Envoyer le message",
    sending: "Envoi…",
    sent: "Merci, votre message a été envoyé. Je vous recontacte bientôt.",
    errorGeneric: "Une erreur est survenue.",
  },
  footer: {
    tag: "Ingénieur logiciel, Alger",
    note: "Conçu et construit depuis le backend.",
    copy: "© 2026 Amine Aiba",
  },
  controls: {
    toggleTheme: "Changer de thème",
    changeLanguage: "Changer de langue",
    skip: "Aller au contenu",
  },
};

const ar: Dictionary = {
  roleShort: "مهندس برمجيات",
  nav: {
    about: "عني",
    process: "طريقة العمل",
    services: "الخدمات",
    skills: "المهارات",
    projects: "المشاريع",
    contact: "تواصل",
    whatsapp: "واتساب",
  },
  hero: {
    eyebrow: "مهندس برمجيات، Full-stack",
    title:
      "مهندس برمجيات يصمّم ويبني أنظمة متكاملة، من الهندسة المعمارية إلى الواجهة.",
    sub: "أصمّم البنية ونماذج البيانات وواجهات الـ API خلف التطبيق، ثم أبنيها من البداية إلى النهاية، قوي في الـ backend بلغة Python، مع واجهة React فوقها.",
    ctaPrimary: "راسلني على واتساب",
    ctaSecondary: "شاهد الأعمال",
    meta: ["الجزائر العاصمة", "USTHB، السنة الرابعة", "متاح للعمل الحر"],
    spec: [
      { k: "الدور", v: "مهندس برمجيات" },
      { k: "التركيز", v: "أنظمة، واجهات API، بيانات" },
      { k: "التقنيات", v: "Python، FastAPI، PostgreSQL" },
      { k: "الحالة", v: "متاح للعمل الحر" },
    ],
    // The hero map: a simple picture of a system, in plain words.
    // `nodes` are in a fixed order (customers, app, rules, data, AI) and are
    // matched by index to the icons and positions in components/SystemMap.tsx.
    map: {
      aria: "كيف يتكوّن النظام الذي أبنيه",
      zoneTop: "ما يراه عملاؤك",
      zoneBottom: "الجزء الذي لا يرونه أبداً",
      hintTitle: "اضغط على أي جزء من المخطط.",
      hintBody: "لكل جزء دور في عملك.",
      nodes: [
        {
          label: "عملاؤك",
          line: "الأشخاص الذين يشترون منك. كل ما تحتهم موجود لخدمتهم.",
        },
        {
          label: "التطبيق الذي يستخدمونه",
          line: "الموقع أو التطبيق الذي يفتحونه. واضح وسريع وسهل على الهاتف.",
        },
        {
          label: "قواعد العمل",
          line: "الأسعار، الحجوزات، المدفوعات، ومن يرى ماذا. طريقتك في العمل داخل النظام.",
        },
        {
          label: "بياناتك",
          line: "العملاء، الطلبات، السجل. محفوظة بأمان، صحيحة، وفي مكان واحد.",
        },
        {
          label: "مساعد ذكي",
          line: "يقرأ مستنداتك وبياناتك، ويجيب عن الأسئلة حولها.",
        },
      ],
    },
  },
  about: {
    label: "عني",
    heading: "الهندسة أولاً. بناء التطبيق هو الخطوة الأخيرة.",
    body: [
      "أنا مهندس برمجيات أبدأ من النظام لا من الشاشة. قبل كتابة أي سطر برمجي أريد أن أفهم المشكلة والبيانات وكيف تتحدث الأجزاء فيما بينها، فهذا ما يحدّد إن كان المنتج سيصمد حين يصل المستخدمون الحقيقيون.",
      "قوتي في الـ backend: تصميم واجهات API، ونمذجة قواعد البيانات، وبناء الخدمات خلف التطبيق، غالباً بلغة Python مع FastAPI وDjango. أنجز أنظمة حقيقية لعملاء بالعمل الحر وأبني واجهة React فوقها، لأسلّم المشروع من البداية إلى النهاية. يهمّني الكود النظيف والمفاضلات الصادقة: إن كانت هناك طريقة أبسط سأخبرك بها قبل أن يصبح إصلاحه مكلفاً.",
    ],
    note: "حالياً طالب في السنة الرابعة هندسة برمجيات في USTHB، الجزائر. أساسيات متينة، وأدوات حديثة، ونزعة نحو الإنجاز.",
  },
  process: {
    label: "طريقة عملي",
    stepWord: "خطوة",
    heading: "كيف أحوّل الفكرة إلى منتج عالي الجودة.",
    steps: [
      {
        title: "الاستكشاف",
        body: "فهم المشكلة والمتطلبات والقيود قبل كتابة أي سطر برمجي.",
      },
      {
        title: "التصميم",
        body: "هندسة النظام: نماذج البيانات، وعقود الـ API، وخيارات تقنية مدروسة لا افتراضية.",
      },
      {
        title: "البناء",
        body: "تطوير تدريجي، يُختبر أثناء بنائه، مع متابعات منتظمة تجنّباً للمفاجآت.",
      },
      {
        title: "النشر والدعم",
        body: "النشر في بيئة الإنتاج، والمراقبة، ودعم حقيقي بعد الإطلاق.",
      },
    ],
  },
  services: {
    label: "الخدمات",
    heading: "تصميم وبناء أنظمة برمجية متكاملة.",
    sub: "ليست مجرد واجهة فوق التطبيق، بل البنية والبيانات والـ API التي تصمد أمام الاستخدام الحقيقي.",
    items: [
      {
        title: "التصميم والهندسة المعمارية",
        body: "نماذج بيانات وعقود API وتقنيات مختارة وفق قيودك، لينمو النظام دون مفاجآت.",
      },
      {
        title: "هندسة الـ Backend",
        body: "واجهات API ومصادقة ومهام خلفية وميزات آنية مصمّمة لتحمّل الحمل المتزامن، بلغة Python (FastAPI / Django).",
      },
      {
        title: "قواعد البيانات ونمذجتها",
        body: "مخططات مصمّمة للدقة والأداء: PostgreSQL، وmigrations، واستعلامات تبقى سريعة.",
      },
      {
        title: "الواجهة والتسليم",
        body: "واجهة React نظيفة فوق النظام، منشورة وجاهزة للإنتاج.",
      },
    ],
    // The AI engineering tile (shown first, full width, in Services).
    ai: {
      title: "هندسة الذكاء الاصطناعي",
      body: "تطبيقات LLM، RAG، ووكلاء ذكيون.",
    },
  },
  skills: {
    label: "الأدوات",
    heading: "الأدوات التي أعتمد عليها.",
    groups: [
      "اللغات",
      "الـ Backend",
      "قواعد البيانات",
      "الواجهة الأمامية",
      "الأدوات",
      "قيد الاستكشاف",
    ],
  },
  projects: {
    label: "مختارات",
    heading: "بعض ما بنيت.",
    sampleChip: "مثال",
    codeLabel: "GitHub",
    liveLabel: "عرض حي",
    decisionsLabel: "القرارات",
    resultLabel: "النتيجة",
    viewAll: "عرض كل المشاريع",
    viewLess: "عرض أقل",
    items: [
      {
        name: "تطبيق دردشة آني (Real-time)",
        decisions:
          "يتشارك REST وSocket.IO عملية ASGI واحدة ونفس مخطط JWT. كل token وصول مرتبط بصف refresh token، لتدوير باستخدام مرة واحدة وتسجيل خروج فوري دون قائمة حظر. حضور المستخدمين مخزَّن في Redis فيبقى دقيقاً عبر الـ workers، وعضوية الغرفة تُتحقَّق من قاعدة البيانات عند كل انضمام. Alembic يدير الـ migrations، وslowapi يحدّ من معدل طلبات المصادقة.",
        result:
          "دردشة full-stack منشورة (مصادقة، وغرف، ومؤشرات كتابة، وحضور، وسجل مقسّم بالمؤشر cursor) تعمل مباشرة على Render وNeon وUpstash.",
      },
      {
        name: "My Accountant",
        desc: "سوق ثنائي الجانب يربط العملاء بالمحاسبين: قوائم خدمات، وتدفّق حجز طلب ثم تأكيد، ودردشة خاصة آنية مع حضور وإشعارات عبر WebSockets.",
      },
      {
        name: "Foton",
        desc: "Backend لنظام تحويل أموال عبر الوكلاء: أرصدة المحافظ ودورة حياة كاملة للتحويل (إرسال، استلام، انتهاء صلاحية، استرداد)، تبقى متسقة تحت الوصول المتزامن بفضل القفل على مستوى الصف.",
      },
    ],
  },
  contact: {
    label: "تواصل",
    heading: "هل لديك مشروع في ذهنك؟",
    sub: "أخبرني بما تبنيه. سواء كان نظاماً كاملاً من الصفر أو نظاماً قائماً يحتاج backend أقوى، سأخبرك بصراحة كيف سأتعامل معه.",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "الهاتف",
    whatsappLabel: "واتساب",
    whatsappCta: "تحدث معي على واتساب",
    whatsappNote: "أسرع طريقة للتواصل معي. يفتح واتساب برسالة قصيرة جاهزة، وما عليك إلا الضغط على إرسال.",
    whatsappMessage: "مرحباً أمين، رأيت موقعك. لدي مشروع أود التحدث معك عنه.",
    formIntro: "تفضّل البريد الإلكتروني؟ اكتب هنا.",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formMessage: "الرسالة",
    phName: "اسمك",
    phEmail: "you@company.com",
    phMessage: "ما الذي تريد بناءه؟",
    send: "أرسل الرسالة",
    sending: "جارٍ الإرسال…",
    sent: "شكراً، تم إرسال رسالتك. سأتواصل معك قريباً.",
    errorGeneric: "حدث خطأ ما.",
  },
  footer: {
    tag: "مهندس برمجيات، الجزائر",
    note: "صُمّم وبُني من الـ backend صعوداً.",
    copy: "© 2026 Amine Aiba",
  },
  controls: {
    toggleTheme: "تبديل السمة",
    changeLanguage: "تغيير اللغة",
    skip: "تخطَّ إلى المحتوى",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { en, fr, ar };

// Languages shown in the switcher, with their native names.
export const languageOptions: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
];

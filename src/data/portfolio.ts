export type ProjectCategory =
  | "All"
  | "AI & ML"
  | "Full-Stack"
  | "Backend"
  | "Mobile";

export interface ProjectMedia {
  type: "image" | "video";
  src: string;
  label: string;
  caption: string;
  aspect?: "landscape" | "portrait";
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, "All">[];
  statusBadge: string;
  statusTone: "live" | "soon" | "video" | "active" | "source";
  scope: "production" | "personal";
  renderFreeTier?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  featured: boolean;
  visualKind:
    | "vshield"
    | "jalflow"
    | "vanyaai"
    | "watchparty"
    | "healthcare"
    | "helphave"
    | "carmechanic"
    | "phytivra";
  coverImage?: string;
  media: ProjectMedia[];
  metrics: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  period?: string;
  location?: string;
  tag: string;
  summary: string;
  bullets: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  icon: "code" | "server" | "layout" | "cpu" | "shield" | "database";
  skills: { name: string; level: string }[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  detail: string;
  imageSrc: string;
  refCode?: string;
}

// Toggle these flags back to true whenever personal contact / GitHub / Resume should be visible again.
export const SHOW_PERSONAL_CONTACT = false;
export const ENABLE_RESUME_DOWNLOAD = false;
export const ENABLE_GITHUB_LINKS = false;

export const PROFILE = {
  monogram: "PM",
  name: "Prabhat Maurya",
  shortName: "Prabhat",
  lastName: "Maurya",
  roleBadge: "DEVELOPER",
  title: "Software Developer · Applied AI Engineer · Published Researcher",
  location: "Ghaziabad / Delhi NCR, India",
  phone: "+91 9555782792",
  email: "prabhatmaurya3239@gmail.com",
  resumeUrl: "/assets/docs/prabhat-maurya-resume.pdf",
  social: {
    github: "https://github.com/Prabhatmaurya3239",
    linkedin: "https://www.linkedin.com/in/prabhat-maurya-9b1830281/",
    email: "mailto:prabhatmaurya3239@gmail.com",
  },
  freelance: {
    label: "Available for Freelance Work",
    headline: "Custom Web, Mobile & AI App Development",
    description:
      "Open for freelance collaborations — from full-stack web platforms and Android/cross-platform mobile apps to scalable Django APIs, Redis/Celery async pipelines, and custom AI agents.",
  },
  bio: "Computer Science undergraduate (2023–2027) at NITRA Technical Campus, Ghaziabad (AKTU) specializing in Python/Django backend engineering, real-time Next.js/Node.js full-stack systems, mobile engineering, and applied AI workflows. Currently bringing two public production platforms (VShield AI & JalFlow RO) to launch, alongside personal full-stack & AI projects, freelance app development, grounded LangGraph architectures, software security work, and a peer-reviewed JIEEE publication.",
  targetRoles: [
    "Python / Django Backend Developer",
    "Full-Stack Software Developer",
    "Applied AI & GenAI Engineer",
    "Software Security Engineer",
  ],
  stats: [
    { value: "02", label: "Public Production Launches" },
    { value: "02×", label: "1st Place Winner" },
    { value: "01", label: "JIEEE Peer-Reviewed Paper" },
    { value: "Top 20", label: "IIT Guwahati Tech Expo" },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "neurosoft",
    role: "Software Security Engineer",
    organization: "Neurosoft",
    tag: "SECURITY & CLOUD",
    summary:
      "Application and infrastructure security coverage spanning web platforms, mobile apps, cloud environments, and engineering pipelines.",
    bullets: [
      "Web and mobile application security monitoring, vulnerability testing, and threat prevention across core product surfaces.",
      "Cross-functional collaboration across cloud infrastructure and developer workflows to identify risks early and harden releases.",
    ],
  },
  {
    id: "skymcm",
    role: "Admin Panel & Vendor Platform Developer",
    organization: "SKYMCM Private Limited",
    organizationUrl: "https://skymcm.com/",
    location: "Travel & Hospitality Tech",
    tag: "PLATFORM ENGINEERING",
    summary:
      "Contributed to core operational systems for SkyMCM: Hotels & Stays — an Indian hotel, resort, villa, and homestay booking platform.",
    bullets: [
      "Built and maintained administrative panel capabilities for centralized operations, property oversight, and platform management.",
      "Developed vendor-side workflows enabling partner hotels and hosts to manage inventory, listings, and booking operations seamlessly.",
    ],
  },
  {
    id: "venura",
    role: "Artificial Intelligence Intern",
    organization: "Venura Tech",
    period: "May 2026 – June 2026",
    location: "AI / Computer Vision",
    tag: "INTERNSHIP",
    summary:
      "Designed and evaluated deep learning computer vision pipelines using transfer learning in Python, TensorFlow, and Keras.",
    bullets: [
      "Achieved ~92% validation accuracy across 10 animal species on 26,000+ images (Animals-10) using a VGG16 transfer-learning pipeline.",
      "Improved generalization and GPU training efficiency via image rescaling, frozen VGG16 feature extraction, and Dropout regularization across 10 epochs.",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech in Computer Science & Engineering",
  institution: "NITRA Technical Campus, Ghaziabad (AKTU, UP)",
  period: "2023 – 2027",
  coursework: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
  ],
};

export const RESEARCH_PAPER = {
  badge: "PEER-REVIEWED PUBLICATION · OPEN ACCESS (CC BY 4.0)",
  title:
    "Bridging Gaps in Plant Disease Detection: A Hybrid Deep Learning Model with Cure Integration and Edge Deployment",
  journal:
    "Journal of Informatics Electrical and Electronics Engineering (JIEEE)",
  volume: "Vol. 07, Issue 02 · S. No. 179 · pp. 1–9",
  publishedDate: "Published Sept 9, 2026",
  timeline: "Received 02/04/2026 · Accepted 06/08/2026 · Presented at ICETA 2026",
  issn: "2582-7006",
  doi: "10.54060/a2zjournals.jieee.179",
  role: "First Author",
  authors:
    "Prabhat Maurya, Naman Uttam, Pratham Kumar Sinha, Saloni Chaturvedi",
  department: "Dept. of Computer Science & Engineering, NITRA Technical Campus, Ghaziabad",
  modelName: "HybridViT-Plant",
  articleUrl: "https://jieee.a2zjournals.com/index.php/ieee/article/view/179",
  pdfDownloadUrl:
    "https://jieee.a2zjournals.com/index.php/ieee/article/download/179/126",
  localPdfUrl: "/assets/research/jieee-hybridvit-plant.pdf",
  highlights: [
    "Proposed HybridViT-Plant combining CNN local texture extraction with Vision Transformer (ViT) global spatial modeling on PlantVillage (54,306 images, 38 classes, 14 crop species).",
    "Paired predictions with a Cure Recommendation Module (CRM) delivering actionable chemical and organic treatment protocols.",
    "Distilled into MobileNetV2 with TensorFlow Lite (TFLite) post-training quantization (~8–10 MB model) for offline Android and Raspberry Pi inference.",
    "Benchmarked against GoogLeNet, VGG-16, EfficientNet-B4, standalone ViT-B/16, and attention-augmented MobileNetV2.",
  ],
  metrics: [
    { label: "Dataset", value: "54,306 Images" },
    { label: "Coverage", value: "38 Classes · 14 Crops" },
    { label: "Edge Size", value: "~8–10 MB TFLite" },
    { label: "License", value: "CC BY 4.0" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "vshield-ai",
    index: "01",
    title: "VShield AI",
    subtitle: "Autonomous Multi-Agent Scam Investigation Platform",
    categoryLabel: "PUBLIC PRODUCTION · AI & FULL-STACK",
    categories: ["AI & ML", "Full-Stack"],
    statusBadge: "Public Launch · Jan 1",
    statusTone: "soon",
    scope: "production",
    summary:
      "AI-powered scam investigation platform analyzing suspicious documents, websites, messages, and company claims through multi-agent LangGraph workflows and forensic audit checks to produce evidence-based risk rulings.",
    highlights: [
      "5-agent Roundtable council (Legitimacy, Risk & Fraud, Evidence Auditor, Consumer Guidance, and Chief Adjudicator Arbiter) reaching consensus rulings with confidence grades.",
      "Automated Evidence Desk executing live DNS email audits, ICANN RDAP / dnspython domain checks, and verifiable audit record tracking.",
      "Integrated workspace featuring chat investigation history, credit wallet & pass system (Chat / Quick / Standard / Deep Check tiers), and Google Sign-In.",
    ],
    tags: ["React", "Django", "LangGraph", "LLM", "Multi-Agent AI"],
    liveUrl: "https://VshieldAI.com",
    liveLabel: "VshieldAI.com",
    featured: true,
    visualKind: "vshield",
    coverImage: "/assets/vshield/login.png",
    metrics: [
      { label: "Council", value: "5 AI Agents" },
      { label: "Launch", value: "1 Jan 2027" },
      { label: "Platform", value: "VshieldAI.com" },
    ],
    media: [
      {
        type: "image",
        src: "/assets/vshield/login.png",
        label: "Auth & Identity",
        caption: "VShield AI v2.0 — Autonomous Trust Platform login with email & Google OAuth.",
        aspect: "landscape",
      },
      {
        type: "image",
        src: "/assets/vshield/arbiter-ruling.png",
        label: "Arbiter Ruling",
        caption: "Final Consensus Ruling synthesizing risk score, confidence grade, and debate rounds.",
        aspect: "landscape",
      },
      {
        type: "image",
        src: "/assets/vshield/multiagent.png",
        label: "The Roundtable",
        caption: "Multi-agent deliberation where specialist analysts cite evidence and cross-examine claims.",
        aspect: "landscape",
      },
      {
        type: "image",
        src: "/assets/vshield/evidence-desk.png",
        label: "Evidence Desk",
        caption: "Live DNS email audit & ICANN RDAP / dnspython domain records with authoritative status.",
        aspect: "landscape",
      },
      {
        type: "image",
        src: "/assets/vshield/chat.png",
        label: "Investigation Chat",
        caption: "Interactive case summary workspace with suggested follow-ups and case history sidebar.",
        aspect: "landscape",
      },
      {
        type: "image",
        src: "/assets/vshield/wallet.png",
        label: "Wallet & Credits",
        caption: "Credit wallet, Starter Pass validity, usage history, and tiered check costs.",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "jalflow-ro",
    index: "02",
    title: "JalFlow RO (v1)",
    subtitle: "Offline-First RO Water Supply Management App",
    categoryLabel: "PUBLIC PRODUCTION · MOBILE & FULL-STACK",
    categories: ["Mobile", "Full-Stack"],
    statusBadge: "Public Launch · Android v1",
    statusTone: "active",
    scope: "production",
    summary:
      "Android app for local RO water suppliers to handle Call/WhatsApp orders, block-wise worker routes, customer khata (daily/weekly/monthly), UPI screenshot OCR verification, and 1-tap WhatsApp bill reminders — without changing their existing phone number or QR.",
    highlights: [
      "Bilingual English & Hindi UI designed for field staff, with live offline-first SQLite caching and automatic Supabase (PostgreSQL) sync indicator.",
      "Kotlin Native Module integrating NotificationListenerService and ML Kit OCR to extract UTR numbers from shared GPay / PhonePe / Paytm payment screenshots.",
      "Complete 20L jar inventory reconciliation across plant stock, van loads, delivered jars, empty pickups, and damaged/lost units.",
    ],
    tags: [
      "React Native",
      "TypeScript",
      "Kotlin",
      "ML Kit OCR",
      "Supabase",
      "SQLite",
      "Firebase",
    ],
    featured: true,
    visualKind: "jalflow",
    metrics: [
      { label: "Languages", value: "EN / हिंदी" },
      { label: "Mode", value: "Offline-First" },
      { label: "Native", value: "Kotlin + OCR" },
    ],
    media: [
      {
        type: "image",
        src: "/assets/jalflow/delivery-route-en.png",
        label: "Delivery Route (EN)",
        caption: "Block, status, and staff filters with live Pending, Delivered, Jars Out, and Collected KPIs.",
        aspect: "portrait",
      },
      {
        type: "image",
        src: "/assets/jalflow/calls-orders-en.jpeg",
        label: "Call Orders (EN)",
        caption: "1-tap order creation from incoming and missed calls plus manual +91 lookup.",
        aspect: "portrait",
      },
      {
        type: "image",
        src: "/assets/jalflow/whatsapp-feed-hi.jpeg",
        label: "WhatsApp & OCR (HI)",
        caption: "Share-to-App UPI payment screenshot OCR verification and 1-tap wa.me replies in Hindi.",
        aspect: "portrait",
      },
      {
        type: "image",
        src: "/assets/jalflow/jar-inventory-en.jpeg",
        label: "Jar Inventory (EN)",
        caption: "Plant, van load, customer balance, and damaged 20L jar reconciliation.",
        aspect: "portrait",
      },
      {
        type: "image",
        src: "/assets/jalflow/jar-stock-hi.jpeg",
        label: "Jar Stock (HI)",
        caption: "Full Hindi localization for stock updates, van dispatch, and damaged jar logging.",
        aspect: "portrait",
      },
    ],
  },
  {
    id: "vanya-ai",
    index: "03",
    title: "VanyaAI",
    subtitle: "Evidence-Grounded AI Wildlife Companion & Voice Guide",
    categoryLabel: "PERSONAL PROJECT · AI & BACKEND",
    categories: ["AI & ML", "Backend"],
    statusBadge: "Personal · Live Demo",
    statusTone: "live",
    scope: "personal",
    renderFreeTier: true,
    summary:
      "Cyclic LangGraph StateGraph wildlife agent grounded against live GBIF Species and MediaWiki APIs, paired with bilingual English/Hindi voice Q&A and hardened Razorpay wallet payments.",
    highlights: [
      "Eliminated species hallucinations using strict API timeouts, duplicate-call guards, and hard recursion limits over GBIF & MediaWiki.",
      "Built hands-free bilingual wildlife discovery (English & Hindi voice Q&A) combining Vision Model species extraction with Web Speech API.",
      "Secured Razorpay credit wallet payments against duplicate webhooks and race conditions via HMAC-SHA256 verification and atomic DB locking (186 automated tests).",
    ],
    tags: [
      "Python",
      "Django 5+",
      "LangGraph",
      "Vision Model",
      "PostgreSQL",
      "Razorpay",
    ],
    githubUrl: "https://github.com/Prabhatmaurya3239/VanyaAI",
    liveUrl: "https://vanyaai.onrender.com/",
    liveLabel: "Live Demo",
    featured: true,
    visualKind: "vanyaai",
    coverImage: "/assets/vanyaai/home.jpg",
    metrics: [
      { label: "Tests", value: "186 Passing" },
      { label: "Voice", value: "EN / Hindi" },
      { label: "Hosting", value: "Render Free" },
    ],
    media: [
      {
        type: "image",
        src: "/assets/vanyaai/home.jpg",
        label: "Landing Page",
        caption: "VanyaAI home experience introducing GBIF-verified wildlife identification & bilingual voice Q&A.",
        aspect: "landscape",
      },
      {
        type: "image",
        src: "/assets/vanyaai/species-guide.jpg",
        label: "Species Guide",
        caption: "Verified biological record (Indian Peafowl — Pavo cristatus) paired with interactive VanyaAI voice guide.",
        aspect: "landscape",
      },
      {
        type: "image",
        src: "/assets/vanyaai/admin-console.png",
        label: "Admin Console",
        caption: "Custom VanyaAI Management Console for users, wallet balances, identifications, and payment oversight.",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "youtube-watch-party",
    index: "04",
    title: "YouTube Watch Party",
    subtitle: "Real-Time Synchronized Streaming Platform",
    categoryLabel: "PERSONAL PROJECT · FULL-STACK",
    categories: ["Full-Stack"],
    statusBadge: "Personal · Live Demo",
    statusTone: "live",
    scope: "personal",
    renderFreeTier: true,
    summary:
      "Unified Next.js SSR and Socket.io WebSocket platform inside a single-port Express server delivering sub-1.5s multi-viewer video synchronization and role-based playback control.",
    highlights: [
      "Eliminated cross-server latency and deployment friction with O(1) in-memory room lookup backed by async MongoDB persistence.",
      "Synchronized play, pause, seek, and queue switching within 1.5 seconds via automatic client drift correction.",
      "Implemented Role-Based Access Control across Host, Moderator, and Participant roles with responsive Framer Motion UI.",
    ],
    tags: [
      "Next.js",
      "React",
      "Node.js",
      "Socket.io",
      "MongoDB",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/Prabhatmaurya3239/WatchParty",
    liveUrl: "https://watchparty-96e5.onrender.com/",
    liveLabel: "Live Demo",
    featured: true,
    visualKind: "watchparty",
    coverImage: "/assets/watchparty/home.jpg",
    metrics: [
      { label: "Sync Drift", value: "< 1.5s" },
      { label: "Lookup", value: "O(1) Rooms" },
      { label: "Hosting", value: "Render Free" },
    ],
    media: [
      {
        type: "image",
        src: "/assets/watchparty/home.jpg",
        label: "Landing Page",
        caption: "Real-time WatchParty streaming lobby with room creation, instant room-code join, and interactive 3D hero.",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "healthcare-backend",
    index: "05",
    title: "Healthcare Backend API",
    subtitle: "Multi-Tenant Clinical REST System",
    categoryLabel: "PERSONAL PROJECT · BACKEND & VIDEO DEMO",
    categories: ["Backend"],
    statusBadge: "Personal · Video Demo",
    statusTone: "video",
    scope: "personal",
    summary:
      "Production-grade 4-app Django REST clinical API protecting patient records via stateless JWT authentication, strict user-scoped ORM isolation, and anti-IDOR 404 responses.",
    highlights: [
      "Architected 4 modular apps (accounts, patients, doctors, mappings) on PostgreSQL 16 with stateless SimpleJWT authentication.",
      "Prevented cross-tenant leaks through user-scoped ORM querysets, anti-IDOR 404 responses, and DB-level uniqueness constraints.",
      "Verified end-to-end across 32 automated API tests and a recorded Postman walkthrough demo.",
    ],
    tags: [
      "Python",
      "Django 5",
      "DRF",
      "PostgreSQL 16",
      "SimpleJWT",
      "Postman",
    ],
    githubUrl: "https://github.com/Prabhatmaurya3239/healthcare-backend-api",
    featured: true,
    visualKind: "healthcare",
    metrics: [
      { label: "API Tests", value: "32 Automated" },
      { label: "Apps", value: "4 Modular" },
      { label: "Demo", value: "Postman Video" },
    ],
    media: [
      {
        type: "video",
        src: "/assets/healthcare/api-test-demo.mp4",
        label: "Postman API Walkthrough",
        caption: "End-to-end recorded demo verifying JWT auth, CRUD workflows, uniqueness constraints, and anti-IDOR protection.",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "helphave",
    index: "06",
    title: "HelpHave",
    subtitle: "Community Help & Circular Sharing Platform",
    categoryLabel: "PERSONAL PROJECT · FULL-STACK & BACKEND",
    categories: ["Full-Stack", "Backend"],
    statusBadge: "Personal · Live Demo",
    statusTone: "live",
    scope: "personal",
    renderFreeTier: true,
    summary:
      "Modular 6-app community marketplace supporting 7 sharing categories, keyword/location search, exchange tracking (~2 kg CO₂ saved per exchange), and real-time post-scoped chat.",
    highlights: [
      "Designed full Pending-to-Completed exchange lifecycle estimating ~2 kg CO₂ saved per circular reuse exchange.",
      "Delivered post-scoped real-time chat with XSS-safe rendering and strict owner-only mutation permissions.",
      "Packaged automated integration tests and reproducible deployment via Render Blueprint (Gunicorn + WhiteNoise).",
    ],
    tags: [
      "Python 3.12",
      "Django 4.2",
      "PostgreSQL",
      "JavaScript",
      "Bootstrap 5.3",
      "Render",
    ],
    githubUrl: "https://github.com/Prabhatmaurya3239/HelpHave",
    liveUrl: "https://helphave.onrender.com/",
    liveLabel: "Live Demo",
    featured: true,
    visualKind: "helphave",
    coverImage: "/assets/helphave/home.jpg",
    metrics: [
      { label: "Modules", value: "6 Django Apps" },
      { label: "Impact", value: "~2 kg CO₂/swap" },
      { label: "Hosting", value: "Render Free" },
    ],
    media: [
      {
        type: "image",
        src: "/assets/helphave/home.jpg",
        label: "Landing Page",
        caption: "HelpHave neighborhood sharing platform featuring live community stats, demo account access, and CO₂ tracker.",
        aspect: "landscape",
      },
    ],
  },
  {
    id: "ai-car-mechanic",
    index: "07",
    title: "AI Car Mechanic Chatbot",
    subtitle: "Multimodal Diagnostic & Booking Platform",
    categoryLabel: "PERSONAL PROJECT · FULL-STACK & AI",
    categories: ["AI & ML", "Full-Stack"],
    statusBadge: "Personal · Source",
    statusTone: "source",
    scope: "personal",
    summary:
      "React 19 + 7-endpoint Django REST automotive diagnostic app with multimodal uploads (image, audio, video up to 25 MB) and a resilient 3-tier AI failover chain.",
    highlights: [
      "Engineered a 3-tier failover diagnostic engine (Primary LLM → Secondary LLM → deterministic automotive rules) for uninterrupted reliability.",
      "Supported symptom follow-up flows, structured severity reports, session history, and mechanic appointment booking.",
      "Validated API contracts and failure recovery with 14 automated tests.",
    ],
    tags: [
      "React 19",
      "Vite",
      "Django 5.1",
      "DRF",
      "LLM",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/Prabhatmaurya3239/AI-Car-Mechanic-Chatbot",
    featured: true,
    visualKind: "carmechanic",
    coverImage: "/assets/carmechanic/cover.jpg",
    metrics: [
      { label: "Failover", value: "3-Tier AI" },
      { label: "Uploads", value: "25 MB Media" },
      { label: "Tests", value: "14 Automated" },
    ],
    media: [],
  },
  {
    id: "phytivra-ai",
    index: "08",
    title: "Phytivra-AI",
    subtitle: "Crop Disease Detection & Treatment Platform",
    categoryLabel: "PERSONAL PROJECT · AI, FLUTTER & DJANGO",
    categories: ["AI & ML", "Mobile", "Backend"],
    statusBadge: "Personal · Team Lead",
    statusTone: "source",
    scope: "personal",
    summary:
      "Cross-platform Flutter + Django + Agentic AI crop diagnostics solution with bilingual English/Hindi guidance, low-confidence follow-up questions, and treatment recommendations.",
    highlights: [
      "Served as Team Lead (ML & Backend), bridging deep learning classification models with DRF APIs and PostgreSQL.",
      "Built bilingual English/Hindi advisory flow with smart low-confidence clarifying questions for farmers.",
      "Delivered pesticide and organic cure protocols backed by 11 automated backend tests.",
    ],
    tags: ["Flutter", "Django", "DRF", "PostgreSQL", "TensorFlow", "Agentic AI"],
    githubUrl: "https://github.com/Prabhatmaurya3239/Phytivra-AI",
    featured: true,
    visualKind: "phytivra",
    coverImage: "/assets/phytivra/cover.jpg",
    metrics: [
      { label: "Role", value: "Team Lead" },
      { label: "Language", value: "EN / Hindi" },
      { label: "Tests", value: "11 Backend" },
    ],
    media: [],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    title: "ChaiFund",
    category: "FULL-STACK · NEXT.JS 14",
    description:
      "Creator crowdfunding platform with Next.js 14, React 18, NextAuth (GitHub OAuth), MongoDB/Mongoose, Razorpay payments, and Tailwind CSS.",
    url: "https://github.com/Prabhatmaurya3239/ChaiFund",
  },
  {
    title: "Animal Species Prediction (VGG16)",
    category: "COMPUTER VISION · TENSORFLOW",
    description:
      "Deep learning transfer-learning classifier trained on Kaggle Animals-10 (26,000+ images, 10 species) achieving ~92% validation accuracy.",
    url: "https://github.com/Prabhatmaurya3239/Animal-Species-Prediction-VGG16",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    icon: "code",
    skills: [
      { name: "Python", level: "Advanced" },
      { name: "JavaScript / TypeScript", level: "Proficient" },
      { name: "Java", level: "Proficient" },
      { name: "C++ / C", level: "Proficient" },
      { name: "SQL", level: "Advanced" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "server",
    skills: [
      { name: "Django & DRF", level: "Advanced" },
      { name: "Redis & Celery Workers", level: "Proficient" },
      { name: "Node.js & Express.js", level: "Proficient" },
      { name: "Socket.io (WebSockets)", level: "Proficient" },
      { name: "REST APIs & SimpleJWT", level: "Advanced" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    icon: "layout",
    skills: [
      { name: "Next.js (App Router)", level: "Proficient" },
      { name: "React & React 19", level: "Proficient" },
      { name: "React Native & Kotlin", level: "Working" },
      { name: "Flutter (Provider)", level: "Working" },
      { name: "Tailwind CSS & Bootstrap", level: "Advanced" },
    ],
  },
  {
    id: "ai",
    title: "Applied AI & ML",
    icon: "cpu",
    skills: [
      { name: "LangGraph Multi-Agent", level: "Advanced" },
      { name: "LLM & Vision Model APIs", level: "Advanced" },
      { name: "TensorFlow & Keras", level: "Proficient" },
      { name: "VGG16 / ViT / MobileNetV2", level: "Proficient" },
      { name: "TFLite & ML Kit OCR", level: "Working" },
    ],
  },
  {
    id: "security-cloud",
    title: "Security & Cloud",
    icon: "shield",
    skills: [
      { name: "App & Web Security Testing", level: "Proficient" },
      { name: "Anti-IDOR / HMAC / XSS", level: "Advanced" },
      { name: "Docker & Containerization", level: "Proficient" },
      { name: "AWS & Render Blueprint", level: "Proficient" },
      { name: "Firebase (FCM/Crashlytics)", level: "Working" },
    ],
  },
  {
    id: "databases",
    title: "Databases & CS Core",
    icon: "database",
    skills: [
      { name: "PostgreSQL & Supabase", level: "Advanced" },
      { name: "MongoDB & Mongoose", level: "Proficient" },
      { name: "MySQL & SQLite", level: "Proficient" },
      { name: "Automated Testing", level: "Advanced" },
      { name: "DSA, OOP, DBMS, OS", level: "Advanced" },
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    rank: "TOP 20",
    title: "Finalist — Tech Expo at IIT Guwahati",
    detail: "Selected among Top 20 teams out of 100,000+ participants nationwide.",
    year: "NATIONAL",
  },
  {
    rank: "1ST",
    title: "1st Position — HackGenNitra Hackathon",
    detail:
      "Led engineering team to 1st place for AI Based Crop Disease Detection System.",
    year: "SEPT 2025",
  },
  {
    rank: "1ST",
    title: "1st Position — Coding Extravaganza 2.0",
    detail:
      "Secured 1st place in competitive algorithmic problem-solving contest (Codsoc'25).",
    year: "APR 2025",
  },
];

export const CERTIFICATIONS = [
  { name: "Python for Data Science", issuer: "NPTEL", year: "2025" },
  { name: "Programming in Java", issuer: "NPTEL", year: "2024" },
  { name: "Programming in C & Intro to C", issuer: "NPTEL", year: "2024" },
  { name: "AI & ML Internship", issuer: "Venura Tech", year: "2026" },
  { name: "ICETA 2026 Paper Presenter", issuer: "NITRA / AKTU", year: "2026" },
  { name: "CCPA Certification", issuer: "Verified Credential", year: "2026" },
];

export const CERTIFICATE_GALLERY: CertificateItem[] = [
  {
    id: "hackgennitra",
    title: "HackGenNitra 1.0 — 1st Position",
    issuer: "NITRA Technical Campus, Ghaziabad",
    date: "20 Sept 2025",
    detail: '1st Position for "AI Based Crop Disease Detection System"',
    imageSrc: "/assets/certificates/hackgennitra-1st.jpg",
  },
  {
    id: "extravaganza",
    title: "Coding Extravaganza 2.0 — 1st Position",
    issuer: "Codsoc'25 · Dept. of CSE & CSE(AI&ML)",
    date: "18 April 2025",
    detail: "1st Position in competitive algorithmic problem-solving contest",
    imageSrc: "/assets/certificates/coding-extravaganza-1st.jpg",
  },
  {
    id: "venura-internship",
    title: "AI & ML Internship — Certificate",
    issuer: "Venura Tech (Learn · Build · Launch)",
    date: "01 May 2026 – 30 June 2026 · Issued 11 July 2026",
    detail:
      "Awarded to Prabhat Maurya for completing Artificial Intelligence & Machine Learning with Python (Python, ML, Deep Learning, Data Analysis & AI Model Training).",
    imageSrc: "/assets/certificates/venura-ai-internship.jpg",
    refCode: "VEN/INC/AI/26/174",
  },
  {
    id: "iceta-2026",
    title: "ICETA 2026 — Research Paper Presentation",
    issuer: "NITRA Technical Campus · Sponsored by AKTU",
    date: "17–18 July 2026",
    detail:
      'Presented "Bridging Gaps in Plant Disease Detection: HybridViT-Plant"',
    imageSrc: "/assets/certificates/iceta-2026-paper.jpg",
    refCode: "NTC/ICETA/2026/T012",
  },
];

export interface ProjectItem {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  role: string;
  url?: string;
  displayUrl?: string;
  category: 'Enterprise' | 'Web3' | 'AI & OCR' | 'Full-Stack';
  categories: Array<'Enterprise' | 'Web3' | 'AI & OCR' | 'Full-Stack'>;
  metricLabel: string;
  metricValue: number; // 0-100 bar height scale for visual chart
  statSummary: string;
  stack: string[];
  highlights: string[];
}

export interface ExperienceSubRole {
  id: string;
  shortcut: string;
  project: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  title: string;
  period: string;
  subRoles: ExperienceSubRole[];
}

export interface SkillGroup {
  id: string;
  label: string;
  shortLabel: string;
  proficiency: number; // 0-100 for bar chart telemetry
  highlight?: boolean;
  skills: string[];
}

export interface CertificationItem {
  year: string;
  title: string;
  issuer: string;
}

export const PROFILE = {
  fullName: 'Muhammad Gifar Zaini',
  firstName: 'GIFAR',
  role: 'Full-Stack Developer',
  tagline: 'API, Integration & Web3',
  email: 'gifarz06@gmail.com',
  location: 'Banjar, West Java, Indonesia',
  shortLocation: 'Banjar, West Java',
  githubUrl: 'https://github.com/gifarz',
  githubHandle: 'github.com/gifarz',
  yearsExperience: '5+ yrs',
  summary:
    'Full-stack developer with 5+ years of experience in Information Technology, focused on building APIs and integration services (Node.js, webMethods) and web interfaces (React, Next.js, Angular, Vue). Lead developer of CompliFi, a multi-tenant Indonesian document-compliance platform covering e-Meterai, digital signature and e-Faktur through Peruri, with hands-on delivery across the stack: DDD-structured backend, message queues and schedulers, API gateway management, a Python OCR microservice, and an AI agent with human-confirmed actions. Also builds Web3 products (multi-chain payments, wallet login, OAuth for AI assistants). Comfortable picking up any language a project needs.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'complifi',
    name: 'CompliFi',
    shortName: 'CompliFi',
    subtitle: 'Multi-Tenant Document Compliance Platform',
    role: 'Lead Developer',
    url: 'https://complifi.xyz',
    displayUrl: 'complifi.xyz',
    category: 'Enterprise',
    categories: ['Enterprise', 'AI & OCR', 'Full-Stack'],
    metricLabel: '20+ modules · 40+ models',
    metricValue: 96,
    statSummary: '15+ cron jobs · RabbitMQ · BFF proxy',
    stack: [
      'Node.js',
      'Express',
      'Sequelize',
      'PostgreSQL',
      'RabbitMQ',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Kong Gateway',
      'PM2',
    ],
    highlights: [
      'Backend: designed a DDD-layered Express API (repository / service / controller) spanning 20+ domain modules and 40+ Sequelize models, orchestrating Peruri e-Meterai stamping, digital signature and e-Faktur Pajak issuance with a central audit trail (before/after change history).',
      'Async processing: RabbitMQ-backed stamping and faktur transactions, plus 15+ database-configurable Bree cron jobs (failed-transaction retry, archival, balance notifications, e-Faktur pull / status sync / token refresh, SAP push).',
      'Multi-tenancy & access: organizations with quotas, role and menu-level permissions, system (API) accounts; integration credentials (Peruri, Faktur, Kong) stored in DB and cache-invalidated so they change from the dashboard without redeploying.',
      'Frontend: Next.js App Router console with a Backend-for-Frontend proxy so API keys never reach the browser (httpOnly session cookie); single/bulk stamping, PDF stamp & signature positioning, analytics dashboards, and Kong management.',
      'AI agent: streaming tool-calling chat assistant acting under the logged-in user’s permissions; bulk stamping and e-Faktur batches are only submitted after a human confirms via a one-time token.',
    ],
  },
  {
    id: 'wyntrax',
    name: 'Wyntrax',
    shortName: 'Wyntrax',
    subtitle: 'Web3 Creator Monetization Platform',
    role: 'Full-Stack',
    url: 'https://wyntrax.xyz',
    displayUrl: 'wyntrax.xyz',
    category: 'Web3',
    categories: ['Web3', 'AI & OCR', 'Full-Stack'],
    metricLabel: '115 API routes · 6 chains',
    metricValue: 92,
    statSummary: '40+ models · OAuth 2.0 + PKCE MCP',
    stack: [
      'Next.js',
      'TypeScript',
      'Prisma',
      'Solana',
      'EVM (wagmi / viem)',
      'Privy',
      'Zustand',
    ],
    highlights: [
      'Built donations, product sales, memberships/subscriptions, giveaways, goals, gated posts and notifications across Ethereum, Base, Solana, Arc, Monad and Robinhood with 115 API route handlers and 40+ data models.',
      'Server-side on-chain payment verification: expected amount and payout addresses come from server records, never client input, with exchange-rate oracle tolerance, Telegram alerts, wallet-signature login with nonces, and unit tests for both.',
      'Exposed MCP endpoints secured with OAuth 2.0 + PKCE so AI assistants can act with user-approved wallet requests; added an in-app AI agent whose write actions require a signed, short-lived confirmation token.',
      'Built an admin/team console (RBAC, activity log, pricing and plan configuration, featured content) and cron jobs for subscription lifecycle with Discord and Telegram integrations.',
    ],
  },
  {
    id: 'complifi-ocr',
    name: 'CompliFi OCR Service',
    shortName: 'OCR',
    subtitle: 'Document Extraction Microservice',
    role: 'Python, FastAPI',
    category: 'AI & OCR',
    categories: ['AI & OCR', 'Enterprise'],
    metricLabel: 'KTP & Faktur Pajak OCR',
    metricValue: 74,
    statSummary: '2-pass NIK reconciliation · E2E tested',
    stack: [
      'Python',
      'FastAPI',
      'Tesseract',
      'OpenCV',
      'PyMuPDF',
      'Docker',
      'PM2 / systemd',
    ],
    highlights: [
      'Built a standalone, API-key-protected service exposing KTP (Indonesian ID) extraction, Faktur Pajak header and line-item extraction, document date/amount candidate extraction, and signature-placement lookup over HTTP.',
      'KTP pipeline includes card detection and cropping, image-quality assessment (blur, lighting, glare), and a second digits-only OCR pass on the NIK region to reconcile the ID number; covered by end-to-end tests against sample images.',
    ],
  },
  {
    id: 'narrax',
    name: 'Narrax',
    shortName: 'Narrax',
    subtitle: 'Solana Narrative & Smart-Money Research Workspace',
    role: 'Full-Stack',
    url: 'https://narrax.fun',
    displayUrl: 'narrax.fun',
    category: 'Web3',
    categories: ['Web3', 'Full-Stack'],
    metricLabel: 'Evidence-first · BullMQ',
    metricValue: 82,
    statSummary: 'Non-custodial swaps · PRO briefings',
    stack: [
      'Next.js',
      'TypeScript',
      'Fastify',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'BullMQ',
      'Docker',
      'Solana',
    ],
    highlights: [
      'Built a workspace that tracks emerging social narratives, links them to Solana tokens and studies early-buyer wallets, with radar, alerts, analytics and PRO daily briefings.',
      'Evidence-first signals published only when required data is fresh; missing or stale data shows as unknown. Background jobs run on Redis / BullMQ workers.',
      'Non-custodial: automation is dry-run only; manual mainnet swaps are prepared unsigned and signed in the user’s own wallet.',
    ],
  },
  {
    id: 'kong-admin',
    name: 'Kong Admin UI',
    shortName: 'Kong UI',
    subtitle: 'API Gateway Control Plane',
    role: 'Full-Stack',
    category: 'Enterprise',
    categories: ['Enterprise', 'Full-Stack'],
    metricLabel: '4-level RBAC · p99 alerts',
    metricValue: 78,
    statSummary: 'Full audit log · SSH-tunnel tutorial',
    stack: ['Next.js 14', 'TypeScript', 'Prisma', 'PostgreSQL', 'Recharts'],
    highlights: [
      'Built a management console over Kong’s Admin API for Services, Routes, Consumers, Plugins and Upstreams, with four-level RBAC (Super Admin, Admin, Editor, Viewer) and a full audit log.',
      'Added request logging and analytics, plus alert rules on error rate, p99 latency and request volume, with saved searches; documented with an end-to-end tutorial for exposing an SSH-tunnelled internal API.',
    ],
  },
  {
    id: 'padel-pbpi',
    name: 'Padel Competition Platform',
    shortName: 'PBPI',
    subtitle: 'Tournament & Rating Engine — PBPI Garut',
    role: 'Full-Stack',
    category: 'Full-Stack',
    categories: ['Full-Stack'],
    metricLabel: 'Serializable TX · Brackets',
    metricValue: 70,
    statSummary: '4 roles · Auto-seeding & byes',
    stack: ['Next.js 15', 'TypeScript', 'Prisma', 'NextAuth', 'Tailwind CSS'],
    highlights: [
      'Built athlete, trainer, referee and admin roles with route protection, player search, rankings with rating trends, match challenge/score entry, and admin result verification and correction.',
      'Rating updates run inside Serializable database transactions to prevent conflicting verifications; wrote a single-elimination bracket generator with rating-based seeding, automatic byes and winner advancement; competition registration checks rating requirements and quota/waiting list.',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'PT. Sigma Cipta Caraka',
    location: 'Tangerang, Indonesia',
    title: 'Information Technology Consultant / Developer',
    period: 'Jul 2020 – Present',
    subRoles: [
      {
        id: 'peruri-ca',
        shortcut: '⌘1',
        project: 'Digital Signature & Digital Certificate — PERURI',
        role: 'webMethods Developer',
        period: 'May 2022 – Present',
        summary:
          'Write PostgreSQL queries; develop and enhance Java functions and flow services; test and debug services integrated with Certificate Authority (CA) issuance and document signing systems; build schedulers on Software AG webMethods; expose APIs through SOA and API Gateway for internet access.',
        stack: ['Software AG webMethods', 'Java', 'PostgreSQL', 'SOA', 'API Gateway'],
      },
      {
        id: 'telkomsel-pro',
        shortcut: '⌘2',
        project: 'Postpaid Reflex Ordering (PRO) — Telkomsel',
        role: 'L2 Support',
        period: 'May 2021 – May 2022',
        summary:
          'Analysed and resolved requested cases and production tickets using Oracle Database, Oracle Service Bus, and SoapUI.',
        stack: ['Oracle Database', 'Oracle Service Bus', 'SoapUI'],
      },
      {
        id: 'peruri-emeterai',
        shortcut: '⌘3',
        project: 'E-Meterai — PERURI',
        role: 'Integrator',
        period: 'Dec 2020 – May 2021',
        summary:
          'Built and integrated APIs wrapping PERURI e-Meterai services using Express.js.',
        stack: ['Express.js', 'Node.js', 'REST API'],
      },
      {
        id: 'ekabinet',
        shortcut: '⌘4',
        project: 'E-Kabinet',
        role: 'Frontend Developer',
        period: 'Jul 2020 – Dec 2020',
        summary:
          'Built the Content Management System UI in Angular 8 with role-based access control for each user role.',
        stack: ['Angular 8', 'TypeScript', 'RBAC'],
      },
    ],
  },
  {
    company: 'PT. Kreasi Digital Indo Utama',
    location: 'Bandung, Indonesia',
    title: 'Full-Stack Web Developer',
    period: 'Feb 2020 – Apr 2020',
    subRoles: [
      {
        id: 'baresto',
        shortcut: '⌘5',
        project: 'Baresto V.1 — Point of Sales',
        role: 'Full-Stack Web Developer',
        period: 'Feb 2020 – Apr 2020',
        summary:
          'Developed the Point of Sales application Baresto V.1 using CodeIgniter and jQuery with an animated, easier-to-use interface. Tested and debugged on-site in the restaurant and trained staff on the application flow.',
        stack: ['CodeIgniter', 'PHP', 'jQuery', 'MySQL'],
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    label: 'Backend & Integration',
    shortLabel: 'API',
    proficiency: 96,
    highlight: true,
    skills: [
      'Node.js',
      'Express.js',
      'Fastify',
      'webMethods (Software AG)',
      'Java',
      'Python (FastAPI)',
      'REST',
      'SOAP/SOA',
      'RabbitMQ',
      'BullMQ',
      'Bree job scheduler',
      'Swagger/OpenAPI',
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'UI',
    proficiency: 90,
    skills: [
      'React',
      'Next.js (App Router)',
      'TypeScript',
      'Angular',
      'Vue',
      'Tailwind CSS',
      'jQuery',
    ],
  },
  {
    id: 'databases',
    label: 'Databases & ORM',
    shortLabel: 'DB',
    proficiency: 88,
    skills: ['PostgreSQL', 'Redis', 'Oracle', 'MySQL', 'Sequelize', 'Prisma'],
  },
  {
    id: 'security',
    label: 'API Gateway, Auth & Security',
    shortLabel: 'SEC',
    proficiency: 92,
    skills: [
      'Kong Gateway (Admin API)',
      'RBAC',
      'Session / BFF-proxy',
      'OAuth 2.0 + PKCE',
      'NextAuth',
      'bcrypt',
    ],
  },
  {
    id: 'web3-ai',
    label: 'Web3 & AI',
    shortLabel: 'W3/AI',
    proficiency: 86,
    skills: [
      'Solana',
      'EVM (wagmi / viem)',
      'Privy',
      'Wallet-signature login',
      'On-chain verification',
      'LLM tool-calling agents',
      'MCP',
      'OCR (Tesseract, OpenCV, PyMuPDF)',
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Quality',
    shortLabel: 'OPS',
    proficiency: 80,
    skills: ['PM2', 'Docker / Docker Compose', 'Git (conventional commits)'],
  },
];

export const EDUCATION = {
  institution: 'Universitas Padjadjaran',
  location: 'Sumedang, Indonesia',
  degree: 'Bachelor Degree in Geophysics',
  gpa: '3.08 / 4.00',
  period: 'Jul 2015 – Aug 2019',
};

export const CERTIFICATIONS: CertificationItem[] = [
  { year: '2023', title: 'Learning Basic DevOps', issuer: 'Dicoding' },
  {
    year: '2022',
    title: 'Certified webMethods Integration Associate',
    issuer: 'Software AG',
  },
  {
    year: '2022',
    title: 'AWS Academy Cloud Developing',
    issuer: 'AWS Academy Graduate',
  },
  {
    year: '2022',
    title: 'Create Web Application with React.js',
    issuer: 'Dicoding',
  },
  {
    year: '2022',
    title: 'MySQL (Intermediate) & REST API (Intermediate)',
    issuer: 'HackerRank',
  },
  {
    year: '2019',
    title: 'Full-Stack Bootcamp (Express.js & React.js)',
    issuer: 'Techpolitan',
  },
];

export const ORGANISATION = {
  name: 'PEDRA',
  location: 'Sumedang, Indonesia',
  role: 'Media Information',
  period: 'Aug 2017 – Aug 2018',
  description:
    'Designed posters and articles for the organisation’s Instagram and website, built its website with WordPress, and documented events and programs.',
};

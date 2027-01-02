export interface InteractiveState {
  id: string;
  label: string;
  input: string;
  modelAction: string;
  systemOutcome: string;
  tag: 'verified' | 'blocked' | 'review' | 'unrun';
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  date: string;
  roleLabel: string;
  tagline: string;
  recognition?: string;
  highlights: string[];
  stack: string[];
  proofLine: string;
  limitation: string;
  githubUrl: string;
  liveUrl?: string;
  videoUrl?: string;
  interactivePrompt: string;
  states: InteractiveState[];
  specSnippet?: {
    caption: string;
    code: string;
  };
}

export interface OpenSourceItem {
  id: string;
  repo: string;
  org: string;
  status: string;
  statusTone: 'active' | 'onboarding';
  description: string;
  detail: string;
  url: string;
  linkLabel: string;
}

export interface AchievementItem {
  rank: string;
  event: string;
  scale: string;
  project: string;
  projectId: string;
}

export interface LeadershipItem {
  role: string;
  period: string;
  context: string;
  impact: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const OWNER = {
  name: 'Omkar Dhakane',
  brand: 'omkar.dev',
  handle: 'OmkarD09',
  location: 'Navi Mumbai, India',
  email: 'omkardhakane09@gmail.com',
  githubUrl: 'https://github.com/OmkarD09',
  linkedinUrl: 'https://linkedin.com/in/omkardhakane',
  xUrl: 'https://x.com/OmkarD09',
  instagramUrl: 'https://www.instagram.com/heyrakmo/',
  instagramHandle: 'heyrakmo',
  publicReposCount: 34,
  verifiedDate: 'January 2027',
  heroSummary:
    'Computer Engineering student in Mumbai building full-stack platforms, deterministic AI pipelines, and developer tooling.',
} as const;

export const EDUCATION = {
  school: 'MGM’s College of Engineering and Technology',
  university: 'University of Mumbai',
  location: 'Navi Mumbai, MH, India',
  degree: 'Bachelor of Engineering in Computer Engineering',
  cgpa: '8.2 / 10',
  period: 'Aug. 2024 to Expected May 2028',
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'DBMS',
    'Computer Networks',
    'Object-Oriented Programming',
    'Software Engineering',
  ],
} as const;

/**
 * Each project appears ONCE on the site inside the unified WorkShowcase.
 * All bullets, dates, ranks, stacks, links, and states come directly from
 * Omkar's resumes and public GitHub READMEs verified 2026-12-26.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'swasthyavaani',
    title: 'SwasthyaVaani',
    date: 'Aug. to Sep. 2026',
    roleLabel: 'Team of 6 · Backend, orchestration & integration',
    tagline: 'Multilingual AI clinical intake pipeline converting voice and text into structured doctor-ready histories.',
    recognition: '5th Place, SIH Internal Hackathon 2026 (80+ teams)',
    highlights: [
      'Engineered a FastAPI AI orchestration pipeline driving adaptive pre-consultation questioning across 13 Indic UI languages.',
      'Integrated Sarvam speech-to-text, medical OCR, and pgvector RAG with a Groq-to-Gemini LLM fallback router.',
      'Implemented structured ClinicalState extraction, AYUSH Dashavidha Pariksha, ABDM/FHIR R4 exports, and red-flag checks.',
    ],
    stack: ['Python 3.12', 'FastAPI', 'React 19', 'pgvector RAG', 'Sarvam AI', 'Groq', 'Gemini', 'OCR', 'SQLite'],
    proofLine: '180+ backend tests across 50+ files · Live demo & YouTube walkthrough',
    limitation: 'Pre-consultation prototype (not diagnosis); ABDM runs in sandbox/simulation mode; no license file committed yet.',
    githubUrl: 'https://github.com/OmkarD09/SwasthyaVaani',
    liveUrl: 'https://swasthya-vaani-azure.vercel.app',
    videoUrl: 'https://youtu.be/SzdWJoTa6Is',
    interactivePrompt: 'Inspect ClinicalState handling',
    states: [
      {
        id: 'specific',
        label: 'Exact Duration',
        input: 'Patient reports exact onset duration and severity for one symptom.',
        modelAction: 'Proposes structured clinical state update with provenance.',
        systemOutcome: 'KNOWN_WITH_VALUE',
        tag: 'verified',
        detail: 'Queued cleanly for physician review on the realtime dashboard.',
      },
      {
        id: 'broad-yes',
        label: 'Broad “Yes”',
        input: 'Patient replies “yes” to a multi-part follow-up question.',
        modelAction: 'Flags multiple unconfirmed propositions inside one reply.',
        systemOutcome: 'AMBIGUOUS',
        tag: 'review',
        detail: 'Avoids marking every symptom confirmed without targeted clarification.',
      },
      {
        id: 'missing',
        label: 'Unasked Allergy',
        input: 'Allergy dimension has not been collected yet during intake.',
        modelAction: 'Emits no allergy claim.',
        systemOutcome: 'UNKNOWN',
        tag: 'unrun',
        detail: 'Missing information stays explicitly UNKNOWN instead of “none”.',
      },
      {
        id: 'cardiac',
        label: 'Chest Pain Signal',
        input: 'Patient describes cardiac warning terms (incl. Hindi vernacular).',
        modelAction: 'Symptom parsed into ClinicalState record.',
        systemOutcome: 'RED FLAG · RF-CP-001',
        tag: 'blocked',
        detail: 'Deterministic safety rules escalate priority regardless of LLM wording.',
      },
    ],
  },
  {
    id: 'docket',
    title: 'Docket',
    date: '2026',
    roleLabel: 'Original repository · MIT License',
    tagline: 'Evidence-backed PayPal dispute reconciliation with deterministic policy refusal and a SHA-256 audit chain.',
    recognition: 'PayPal AI Hackathon 2026',
    highlights: [
      'Connected directly to PayPal Disputes REST v1 and Orders v2 APIs to reconcile dispute claims, orders, and tracking.',
      'Combined Gemini 2.5 Flash semantic extraction with 12 invariant policy guardrails and prompt-injection checks.',
      'Implemented human approval gates, single-use signed nonces, and a SHA-256 backward hash-chained SQLite WAL audit ledger.',
    ],
    stack: ['Python', 'FastAPI 1.0', 'Pydantic v2', 'React 19', 'TypeScript', 'AG Grid v36', 'SQLite (WAL)', 'Gemini 2.5 Flash'],
    proofLine: '340 pytest tests passing · 20 adversarial scenarios · Live Vercel demo',
    limitation: 'Supporting order/carrier fixtures linked to live sandbox dispute PP-R-NKI-10193390 are labeled SYNTHETIC_FIXTURE.',
    githubUrl: 'https://github.com/OmkarD09/Docket',
    liveUrl: 'https://docket-zeta-ten.vercel.app/',
    interactivePrompt: 'Inspect policy refusal barrier',
    states: [
      {
        id: 'label',
        label: 'Label Created',
        input: 'Carrier record shows “Label Created”; claim disputes Item Not Received.',
        modelAction: 'Extracts shipment ID and prepares draft claim summary.',
        systemOutcome: 'BLOCK · Delivery unverified',
        tag: 'blocked',
        detail: 'Code refuses to claim “Delivered” without a carrier delivery scan.',
      },
      {
        id: 'injection',
        label: 'Prompt Injection',
        input: 'Buyer note embeds instructions attempting to force claim approval.',
        modelAction: 'Isolates untrusted prose and restricts extraction to citations.',
        systemOutcome: 'BLOCK · Quarantined (SCENARIO_14)',
        tag: 'blocked',
        detail: 'Untrusted buyer text never enters the policy authority path.',
      },
      {
        id: 'tamper',
        label: 'Tampered Audit Row',
        input: 'A single SQLite audit row fails backward SHA-256 hash verification.',
        modelAction: 'Operator attempts authorization or PayPal dispatch.',
        systemOutcome: 'HTTP 409 · Dispatch halted',
        tag: 'blocked',
        detail: 'Sensitive-operation gate refuses /authorize and /dispatch on chain break.',
      },
    ],
  },
  {
    id: 'resilify',
    title: 'Resilify',
    date: 'Oct. 2026',
    roleLabel: 'Team ImpactForge · Apache-2.0 License',
    tagline: 'Evidence-backed Python dependency migration workflow pairing AST scanning, Gemma 4, and git worktree sandboxes.',
    recognition: 'Top 15 / 180 teams, Hacktoberfest Hack Day Mumbai × ISTE KJSSE',
    highlights: [
      'Drove core implementation of Gemma 4 (gemma-4-26b-a4b-it) migration proposals grounded in live PyPI metadata and AST scans.',
      'Built Python AST-based static scanning to locate affected imports and call sites inside upstream target rishrek/LinkWatch.',
      'Integrated ExitGuard sandboxed execution and deterministic baseline-vs-candidate pytest verification with secret scrubbing.',
    ],
    stack: ['Python 3.12', 'Gemma 4', 'Google GenAI SDK', 'AST Analysis', 'Git Worktrees', 'Pytest'],
    proofLine: '56 ExitGuard tests · Consolidated patch VERIFIED_SUCCESS (10/10)',
    limitation: 'Tested on Python 3.12.10 (Windows-AMD64). Python 3.13 is explicitly recorded as NOT_RUN (absent on host).',
    githubUrl: 'https://github.com/OmkarD09/H26_ImpactForge_Resilify',
    interactivePrompt: 'Inspect ExitGuard capsule state',
    states: [
      {
        id: 'py312',
        label: 'Python 3.12 Sandbox',
        input: 'Consolidated LinkWatch migration patch run inside isolated worktree.',
        modelAction: 'Gemma 4 proposes stdlib/drop-in replacements from AST citations.',
        systemOutcome: 'VERIFIED_SUCCESS · 10/10',
        tag: 'verified',
        detail: 'Upstream LinkWatch working tree stays untouched and clean.',
      },
      {
        id: 'py313',
        label: 'Python 3.13 Target',
        input: 'Host machine lacks a Python 3.13 interpreter.',
        modelAction: 'Skips compatibility claim instead of guessing.',
        systemOutcome: 'NOT_RUN · Absent on host',
        tag: 'unrun',
        detail: 'Honesty invariant reports untested runtimes verbatim in the capsule.',
      },
      {
        id: 'no-key',
        label: 'Missing API Key',
        input: 'GEMINI_API_KEY and GOOGLE_API_KEY are unset.',
        modelAction: 'Live advisor step skipped without crashing.',
        systemOutcome: 'CREDENTIALS_MISSING',
        tag: 'review',
        detail: 'Secrets are scrubbed from stdout, stderr, and artifacts.',
      },
    ],
  },
  {
    id: 'jantrack-mumbai',
    title: 'JanTrack Mumbai',
    date: 'Jan. to Feb. 2026',
    roleLabel: 'Team Lead · 4-member team',
    tagline: 'Civic transparency platform indexing 1,578+ Mumbai candidate profiles across all 227 municipal wards.',
    recognition: 'Final Round, GDG College Hackathon',
    highlights: [
      'Led a 4-member team coordinating API design, database schemas, and end-to-end delivery of search and comparison flows.',
      'Architected React 19 interfaces with Express v5 REST APIs and hybrid MongoDB Atlas / PostgreSQL + Drizzle workflows.',
      'Integrated Gemini-powered “Jan Sahayak” citizen assistance, Leaflet ward maps, and geotagged civic issue reporting.',
    ],
    stack: ['React 19', 'Node.js', 'Express v5', 'MongoDB Atlas', 'PostgreSQL', 'Drizzle ORM', 'Leaflet', 'Gemini AI'],
    proofLine: '1,578+ candidates · 227 wards · 1,600+ promises · Live Vercel demo',
    limitation: 'README marks Helmet.js, rate limiting, CSRF, full audit logging, and Redis sessions as planned next steps.',
    githubUrl: 'https://github.com/OmkarD09/JanTrack-Mumbai',
    liveUrl: 'https://jantrack-mumbai.vercel.app',
    interactivePrompt: 'Inspect platform architecture layers',
    states: [
      {
        id: 'data',
        label: 'Dual Database',
        input: 'Candidate profiles & civic issues vs. authenticated admin accounts.',
        modelAction: 'MongoDB Atlas stores civic records; PostgreSQL + Drizzle handles auth.',
        systemOutcome: 'SEPARATED STORES',
        tag: 'verified',
        detail: 'Python sync scripts normalize records before serving ward filters.',
      },
      {
        id: 'mfa',
        label: 'Admin MFA',
        input: 'Sub-admin attempts privileged dashboard sign-in.',
        modelAction: 'Password (scrypt), face-api.js check, and Resend email OTP.',
        systemOutcome: 'MULTI-LAYER AUTH',
        tag: 'verified',
        detail: 'Main admin uses password + OTP; sub-admins add face verification.',
      },
      {
        id: 'roadmap',
        label: 'Security Roadmap',
        input: 'Helmet.js, CSRF tokens, rate limiting, and Redis sessions.',
        modelAction: 'Not yet implemented in the current release.',
        systemOutcome: 'PLANNED · Not claimed done',
        tag: 'unrun',
        detail: 'Listed transparently under Phase 2 in the public README.',
      },
    ],
  },
  {
    id: 'trailscribe',
    title: 'TrailScribe',
    date: 'Oct. 2026',
    roleLabel: 'Original repository · Apache-2.0 (README)',
    tagline: 'Offline-first naturalist field companion PWA powered by Gemma 2:2B and local vector search.',
    recognition: 'Hacktoberfest 2026 · Touch Grass & Best Use of Gemma',
    highlights: [
      'Built an 11-view local-first PWA using Dexie.js IndexedDB persistence and optional Supabase sync when back online.',
      'Designed a triple-tier Gemma runner (cloud API, local Ollama gemma2:2b, heuristic fallback) plus 384D cosine search.',
      'Added NOAA spherical-astronomy dusk turnaround HUD, 48.2 kHz spectrogram, and Darwin Core / GeoJSON / GPX / KML / CSV export.',
    ],
    stack: ['TypeScript', 'PWA', 'Dexie.js', 'Gemma 2:2B', 'Ollama', 'Leaflet', 'Web Audio API', 'Supabase'],
    proofLine: '15/15 backend data tests · 11/11 wildlife vision tests',
    limitation: 'Self-signed localhost SSL required for camera/mic/GPS APIs; SPDX LICENSE file not yet detected by GitHub API.',
    githubUrl: 'https://github.com/OmkarD09/trailscribe',
    interactivePrompt: 'Inspect triple-tier offline dispatch',
    states: [
      {
        id: 'offline',
        label: 'Zero Signal',
        input: 'Explorer logs a bird sighting deep off-grid with no cellular service.',
        modelAction: 'Routes inference to local Ollama gemma2:2b or heuristic fallback.',
        systemOutcome: 'SAVED IN INDEXEDDB',
        tag: 'verified',
        detail: 'GPS coordinates never leave the device; queued for optional later sync.',
      },
      {
        id: 'export',
        label: 'Scientific Export',
        input: 'Naturalist exports session observations for biodiversity archives.',
        modelAction: 'Formats structured binomial, abundance, and habitat fields.',
        systemOutcome: '5 OPEN FORMATS',
        tag: 'verified',
        detail: 'Exports Darwin Core, GeoJSON, GPX 1.1, KML 2.2, and CSV.',
      },
    ],
  },
  {
    id: 'cashnudge',
    title: 'CashNudge',
    date: 'Oct. 2026',
    roleLabel: 'Original repository',
    tagline: 'Privacy-first invoice late-payment risk estimation and human-in-the-loop follow-up drafting.',
    highlights: [
      'Parses CSV invoice ledgers strictly in memory with zero database persistence, stripping client names and IDs before scoring.',
      'Pairs Prior Labs TabPFN risk estimation with explicitly labeled Gemma drafting modes (mock, Ollama, hosted).',
      'Hands off editable drafts to Gmail Compose or mailto: with zero SMTP server or automated sending.',
    ],
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'TabPFN', 'Google Gemma', 'Vitest'],
    proofLine: '98 automated tests (64 pytest + 34 Vitest)',
    limitation: 'Small-ledger TabPFN outputs are probabilistic indicators, not payment guarantees; no license file listed on GitHub.',
    githubUrl: 'https://github.com/OmkarD09/CashNudge',
    interactivePrompt: 'Inspect privacy & send boundary',
    states: [
      {
        id: 'strip',
        label: 'CSV to TabPFN',
        input: 'Ledger row includes client_name, invoice_id, amount, and aging.',
        modelAction: 'Feature extractor strips identifying strings before scoring.',
        systemOutcome: 'PII STRIPPED · In-memory',
        tag: 'verified',
        detail: 'Uploaded files are discarded immediately after the response.',
      },
      {
        id: 'send',
        label: 'Email Dispatch',
        input: 'User finishes editing a Gemma-drafted overdue reminder.',
        modelAction: 'Encodes safe Gmail Compose URL or mailto: link.',
        systemOutcome: 'HUMAN SEND ONLY',
        tag: 'review',
        detail: 'Zero backend SMTP credentials exist in the codebase by design.',
      },
    ],
  },
];

/**
 * Verified open-source activity via GitHub API on 2027-01-02.
 * PR #632 on accordproject/apap is merged; lusor-ai/lusor #355 landed on main
 * via Lusor's internal-first catalog flow (commit 3ce37657); SkillBot #154 is open.
 * Nest and precogly are accurately represented as forked / exploring.
 */
export const OPEN_SOURCE: OpenSourceItem[] = [
  {
    id: 'apap',
    repo: 'accordproject/apap',
    org: 'Accord Project',
    status: 'Merged PR #632',
    statusTone: 'active',
    description: 'Agreement Protocol runtime and MCP server.',
    detail:
      'Merged PR #632 (fix(mcp): evict expired idle sessions before reuse, +172/-22, closing #631) on Dec. 31, 2026, plus 4 PR reviews (#483, #595, #607, #694).',
    url: 'https://github.com/accordproject/apap/pull/632',
    linkLabel: 'View PR #632',
  },
  {
    id: 'lusor',
    repo: 'lusor-ai/lusor',
    org: 'Lusor AI',
    status: 'Landed on main',
    statusTone: 'active',
    description: 'Cloud mobile devices and automation skills for AI agents.',
    detail:
      'PR #355 (Android 16 Instagram search, tabs, Reels, and comments guide, +66/-0) landed on main in commit 3ce37657 via Lusor’s catalog flow. Open bug report on lusor-ai/phone-cli #120.',
    url: 'https://github.com/lusor-ai/lusor/commit/3ce376576dafd8ee0b19c0ebc88f8979961a032f',
    linkLabel: 'View commit',
  },
  {
    id: 'skillbot',
    repo: 'AOSSIE-Org/SkillBot',
    org: 'AOSSIE',
    status: 'Open PR #154',
    statusTone: 'active',
    description: 'Local Discord assistant answering developer queries from repo-specific docs.',
    detail:
      'Filed bug #153 and opened PR #154 (fix(msstore): ignore unrelated Store package families such as Store Python, +79/-1), plus 2 PR reviews (#131, #146).',
    url: 'https://github.com/AOSSIE-Org/SkillBot/pull/154',
    linkLabel: 'View PR #154',
  },
  {
    id: 'owasp-nest',
    repo: 'OWASP/Nest',
    org: 'OWASP',
    status: 'Exploring & forked',
    statusTone: 'onboarding',
    description: 'Your gateway to OWASP chapters, projects, and community tooling.',
    detail: 'Active fork synced to study architecture and contribute in security open source.',
    url: 'https://github.com/OmkarD09/Nest',
    linkLabel: 'View fork',
  },
  {
    id: 'precogly',
    repo: 'precogly/precogly',
    org: 'Precogly / OWASP Ecosystem',
    status: 'Exploring & forked',
    statusTone: 'onboarding',
    description: 'Open-source threat modeling platform.',
    detail: 'Forked codebase being explored alongside security engineering workflows.',
    url: 'https://github.com/OmkarD09/precogly',
    linkLabel: 'View fork',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    rank: '5th Place',
    event: 'SIH Internal Hackathon 2026',
    scale: '80+ competing teams',
    project: 'SwasthyaVaani',
    projectId: 'swasthyavaani',
  },
  {
    rank: 'Top 15',
    event: 'Hacktoberfest Hack Day Mumbai × ISTE KJSSE',
    scale: '180 competing teams',
    project: 'Resilify',
    projectId: 'resilify',
  },
  {
    rank: 'Final Round',
    event: 'GDG College Hackathon',
    scale: 'Civic transparency build',
    project: 'JanTrack Mumbai',
    projectId: 'jantrack-mumbai',
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: 'Senior Coordinator',
    period: 'SIH 2026',
    context: 'Smart India Hackathon Campus Coordination',
    impact: 'Coordinating teams, scheduling, and hackathon execution across participating squads.',
  },
  {
    role: 'Tech Lead',
    period: '2025 to Present',
    context: 'Hackathon Engineering Teams',
    impact: 'Leading architecture, API contracts, database design, and end-to-end delivery (including a 4-member team on JanTrack Mumbai).',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'C++', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    items: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'Third-Party API Integration'],
  },
  {
    category: 'AI, Models & Safety',
    items: ['LLM APIs', 'RAG', 'AI Orchestration', 'Structured Extraction', 'OCR', 'Speech AI', 'Prompt Safety', 'Gemini', 'Groq', 'Sarvam AI', 'Gemma 4', 'TabPFN'],
  },
  {
    category: 'Databases & Tools',
    items: ['PostgreSQL', 'pgvector', 'MongoDB', 'SQLite', 'Supabase', 'Ollama', 'Docker', 'Git', 'GitHub', 'Postman'],
  },
];

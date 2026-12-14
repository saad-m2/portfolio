export type ProjectCategory =
  | 'All'
  | 'AI & ML'
  | 'Full-Stack'
  | 'Desktop & Systems'
  | 'Hackathons';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  context: string;
  award?: string;
  featured: boolean;
  categories: Exclude<ProjectCategory, 'All'>[];
  summary: string;
  challenge: string;
  architecture: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  stack: string[];
  repoUrl?: string;
  repoLabel?: string;
  stars?: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: 'Work' | 'Teaching' | 'Academic';
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  metrics?: { label: string; value: string }[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  code: string;
  description: string;
  items: string[];
}

export interface SpokenLanguage {
  name: string;
  level: string;
  note?: string;
}

export const PROFILE = {
  name: 'Saad Iqbal Malick',
  shortName: 'Saad Malick',
  monogram: 'SM',
  role: 'AI, Full-Stack & Systems Engineer',
  headlineLead: 'Engineering reliable',
  headlineItalic: 'AI systems,',
  headlineTail: 'full-stack products & desktop software.',
  bio: 'B.Sc. Computer Science student at Saarland University with production experience building Retrieval-Augmented Generation pipelines, Python/FastAPI backends, React/TypeScript applications, and hardened desktop software. Focused on measurable retrieval quality, clean architecture, and testable code.',
  location: 'Saarbrücken, Germany',
  timezone: 'Europe/Berlin',
  availability: 'Open to Werkstudent, Internships & Thesis Collaboration',
  email: 'saadm.20483@gmail.com',
  github: 'https://github.com/saad-m2',
  githubHandle: 'saad-m2',
  education: {
    institution: 'Saarland University',
    degree: 'B.Sc. Computer Science',
    period: 'Oct 2023 — Oct 2027',
    location: 'Saarbrücken, Germany',
    coursework: [
      'Human-Computer Interaction',
      'Software Engineering',
      'Big Data Engineering',
      'Elements of Machine Learning',
      'Advanced Topics in Program Analysis (CISPA Seminar)',
      'Algorithms & Data Structures',
      'Software Praktikum (Kotlin)',
      'Programming I (OCaml) & II (C, Java)',
    ],
  },
  heroStats: [
    { value: '+9%', label: 'RAG Recall@5 Gain', detail: '71% → 80% at Leadlane UG' },
    { value: '-23%', label: 'LLM Response Latency', detail: '5.1s → 3.9s via top-K tuning' },
    { value: '2×', label: 'Hackathon Podiums', detail: 'SwissHacks & DreamHacks' },
    { value: '9', label: 'Shipped Systems', detail: 'AI, Full-Stack, Desktop & ML' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'leaf-epub-reader',
    title: 'Leaf (Folio EPUB Reader)',
    subtitle: 'Hardened Desktop & Android EPUB Reader with Local AI Translation',
    year: '2026',
    context: 'Flagship Personal Project',
    featured: true,
    categories: ['Desktop & Systems', 'AI & ML'],
    summary:
      'A hardened Windows x64 EPUB reader (with an Android companion in development) featuring a visual library, single & two-page spreads, keyboard-accessible custom color-wheel themes, Squirrel auto-updates, and optional German-to-English passage translation powered by local Ollama models or user-owned cloud translators.',
    challenge:
      'Build a fast, offline-first reading experience that preserves exact reading positions across layout switches while supporting privacy-preserving local LLM translation and verifiable release packaging.',
    architecture:
      'Built on Electron, React 18, TypeScript, Fluent UI, and Vite with epub.js + Zod schema validation, paired with a Kotlin/Java Android codebase. Integrates local Ollama (Hy-MT2-7B-GGUF) plus DeepL and Microsoft Translator with exhaustion-only automatic fallback. Ships with automated SBOM generation, license verification, dependency verification, Vitest test suites, and Squirrel installer packaging.',
    highlights: [
      'Continuous scroll and paginated single/two-page spread layouts that preserve logical reading positions across restarts.',
      'Keyboard-accessible HSV color wheel + brightness & hex controls for custom page and font themes alongside Light, Dark, and Sepia presets.',
      'Local German-to-English passage translation via Ollama (Hy-MT2-7B) with optional DeepL / Microsoft Translator fallback.',
      'End-to-end release qualification pipeline: Vitest runtime proof suite, SBOM generation, license auditing, and Squirrel auto-updater.',
    ],
    metrics: [
      { label: 'Release', value: 'v0.3.5' },
      { label: 'Platforms', value: 'Win + Android' },
      { label: 'Translation', value: 'Local Ollama' },
    ],
    stack: ['Electron', 'TypeScript', 'React', 'Fluent UI', 'Kotlin', 'Java', 'Ollama', 'Vitest'],
    repoUrl: 'https://github.com/saad-m2/folio-epub-reader',
    repoLabel: 'saad-m2/folio-epub-reader',
  },
  {
    id: 'salesgpt-rag',
    title: 'SalesGPT-RAG',
    subtitle: 'B2B Sales Intelligence & Hybrid Retrieval Platform',
    year: '2025',
    context: 'Personal Project',
    featured: true,
    categories: ['AI & ML'],
    summary:
      'An AI-powered B2B sales intelligence platform that ingests technical product PDFs, CRM records, and market data to generate tailored sales pitches, demo scripts, and competitive talking points — backed by full source provenance and ML lead analytics.',
    challenge:
      'Pure vector search frequently misses exact product SKUs and technical terms in B2B documentation, while ungrounded LLM outputs risk hallucinating specs during customer pitches.',
    architecture:
      'Combines PDF chunking and HuggingFace dense embeddings in Qdrant with BM25 lexical matching for hybrid retrieval, paired with Groq LLM generation and strict source attribution. Includes a scikit-learn analytics layer with K-means customer segmentation, Random Forest engagement scoring, and Recall@K search quality evaluation.',
    highlights: [
      'Hybrid retrieval engine fusing BM25 keyword precision with Qdrant dense semantic search.',
      'Automated PDF ingestion pipeline with industry metadata tagging and citation provenance.',
      'CRM analytics module featuring K-means lead clustering and Random Forest lead scoring.',
      'Built-in Recall@K retrieval benchmark dashboard inside a multi-page Streamlit UI.',
    ],
    metrics: [
      { label: 'Retrieval', value: 'BM25 + Dense' },
      { label: 'Vector DB', value: 'Qdrant' },
      { label: 'GitHub', value: '2 Stars' },
    ],
    stack: ['Python', 'Qdrant', 'HuggingFace', 'Groq LLM', 'BM25', 'scikit-learn', 'Streamlit'],
    repoUrl: 'https://github.com/saad-m2/SalesGPT-RAG',
    repoLabel: 'saad-m2/SalesGPT-RAG',
    stars: 2,
  },
  {
    id: 'job-tracker',
    title: 'Job Tracker',
    subtitle: 'Full-Stack Job Application & Analytics Platform',
    year: '2026',
    context: 'Personal Project',
    featured: true,
    categories: ['Full-Stack'],
    summary:
      'A production-structured full-stack web application for managing job applications end-to-end — complete with JWT authentication, CV version management, multi-facet filtering, sorting, pagination, and a live application analytics dashboard.',
    challenge:
      'Tracking dozens of tailored CVs, interview stages, and response timelines across spreadsheets quickly breaks down without relational integrity and fast server-side filtering.',
    architecture:
      'Decoupled React + TypeScript + Vite client communicating with a Node.js + Express + TypeScript REST API backed by PostgreSQL and Prisma ORM. Hardened with bcrypt password hashing, JWT session auth, Helmet headers, rate limiting, and Docker Compose for reproducible local infrastructure.',
    highlights: [
      'JWT authentication with bcrypt hashing, Helmet security middleware, and API rate limiting.',
      'Full application lifecycle CRUD with server-side filtering, sorting, and pagination.',
      'Versioned CV upload and linking system tied directly to individual applications.',
      'Analytics dashboard summarizing pipeline status distribution and monthly submission trends.',
    ],
    metrics: [
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'ORM', value: 'Prisma' },
      { label: 'Infra', value: 'Docker' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
    repoUrl: 'https://github.com/saad-m2/job-tracker',
    repoLabel: 'saad-m2/job-tracker',
  },
  {
    id: 'swissinsight',
    title: 'SwissInsight (InnoScope)',
    subtitle: 'Knowledge Graph & Natural-Language Startup Analytics',
    year: '2025',
    context: 'SwissHacks Hackathon',
    award: 'Runner-Up · 2nd Place',
    featured: true,
    categories: ['AI & ML', 'Hackathons'],
    summary:
      'Hackathon runner-up platform unlocking Switzerland’s startup ecosystem by unifying 5,213 startups and 3,902 funding deals into a semantic RDF Knowledge Graph queryable via plain English.',
    challenge:
      'Investors and analysts needed cross-source market intelligence spanning Startupticker, Crunchbase, and the Swiss Official Gazette of Commerce (SOGC) without writing complex SPARQL queries manually.',
    architecture:
      'Ingested heterogeneous startup, funding, and scraped SOGC registry datasets into an RDF semantic graph. Connected Google Gemini to translate natural-language questions into executable SPARQL queries, surfacing interactive charts and automated market reports in Streamlit.',
    highlights: [
      'Unified 5,213 Swiss startups and 3,902 funding deals across Startupticker, Crunchbase, and SOGC.',
      'Natural-language to SPARQL translation pipeline powered by Google Gemini.',
      'Automated market intelligence report generation with interactive Streamlit visualizations.',
      'Awarded 2nd Place / Runner-up by the SwissHacks hackathon jury.',
    ],
    metrics: [
      { label: 'Placement', value: '2nd Place' },
      { label: 'Startups', value: '5,213' },
      { label: 'Deals', value: '3,902' },
    ],
    stack: ['Python', 'RDF', 'SPARQL', 'Gemini LLM', 'Knowledge Graph', 'Streamlit', 'Web Scraping'],
    repoUrl: 'https://github.com/saad-m2/innosuisse-startupticker',
    repoLabel: 'saad-m2/innosuisse-startupticker',
  },
  {
    id: 'dreamtransport',
    title: 'DreamTransport',
    subtitle: 'Dynamic Hub-and-Spoke Public Bus Routing Optimization',
    year: '2025',
    context: 'DreamHacks / Servus Hackathon',
    award: '2nd Place',
    featured: true,
    categories: ['Desktop & Systems', 'Hackathons'],
    summary:
      '2nd-place transit optimization solution for the city of Neumarkt i.d.OPf. — transforming raw municipal Excel schedules and stop-level ridership datasets into a SQLite database and dynamic hub-and-spoke routing heuristic.',
    challenge:
      'Static urban bus schedules suffer from under-utilized off-peak trips and congested peak transfers; raw municipal timetables existed only as fragmented Excel sheets and PDFs.',
    architecture:
      'Engineered an automated ingestion pipeline (schema.sql + build_db.py) converting 2023–2025 municipal timetables, punctuality logs, and stop-level passenger statistics into SQLite. Designed a demand-adaptive hub-and-spoke heuristic balancing travel times, fleet utilization, and occupancy.',
    highlights: [
      'Converted multi-year municipal Excel schedules and punctuality CSVs into a clean SQLite schema.',
      'Designed a dynamic transfer-hub routing concept adapting to peak vs. off-peak ridership demand.',
      'Optimized jointly for passenger travel time, vehicle utilization, and reduction of low-occupancy runs.',
      'Pitched technical architecture and simulation results to the hackathon jury, placing 2nd overall.',
    ],
    metrics: [
      { label: 'Placement', value: '2nd Place' },
      { label: 'Storage', value: 'SQLite' },
      { label: 'Domain', value: 'Transit Opt.' },
    ],
    stack: ['Python', 'SQLite', 'SQL', 'Routing Heuristics', 'Data Engineering'],
    repoUrl: 'https://github.com/saad-m2/DreamTransport',
    repoLabel: 'saad-m2/DreamTransport',
  },
  {
    id: 'saardew-valley',
    title: 'Saardew Valley',
    subtitle: 'Object-Oriented Farm Simulation & Automated QA Pipeline',
    year: '2025',
    context: 'Software Praktikum · Saarland University',
    featured: true,
    categories: ['Desktop & Systems'],
    summary:
      'A large-scale, team-engineered Kotlin simulation system featuring modular game architecture, hex-grid BFS pathfinding, deterministic simulation logic, and a rigorous multi-tier automated testing pipeline.',
    challenge:
      'Coordinating complex interdependent simulation ticks, entity pathfinding on hexagonal maps, and strict behavioral specifications across a multi-developer team under tight deadlines.',
    architecture:
      'Structured around clean object-oriented design patterns, separation of concerns, and configurable structured logging for deterministic debugging. Backed by JUnit5 and Mockito unit, integration, and system tests with JaCoCo code-coverage tracking in CI.',
    highlights: [
      'Implemented BFS pathfinding over a hexagonal grid map alongside core farm simulation mechanics.',
      'Applied clean OOP design patterns to keep modular simulation subsystems testable and maintainable.',
      'Built comprehensive JUnit5 & Mockito unit, integration, and full-system test suites.',
      'Integrated JaCoCo coverage reporting and structured logging into the automated Gradle pipeline.',
    ],
    metrics: [
      { label: 'Language', value: 'Kotlin' },
      { label: 'Pathfinding', value: 'Hex-Grid BFS' },
      { label: 'QA', value: 'JUnit5 + JaCoCo' },
    ],
    stack: ['Kotlin', 'OOP & Design Patterns', 'BFS Pathfinding', 'JUnit5', 'Mockito', 'JaCoCo', 'Gradle'],
  },
  {
    id: 'webpage-extractor',
    title: 'Agentic Company Data Extractor',
    subtitle: 'Playwright + LangGraph Structured Extraction Pipeline',
    year: '2026',
    context: 'Personal Project',
    featured: false,
    categories: ['AI & ML'],
    summary:
      'An automated web intelligence pipeline that captures company HTML via Playwright, extracts structured entities using LangGraph + Gemini, validates every output against strict Pydantic schemas with retry logic, and generates compliance-audited reports.',
    challenge:
      'Unstructured corporate websites break brittle CSS selectors, while raw LLM extraction without schema enforcement produces unreliable downstream data.',
    architecture:
      'Five-stage LangGraph workflow: Playwright evidence collection → Gemini structured extraction → Pydantic schema validation with automated repair/retry loops → report synthesis → compliance audit logging at every transition.',
    highlights: [
      'Playwright headless browser capture for JavaScript-rendered company websites.',
      'LangGraph stateful extraction loop with Pydantic validation and automatic retry on schema mismatch.',
      'Step-by-step audit logging designed for traceability and compliance verification.',
    ],
    stack: ['Python', 'LangGraph', 'Playwright', 'Gemini API', 'Pydantic'],
    repoUrl: 'https://github.com/saad-m2/Webpage-scraping-and-data-extraction-from-html-',
    repoLabel: 'saad-m2/Webpage-scraping-and-data-extraction-from-html-',
  },
  {
    id: 'network-anomaly-classifier',
    title: 'Network Node Anomaly Classifier',
    subtitle: 'Unsupervised IsolationForest Traffic Telemetry Detector',
    year: '2025',
    context: 'Personal Project',
    featured: false,
    categories: ['AI & ML', 'Desktop & Systems'],
    summary:
      'An NSM-inspired anomaly detection pipeline simulating per-IP traffic across 10–20 network nodes, engineering statistical traffic features, and ranking suspicious hosts via an unsupervised IsolationForest model without hand-tuned thresholds.',
    challenge:
      'Static threshold rules fail to generalize across heterogeneous IoT and network nodes with differing baseline traffic profiles.',
    architecture:
      'Generates realistic multi-node per-IP telemetry counters, aggregates window-level statistical features (mean, std, max, ratios, spike factors), trains scikit-learn IsolationForest to compute continuous anomaly scores, and exports diagnostic tables and score visualizations.',
    highlights: [
      'Zero hand-written alert thresholds — fully unsupervised anomaly ranking via IsolationForest.',
      'Feature engineering over per-IP counters including variance, peak-to-mean ratios, and spike factors.',
      'Outputs ranked per-node inspection tables and visual anomaly-score plots.',
    ],
    stack: ['Python', 'scikit-learn', 'IsolationForest', 'NumPy', 'Pandas', 'Matplotlib'],
    repoUrl: 'https://github.com/saad-m2/Small-Network-Node-Anomaly-Classifier',
    repoLabel: 'saad-m2/Small-Network-Node-Anomaly-Classifier',
  },
  {
    id: 'skim-lit',
    title: 'Skim-Lit',
    subtitle: 'NLP Research Paper Abstract Sentence Classifier',
    year: '2025',
    context: 'Personal Project',
    featured: false,
    categories: ['AI & ML'],
    summary:
      'A deep-learning NLP pipeline that automatically classifies unstructured scientific paper abstracts into clean rhetorical sections (Background, Objective, Methods, Results, Conclusions) for rapid literature scanning.',
    challenge:
      'Dense, monolithic scientific abstracts slow down literature reviews across large research corpora.',
    architecture:
      'Sequential sentence classification model trained on structured medical/scientific abstract corpora to label each sentence into its rhetorical role while preserving the original wording verbatim.',
    highlights: [
      'Segments raw research abstracts into 5 structured categories without altering original meaning.',
      'Built and evaluated end-to-end in Python and Jupyter Notebooks.',
    ],
    stack: ['Python', 'Deep Learning', 'NLP', 'TensorFlow', 'Jupyter'],
    repoUrl: 'https://github.com/saad-m2/lit-review',
    repoLabel: 'saad-m2/lit-review',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'big-data-tutor',
    role: 'Big Data Engineering Tutor (HiWi)',
    organization: 'Saarland University',
    type: 'Teaching',
    period: 'Apr 2026 — Oct 2026',
    location: 'Saarbrücken, Germany',
    summary:
      'Teaching assistant for the Big Data Engineering course, guiding undergraduate and graduate CS students through distributed data processing concepts and applied exercises.',
    bullets: [
      'Led weekly tutorials covering data-engineering architectures, query pipelines, and practical problem solving.',
      'Supported exam preparation, graded exams and assignments, and provided hands-on debugging guidance.',
    ],
    stack: ['Big Data', 'Data Engineering', 'SQL', 'Distributed Systems', 'Teaching'],
  },
  {
    id: 'leadlane-mle',
    role: 'Machine Learning Engineer (Werkstudent)',
    organization: 'Leadlane UG',
    type: 'Work',
    period: 'Aug 2025 — Jan 2026',
    location: 'Germany',
    summary:
      'Engineered production Python/FastAPI backend services, an evaluated Retrieval-Augmented Generation (RAG) system, and React/Next.js internal tools for an AI-powered platform.',
    bullets: [
      'Built an end-to-end RAG system including data modelling, embedding pipelines, vector search, and structured retrieval evaluation.',
      'Improved Recall@5 from 71% to 80% through systematic benchmarking of chunking strategies, embedding configurations, and retrieval thresholds.',
      'Reduced average response latency from 5.1s to 3.9s by tuning top-K retrieval, pruning low-signal context, and cutting unnecessary LLM calls.',
      'Developed FastAPI REST APIs, authentication, background jobs, automated backend tests, and lightweight React/Next.js analytics views.',
    ],
    metrics: [
      { label: 'Recall@5', value: '71% → 80%' },
      { label: 'Avg Latency', value: '5.1s → 3.9s' },
    ],
    stack: ['Python', 'FastAPI', 'RAG', 'Qdrant', 'LangChain', 'React', 'Next.js', 'PyTorch'],
  },
  {
    id: 'program-analysis-seminar',
    role: 'Advanced Topics in Program Analysis (Seminar)',
    organization: 'CISPA / Saarland University',
    type: 'Academic',
    period: '2026',
    location: 'Saarbrücken, Germany',
    summary:
      'Research seminar exploring formal methods and automated reasoning for software reliability and security.',
    bullets: [
      'Studied peer-reviewed papers on data-flow analysis, software verification, symbolic execution, concurrency analysis, and program synthesis.',
      'Presented a research paper to faculty and peers and authored a critical technical report evaluating its methodology, results, and limitations.',
    ],
    stack: ['Program Analysis', 'Symbolic Execution', 'Software Verification', 'Formal Methods'],
  },
  {
    id: 'prog1-tutor',
    role: 'Programming I Tutor (HiWi)',
    organization: 'Saarland University',
    type: 'Teaching',
    period: 'Oct 2024 — Mar 2025',
    location: 'Saarbrücken, Germany',
    summary:
      'Led functional programming tutorials in OCaml for first-semester Computer Science students.',
    bullets: [
      'Taught core functional programming paradigms, recursion, algebraic data types, and formal reasoning in OCaml.',
      'Prepared exercise sheets and supplementary teaching materials while coordinating lesson planning with the teaching staff.',
    ],
    stack: ['OCaml', 'Functional Programming', 'Algorithms', 'Mentorship'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    code: '01 / LANG',
    description: 'Systems, functional, JVM, and full-stack web languages.',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'Kotlin', 'SQL', 'C', 'C++', 'Rust', 'OCaml'],
  },
  {
    category: 'AI, ML & Knowledge Graphs',
    code: '02 / AI+DATA',
    description: 'Evaluated RAG pipelines, semantic graphs, and classical/deep ML.',
    items: [
      'RAG Systems',
      'Retrieval Eval',
      'LangChain',
      'LangGraph',
      'Qdrant',
      'Ollama',
      'RDF / SPARQL',
      'PyTorch',
      'TensorFlow',
      'scikit-learn',
      'Pandas / NumPy',
    ],
  },
  {
    category: 'Web, Desktop & Backend',
    code: '03 / STACK',
    description: 'End-to-end APIs, relational data layers, and cross-platform UIs.',
    items: [
      'React',
      'Next.js',
      'Electron',
      'Vite',
      'Node.js',
      'Express',
      'FastAPI',
      'PostgreSQL',
      'Prisma ORM',
      'SQLite',
      'REST APIs',
      'Streamlit',
    ],
  },
  {
    category: 'Testing, Tooling & Infra',
    code: '04 / OPS+QA',
    description: 'Automated verification, containerization, and reproducible builds.',
    items: [
      'Docker',
      'Git',
      'Linux / Unix Shell',
      'JUnit5',
      'Mockito',
      'Vitest',
      'JaCoCo',
      'Playwright',
      'Pydantic',
      'Gradle',
    ],
  },
];

export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
  { name: 'English', level: 'C2', note: 'Fluent / Working Language' },
  { name: 'Hindi / Urdu', level: 'C2', note: 'Native' },
  { name: 'Japanese', level: 'B2', note: 'Speaking' },
  { name: 'German', level: 'B1', note: 'Working / Daily' },
];

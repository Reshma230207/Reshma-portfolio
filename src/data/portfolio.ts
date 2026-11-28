export type ProjectCategory =
  | 'Artificial Intelligence & Machine Learning'
  | 'Data Analytics'
  | 'Natural Language Processing'
  | 'C++ Development'
  | 'Advanced C++'
  | 'Web Development'
  | 'Computer Networks';

export type ProjectVisualTheme =
  | 'jobmarket'
  | 'ecoguard'
  | 'agriconnect'
  | 'netscope'
  | 'trust360'
  | 'civicsense'
  | 'cascadeguard'
  | 'pest'
  | 'burnout'
  | 'smarthome'
  | 'dupfinder';

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  academicArea?: string;
  categories: ProjectCategory[];
  status: string;
  isConcept?: boolean;
  visualTheme: ProjectVisualTheme;
  intro: string;
  problem: string;
  myRole: string;
  solution: string;
  approach: string[];
  architectureNodes: string[];
  tech: string[];
  features: string[];
  result: string;
  resultMetrics: string[];
  improveNext: string[];
  disclaimer?: string;
  github?: string;
  demo?: string;
  featured?: boolean;
}

export type ResearchVisualTheme = 'epidemics' | 'deepfake';

export interface ResearchItem {
  id: string;
  code: string;
  title: string;
  area: string;
  institution?: string;
  year?: string;
  status: string;
  visualTheme: ResearchVisualTheme;
  abstract: string;
  problemStatement: string;
  objectives: string[];
  methodology: string[];
  findingsNote: string;
  documentNote?: string;
}

export type SkillCategory =
  | 'AI & ML'
  | 'Languages'
  | 'Web & Backend'
  | 'Databases'
  | 'Tools'
  | 'Core Concepts';

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategory;
  summary: string;
  relatedSkills: string[];
  relatedProjectIds: number[];
  relatedInternships: string[];
}

export interface SkillRadarAxis {
  axis: string;
  value: number; // 0 to 100 configured in portfolio.ts
  summary: string;
}

export interface ImpactStat {
  label: string;
  value: string;
  numericValue?: number;
  detail: string;
}

export interface RoleFitProfile {
  id: 'ai-engineer' | 'ml-analytics' | 'fullstack-ai';
  label: string;
  headline: string;
  summary: string;
  highlights: string[];
  projectIds: number[];
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  projectTitle: string;
  highlights: string[];
  tech: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialSummary: string;
  focusAreas: string[];
  accent: string;
}

export interface EventItem {
  id: string;
  title: string;
  venue: string;
  year: string;
  type: string;
}

export const PROFILE = {
  name: 'Reshma T',
  brand: 'Reshma T',
  roleTitle: 'Aspiring AI Engineer',
  college: 'Sri Ramachandra Faculty of Engineering and Technology',
  shortCollege: 'SRET',
  degree: 'B.Tech in CSE (Artificial Intelligence & Data Analytics)',
  duration: 'Aug 2024 – May 2028',
  yearLabel: 'Third Year Undergraduate',
  cgpa: '8.85',
  cgpaScale: '10.0',
  location: 'Chennai, Tamil Nadu, India',
  email: 'reshmat230207@gmail.com',
  github: 'https://github.com/Reshma230207',
  linkedin: 'https://www.linkedin.com/in/reshma-t-125b63355/',
  resumePath: '/assets/resume.pdf',
  photoPath: '/assets/photo-solo.png',
  backdropPath: '/assets/tech-backdrop.jpg',
  calendlyUrl: '{{CALENDLY_URL}}',
  coursework: [
    'Data Structures & Algorithms',
    'Programming in C/Python',
    'Engineering Mathematics',
    'Database Management Systems',
    'Artificial Intelligence & Machine Learning',
    'Data Analytics and Visualization',
  ],
};

export const HERO = {
  availabilityBadge: 'Open to AI/ML & Data roles',
  headlineWords: [
    { text: 'AI', accent: true },
    { text: 'Engineer', accent: true },
    { text: 'in', accent: false },
    { text: 'the', accent: false },
    { text: 'making.', accent: false },
    { text: 'I', accent: false },
    { text: 'build', accent: false },
    { text: 'ML', accent: true },
    { text: 'systems', accent: true },
    { text: 'that', accent: false },
    { text: 'solve', accent: false },
    { text: 'real', accent: false },
    { text: 'problems.', accent: false },
  ],
  proofLine: '3 shipped AI projects · 2 internships · 8.85 CGPA',
  supportingLine:
    'Third-year B.Tech CSE (AI & Data Analytics) student at Sri Ramachandra Faculty of Engineering and Technology, turning machine learning, NLP, and data analytics into production-minded software.',
  now: {
    label: 'Now',
    building: '{{CURRENT_PROJECT}}',
    learning: '{{CURRENT_LEARNING}}',
    targeting: 'AI Engineer roles',
  },
  primaryCta: 'Explore Projects',
  secondaryCta: 'Download Resume',
};

export const IMPACT_STATS: ImpactStat[] = [
  {
    label: 'Featured Projects',
    value: '11',
    numericValue: 11,
    detail: 'Across AI/ML, Data Analytics, NLP, Web, Networks & C++',
  },
  {
    label: 'Skill Nodes Mapped',
    value: '17',
    numericValue: 17,
    detail: 'Connected across AI frameworks, backend & systems',
  },
  {
    label: 'Industry Internships',
    value: '2',
    numericValue: 2,
    detail: 'AI Trainee Intern & Frontend Developer Intern',
  },
  {
    label: 'Verified Certifications',
    value: '3',
    numericValue: 3,
    detail: 'IBM, Microsoft, and Tata Group · Forage',
  },
];

export const ROLE_FIT_PROFILES: RoleFitProfile[] = [
  {
    id: 'ai-engineer',
    label: 'AI Engineer',
    headline: 'Agentic Workflows, Local LLMs & Applied ML Pipelines',
    summary:
      'Built a voice-enabled agentic SEO assistant integrating SerpAPI and local Ollama (Phi-3) inference during internship, alongside supervised & unsupervised ML systems.',
    highlights: [
      'Agentic AI assistant with voice interaction & automated reporting (iStudio Technologies)',
      'Pest risk prediction & urban waste risk modeling in Python / Scikit-learn',
      'Research work on deepfake trust verification & early epidemic detection',
    ],
    projectIds: [2, 8, 5],
    stack: ['Python', 'PyTorch', 'TensorFlow', 'Ollama (Phi-3)', 'Flask', 'NLP'],
  },
  {
    id: 'ml-analytics',
    label: 'ML & Data Scientist',
    headline: 'Pattern Mining, Dimensionality Reduction & Decision Analytics',
    summary:
      'Experienced in turning raw datasets into structured insights using Apriori rule mining, K-Means clustering, PCA, and behavioral trend analytics.',
    highlights: [
      'Job-market skill trend discovery using Classification, Apriori, K-Means & PCA',
      'Digital Burnout Analyzer surfacing non-clinical usage fatigue patterns',
      'Tata Group GenAI Data Analytics simulation & IBM Python for Data Science',
    ],
    projectIds: [1, 9, 7],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Apriori', 'PCA'],
  },
  {
    id: 'fullstack-ai',
    label: 'Full-Stack AI Dev',
    headline: 'End-to-End Web Platforms, REST APIs & Systems C++',
    summary:
      'Combines Flask/Express.js API design, MySQL authentication & session security, and strong C++/DSA fundamentals to ship complete user-facing tools.',
    highlights: [
      'Interactive math platform with hashed auth & MySQL sessions (Corgnetrix)',
      'AgriConnect fair-bidding web marketplace & NetScope network simulator',
      'Modular C++ Smart Home Lifecycle Tracker & Advanced C++ Duplicate File Finder',
    ],
    projectIds: [3, 4, 10, 11],
    stack: ['JavaScript', 'Node.js', 'Express.js', 'Flask', 'MySQL', 'C++'],
  },
];

export const SKILL_RADAR: SkillRadarAxis[] = [
  { axis: 'AI / ML', value: 86, summary: 'PyTorch, TensorFlow, Scikit-learn, NLP, Ollama' },
  { axis: 'Data Analytics', value: 88, summary: 'Pandas, NumPy, Apriori, K-Means, PCA' },
  { axis: 'Full-Stack', value: 78, summary: 'Flask, Node.js, Express.js, MySQL, React' },
  { axis: 'Languages', value: 84, summary: 'Python, C++, C, Java, JavaScript, TypeScript' },
  { axis: 'Tools', value: 82, summary: 'GitHub, VS Code, Colab, SerpAPI, Ollama' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: 'job-market-skill-analysis',
    title: 'Job Market Skill Analysis & Emerging Trend Discovery',
    shortTitle: 'Skill Intelligence',
    subtitle: 'Unsupervised Clustering & Co-Occurrence Mining',
    categories: ['Artificial Intelligence & Machine Learning', 'Data Analytics'],
    status: 'Academic Project',
    visualTheme: 'jobmarket',
    featured: true,
    intro:
      'A Python data-mining pipeline that extracts emerging technical skill signals from job postings and synthesizes structured learning roadmaps.',
    problem:
      'Rapidly evolving engineering roles make it difficult for students to separate durable core skills from short-lived market hype.',
    myRole:
      'Designed the end-to-end Python preprocessing, unsupervised clustering, and association-rule pipeline.',
    solution:
      'Combined classification, Apriori association rule mining, K-Means clustering, and PCA dimensionality reduction to uncover skill ecosystems.',
    approach: [
      'Classification models to detect high-demand technical skill signals',
      'Apriori association mining for co-occurring technology stacks',
      'K-Means clustering & PCA projections for role-level trend structure',
    ],
    architectureNodes: ['Job Postings Data', 'Pandas Cleaning', 'Apriori + K-Means + PCA', 'Skill Roadmap Output'],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Apriori', 'K-Means', 'PCA'],
    features: [
      'In-demand skill discovery',
      'Cross-skill co-occurrence graphs',
      'Generated role-based learning roadmaps',
    ],
    result:
      'Surfaced clear emerging skill clusters and generated actionable learning roadmaps.',
    resultMetrics: ['Dataset size: {{JOB_MARKET_DATASET_SIZE}}', 'Model accuracy: {{JOB_MARKET_ACCURACY}}'],
    improveNext: [
      'Add live job-board API ingestion for weekly skill drift tracking',
      'Expose an interactive skill-gap recommender for student resumes',
    ],
    github: '{{JOB_MARKET_GITHUB}}',
    demo: '{{JOB_MARKET_DEMO}}',
  },
  {
    id: 2,
    slug: 'ecoguard-ai',
    title: 'EcoGuard AI – Smart Waste Monitoring System',
    shortTitle: 'EcoGuard AI',
    subtitle: 'Environmental Intelligence & Route Telemetry',
    categories: ['Artificial Intelligence & Machine Learning', 'Data Analytics'],
    status: 'Research Project',
    visualTheme: 'ecoguard',
    featured: true,
    intro:
      'An AI-driven urban waste intelligence system designed for zone-level monitoring, overflow risk prediction, and dynamic collection route planning.',
    problem:
      'Conventional municipal waste collection relies on static schedules, leading to overflowing bins in dense corridors, unnecessary fuel spend, and preventable urban pollution.',
    myRole:
      'Built the risk-scoring analytics pipeline and route-prioritization logic.',
    solution:
      'Built an intelligent analytics and prediction pipeline that forecasts high-risk waste accumulation zones and optimizes collection routing.',
    approach: [
      'Zone telemetry modeling and anomaly risk scoring',
      'Predictive overflow horizon estimation across urban clusters',
      'Route optimization logic to prioritize high-risk pickup corridors',
    ],
    architectureNodes: ['Zone Telemetry', 'Risk Scoring ML', 'Route Optimizer', 'Collection Dispatch'],
    tech: ['Python', 'Machine Learning', 'Data Analytics', 'Route Optimization'],
    features: [
      'Zone risk visualization',
      'Overflow risk prediction engine',
      'Optimized collection route planning',
    ],
    result:
      'Improved waste monitoring visibility and supported more efficient collection route scheduling.',
    resultMetrics: ['Prediction accuracy: {{ECOGUARD_ACCURACY}}', 'Route efficiency gain: {{ECOGUARD_ROUTE_GAIN}}'],
    improveNext: [
      'Integrate live MQTT sensor streams for sub-hour bin-fill telemetry',
      'Add geospatial map overlays with ward-level heatmap filtering',
    ],
    github: '{{ECOGUARD_GITHUB}}',
    demo: '{{ECOGUARD_DEMO}}',
  },
  {
    id: 3,
    slug: 'agriconnect',
    title: 'AgriConnect – Transparent Farmer-Buyer Bidding Platform',
    shortTitle: 'AgriConnect',
    subtitle: 'Agricultural Marketplace & Fair Price Discovery',
    categories: ['Web Development'],
    status: 'Hackathon Project',
    visualTheme: 'agriconnect',
    intro:
      'A digital marketplace giving farmers direct visibility into competitive buyer bids and transparent produce price comparisons.',
    problem:
      'Farmers frequently lose income due to fragmented price discovery and opaque intermediary margins.',
    myRole:
      'Designed the competitive bidding workflow, price comparison interface, and backend data structure.',
    solution:
      'Architected a competitive bidding and price-comparison platform connecting produce listings directly with verified buyer offers.',
    approach: [
      'Competitive buyer bidding workflow with transparent offer timelines',
      'Side-by-side price comparison interface designed for clarity',
    ],
    architectureNodes: ['Farmer Produce Listing', 'Bidding API', 'Buyer Offers DB', 'Price Comparison UI'],
    tech: ['Web / Mobile', 'Backend APIs', 'Database'],
    features: [
      'Competitive buyer bidding',
      'Price comparison',
      'Transparent market discovery',
    ],
    result:
      'Enabled fair price discovery, improved market transparency, and reduced potential farmer income loss.',
    resultMetrics: ['Hackathon build: {{AGRICONNECT_METRICS}}'],
    improveNext: [
      'Add multilingual voice input for regional farmer accessibility',
      'Integrate historical mandi benchmark price alerts',
    ],
    github: '{{AGRICONNECT_GITHUB}}',
    demo: '{{AGRICONNECT_DEMO}}',
  },
  {
    id: 4,
    slug: 'netscope',
    title: 'NetScope – Interactive Computer Network Monitoring & Simulation',
    shortTitle: 'NetScope',
    subtitle: 'Network Topology & Traffic Observability',
    categories: ['Computer Networks', 'Web Development'],
    status: 'Academic Project',
    visualTheme: 'netscope',
    intro:
      'An interactive network engineering environment for visualizing node topologies, IP addressing schemes, packet routing, and simulated fault diagnosis.',
    problem:
      'Analyzing multi-hop routing behavior, IP subnetting, and traffic bottlenecks purely through static CLI output obscures spatial topology issues.',
    myRole:
      'Built the interactive topology simulation logic, IP/routing inspector, and troubleshooting dashboard.',
    solution:
      'Built an interactive visual simulation dashboard combining live topology mapping, routing inspection, and traffic diagnostics.',
    approach: [
      'Interactive node-and-link topology graph rendering',
      'IP addressing and routing table simulation',
      'Traffic flow inspection and simulated troubleshooting workflows',
    ],
    architectureNodes: ['Topology Config', 'IP & Routing Engine', 'Traffic Simulator', 'Visual Diagnostic UI'],
    tech: ['Computer Networks', 'Web Visualization', 'IP Routing'],
    features: [
      'Interactive topology view',
      'Traffic visualization',
      'Simulated link troubleshooting',
    ],
    result:
      'Simplified network monitoring, routing verification, and visual fault isolation.',
    resultMetrics: ['Simulated topology scale: {{NETSCOPE_NODES}}'],
    improveNext: [
      'Support PCAP trace replay for packet-level inspection',
      'Add automated link-failure rerouting benchmarks',
    ],
    github: '{{NETSCOPE_GITHUB}}',
    demo: '{{NETSCOPE_DEMO}}',
  },
  {
    id: 5,
    slug: 'trust360-ai',
    title: 'Trust360 AI – Evidence-Based Digital Trust Verification',
    shortTitle: 'Trust360 AI',
    subtitle: 'Digital Forensics & Explainable Authenticity',
    categories: ['Artificial Intelligence & Machine Learning', 'Natural Language Processing'],
    status: 'Concept – Status to Confirm',
    isConcept: true,
    visualTheme: 'trust360',
    intro:
      'A forensic verification concept combining multi-modal consistency checks—vision, audio, and provenance—into explainable digital trust verdicts.',
    problem:
      'Synthetic media, deepfakes, and altered metadata erode digital trust when verification tools operate as opaque black boxes.',
    myRole:
      'Defined the multi-layer evidence architecture combining visual, acoustic, and metadata provenance signals.',
    solution:
      'Designs layered evidence extraction across facial dynamics, audio artifacts, and metadata provenance with human-readable rationales.',
    approach: [
      'Facial temporal consistency inspection',
      'Acoustic spectrum anomaly screening',
      'Metadata and provenance chain validation',
    ],
    architectureNodes: ['Media Input', 'Vision + Audio Signals', 'Provenance Check', 'Explainable Verdict'],
    tech: ['Computer Vision', 'Audio Analysis', 'Explainable AI'],
    features: [
      'Multi-modal deepfake screening',
      'Provenance & metadata checks',
      'Explainable evidence breakdown',
    ],
    result:
      'Planned / in-progress system concept; benchmark metrics are intentionally withheld until empirical validation.',
    resultMetrics: ['Benchmark status: {{TRUST360_ACCURACY}} (in progress)'],
    improveNext: [
      'Benchmark frame-level temporal detectors on standardized deepfake datasets',
      'Publish open evaluation cards for false-positive rates across compression levels',
    ],
  },
  {
    id: 6,
    slug: 'civicsense-ai',
    title: 'CivicSense AI – Public Service Document Understanding',
    shortTitle: 'CivicSense AI',
    subtitle: 'Bilingual Document Intelligence & NLP',
    categories: ['Natural Language Processing', 'Web Development'],
    status: 'Concept – Status to Confirm',
    isConcept: true,
    visualTheme: 'civicsense',
    intro:
      'A bilingual (English & Tamil) NLP concept that translates dense government welfare notices and scholarship PDFs into clear eligibility checklists.',
    problem:
      'Critical public welfare programs and scholarship schemes often go unclaimed because official circulars are dense, legalistic, and hard to parse.',
    myRole:
      'Designed the bilingual document parsing pipeline and source-grounded extraction structure.',
    solution:
      'Applies document-grounded NLP extraction to surface eligibility rules, deadlines, and required paperwork in English and Tamil.',
    approach: [
      'Structured PDF layout and policy clause parsing',
      'Entity & deadline extraction grounded to source paragraphs',
      'Bilingual English and Tamil summarization layer',
    ],
    architectureNodes: ['Policy PDF', 'Layout & Clause Parser', 'EN / TA NLP Extractor', 'Cited Checklist'],
    tech: ['NLP', 'PDF Parsing', 'Bilingual AI'],
    features: [
      'Eligibility & deadline extraction',
      'Source-cited policy explanations',
      'English & Tamil accessibility',
    ],
    result:
      'Planned / in-progress system concept; accuracy evaluations will be published after dataset benchmarking.',
    resultMetrics: ['Extraction accuracy: {{CIVICSENSE_ACCURACY}} (in progress)'],
    improveNext: [
      'Build an annotated bilingual Tamil-English circular evaluation set',
      'Add audio read-aloud output for low-literacy accessibility',
    ],
  },
  {
    id: 7,
    slug: 'cascadeguard-ai',
    title: 'CascadeGuard AI – Urban Failure Chain Prediction',
    shortTitle: 'CascadeGuard AI',
    subtitle: 'Urban Digital Twin & Cascading Risk Simulation',
    categories: ['Artificial Intelligence & Machine Learning', 'Data Analytics'],
    status: 'Concept – Status to Confirm',
    isConcept: true,
    visualTheme: 'cascadeguard',
    intro:
      'An urban resilience digital-twin concept modeling how localized flood events propagate cascading failures across power, transit, and drainage.',
    problem:
      'City infrastructure networks are tightly coupled; single-point flood disruptions frequently trigger unforeseen secondary outages.',
    myRole:
      'Designed the dependency graph scenario model and preventive intervention simulation flow.',
    solution:
      'Models infrastructure dependency graphs under flood stress scenarios to evaluate preventive what-if interventions.',
    approach: [
      'Urban flood hazard scenario parameterization',
      'Cross-system infrastructure dependency graph modeling',
      'What-if intervention simulation for resilience planning',
    ],
    architectureNodes: ['Flood Scenario', 'Dependency Graph', 'Cascade Simulator', 'Intervention Plan'],
    tech: ['Simulation', 'Data Analytics', 'Dependency Graphs'],
    features: [
      'Flood scenario simulation',
      'Infrastructure dependency mapping',
      'Preventive what-if analysis',
    ],
    result:
      'Planned / in-progress system concept; performance benchmarks will follow simulation validation.',
    resultMetrics: ['Simulation benchmark: {{CASCADEGUARD_METRICS}} (in progress)'],
    improveNext: [
      'Couple historical rainfall hydrographs with ward-level substation topology',
      'Add Monte Carlo uncertainty bands on cascade propagation paths',
    ],
  },
  {
    id: 8,
    slug: 'pest-infestation-prediction',
    title: 'Pest Infestation Prediction System',
    shortTitle: 'Pest Prediction',
    subtitle: 'Smart Agriculture & Crop Protection Analytics',
    academicArea: 'Machine Learning Project',
    categories: ['Artificial Intelligence & Machine Learning'],
    status: 'Academic ML Project',
    visualTheme: 'pest',
    intro:
      'A machine learning project focused on predicting agricultural pest infestation risks through data-driven analysis to support proactive crop protection.',
    problem:
      'Unexpected pest outbreaks damage crop yields and lead to reactive, excessive pesticide use when early risk indicators go unmonitored.',
    myRole:
      'Implemented the data preprocessing workflow, supervised ML training pipeline, and risk inference outputs.',
    solution:
      'Structured a supervised machine learning prediction workflow that evaluates agro-environmental signals to anticipate potential pest infestation periods.',
    approach: [
      'Structured preprocessing and feature preparation on agricultural / environmental inputs',
      'Model training and comparative pattern evaluation using supervised ML algorithms',
      'End-to-end prediction workflow surfacing early infestation alerts for crop protection',
    ],
    architectureNodes: ['Agro-Weather Features', 'Feature Preprocessing', 'Supervised ML Classifier', 'Infestation Risk Alert'],
    tech: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'Predictive Analytics'],
    features: [
      'Data-driven pest risk prediction workflow',
      'Agricultural condition feature analysis',
      'Proactive crop protection decision support',
    ],
    result:
      'Implemented ML prediction pipeline; verified accuracy metrics and dataset stats will be populated once supplied.',
    resultMetrics: ['Dataset size: {{PEST_DATASET_SIZE}}', 'Validation accuracy: {{PEST_ACCURACY}}'],
    improveNext: [
      'Add multi-region seasonal validation and calibration curves',
      'Integrate image-based leaf symptom classification as a second signal',
    ],
    github: '{{PEST_GITHUB}}',
    demo: '{{PEST_DEMO}}',
  },
  {
    id: 9,
    slug: 'digital-burnout-analyzer',
    title: 'Digital Burnout Analyzer',
    shortTitle: 'Burnout Analyzer',
    subtitle: 'Behavioral Usage Patterns & Data Storytelling',
    academicArea: 'Fundamentals of Data Analytics',
    categories: ['Data Analytics'],
    status: 'Data Analytics Project',
    visualTheme: 'burnout',
    intro:
      'A data analytics project analyzing digital usage patterns, session intensity, and screen-activity trends to surface non-clinical indicators of digital fatigue.',
    problem:
      'Prolonged screen exposure and fragmented digital habits often escalate into fatigue before individuals recognize behavioral warning patterns.',
    myRole:
      'Built the exploratory analytics workflow, behavioral feature aggregation, and dashboard insight summaries.',
    solution:
      'Designed an exploratory and visual data analytics workflow that aggregates usage indicators into clear dashboards and insight summaries.',
    approach: [
      'Usage data ingestion, cleaning, and behavioral feature aggregation',
      'Exploratory trend analysis across screen-time intensity, breaks, and late-night activity patterns',
      'Visual insight cards and summary charts highlighting elevated digital fatigue indicators',
    ],
    architectureNodes: ['Screen Usage Logs', 'Pandas Aggregation', 'Pattern Scoring', 'Insight Summary'],
    tech: ['Python', 'Pandas', 'Data Analytics', 'Data Visualization'],
    features: [
      'Structured data analysis workflow',
      'Usage pattern & intensity visualizations',
      'Actionable digital wellness insight summaries',
    ],
    result:
      'Delivered clear usage pattern breakdowns and analytical insights; designed strictly as an analytics indicator tool rather than a medical diagnostic system.',
    resultMetrics: ['Records analyzed: {{BURNOUT_DATASET_SIZE}}'],
    improveNext: [
      'Add longitudinal rolling-baseline comparisons per user schedule',
      'Export weekly personal habit digest reports',
    ],
    disclaimer: 'Informational analytics indicator tool only — not a medical or clinical diagnostic system.',
    github: '{{BURNOUT_GITHUB}}',
    demo: '{{BURNOUT_DEMO}}',
  },
  {
    id: 10,
    slug: 'smart-home-device-lifecycle-tracker',
    title: 'Smart Home Device Lifecycle Tracker',
    shortTitle: 'Device Lifecycle Tracker',
    subtitle: 'Object-Oriented C++ State & Inventory Management',
    academicArea: 'C++ Programming',
    categories: ['C++ Development'],
    status: 'C++ Project',
    visualTheme: 'smarthome',
    intro:
      'A C++ application engineered to model, track, and manage smart home devices across registration, active status transitions, maintenance, and retirement.',
    problem:
      'Managing growing collections of home devices requires consistent tracking of device metadata, operational states, and lifecycle milestones.',
    myRole:
      'Architected the C++ OOP class hierarchy, device inventory records, and lifecycle state transitions.',
    solution:
      'Implemented a modular C++ object-oriented management system handling device records, lifecycle stage updates, and status queries.',
    approach: [
      'Object-oriented modeling of smart home device entities and metadata attributes',
      'Structured lifecycle state transitions and device status management',
      'Core C++ programming constructs for clean record creation, lookup, and updates',
    ],
    architectureNodes: ['Device Registry', 'OOP State Machine', 'Status Manager', 'Lifecycle Report'],
    tech: ['C++', 'OOP', 'Lifecycle State Modeling', 'CLI / File Records'],
    features: [
      'Device information & inventory management',
      'End-to-end lifecycle stage tracking',
      'Operational status updates and inspection',
    ],
    result:
      'Implemented core C++ device lifecycle tracking logic without claiming live physical IoT hardware integration.',
    resultMetrics: ['Tracked device states: Registration → Active → Maintenance → Retired'],
    improveNext: [
      'Add persistent JSON/SQLite serialization for historical audit logs',
      'Introduce unit tests covering invalid state transitions',
    ],
    disclaimer: 'Software-level lifecycle tracking implemented in C++; no physical IoT hardware integration claimed.',
    github: '{{SMARTHOME_GITHUB}}',
  },
  {
    id: 11,
    slug: 'duplicate-file-finder',
    title: 'Duplicate File Finder',
    shortTitle: 'Duplicate File Finder',
    subtitle: 'Advanced C++ Filesystem Scanning & Organization',
    academicArea: 'Advanced C++ Programming',
    categories: ['Advanced C++'],
    status: 'Advanced C++ Project',
    visualTheme: 'dupfinder',
    intro:
      'An Advanced C++ utility focused on scanning directories, identifying duplicate files, and helping users organize redundant storage cleanly.',
    problem:
      'Accumulated downloads, backups, and project copies silently consume disk space and clutter directory hierarchies.',
    myRole:
      'Implemented the directory traversal, file handling logic, and duplicate grouping data structures in C++.',
    solution:
      'Built an Advanced C++ file-scanning workflow applying structured file handling and data structures to detect and report duplicate entries.',
    approach: [
      'Directory traversal and systematic file handling workflow in C++',
      'Data-structure-backed grouping and comparison to flag duplicate file candidates',
      'Clear reporting of identified duplicates to support safe manual organization',
    ],
    architectureNodes: ['Directory Scanner', 'File Metadata Reader', 'Grouping Map', 'Duplicate Report'],
    tech: ['Advanced C++', 'File Handling', 'Data Structures', 'Algorithms'],
    features: [
      'Structured directory scanning workflow',
      'Duplicate file candidate identification',
      'Organized output report for storage cleanup',
    ],
    result:
      'Implemented file scanning and duplicate identification in Advanced C++; avoids claiming unimplemented automatic deletion.',
    resultMetrics: ['Scan benchmark: {{DUPFINDER_BENCHMARK}}'],
    improveNext: [
      'Add two-stage size pre-filtering before content comparison on large trees',
      'Add optional dry-run CSV export for storage audits',
    ],
    disclaimer: 'Identifies and reports duplicate files safely; automatic deletion is not claimed.',
    github: '{{DUPFINDER_GITHUB}}',
  },
];

export const RESEARCH_TOPICS: ResearchItem[] = [
  {
    id: 'epidemic-detection',
    code: 'RESEARCH 01',
    title: 'Early Detection of Epidemics',
    area: 'Healthcare Data Analytics & Epidemiological Pattern Analysis',
    institution: 'Sri Ramachandra Faculty of Engineering and Technology (SRET)',
    year: '2026',
    status: 'Research Work',
    visualTheme: 'epidemics',
    abstract:
      'Research work investigating data-driven analysis for the early detection of epidemic signals, focusing on identifying emerging anomaly patterns that can support timely public health awareness and intervention.',
    problemStatement:
      'Delayed recognition of early outbreak signals limits response windows for healthcare systems and local communities.',
    objectives: [
      'Explore data-driven analytical patterns associated with early epidemic emergence',
      'Investigate anomaly indicators that surface potential outbreak trends earlier than static thresholds',
      'Support timely awareness and structured decision-making for preventive intervention',
    ],
    methodology: [
      'Exploratory healthcare data and temporal trend inspection (specific datasets and models added as documentation is finalized)',
      'Pattern identification across aggregated epidemiological indicators',
    ],
    findingsNote:
      'Ongoing research work at Sri Ramachandra Faculty of Engineering and Technology (2026); verified quantitative findings and paper documents will be attached upon formal release.',
    documentNote: 'Paper / presentation preview will be linked once supplied.',
  },
  {
    id: 'deepfake-digital-trust',
    code: 'RESEARCH 02',
    title: 'Digital Trust in the Age of Deepfakes: Securing Identity, Media and Information',
    area: 'AI Forensics, Media Authenticity & Digital Identity Verification',
    status: 'Paper in Progress',
    visualTheme: 'deepfake',
    abstract:
      'Research work examining the growing challenges posed by synthetic media and deepfake generation, and investigating frameworks for reliable digital content verification and identity protection.',
    problemStatement:
      'Rapid advances in generative audio and video synthesis make manipulated media harder to distinguish, eroding trust across identity systems and public information.',
    objectives: [
      'Analyze core threat vectors introduced by modern deepfake media across identity and information channels',
      'Examine multi-layered verification concepts combining media authenticity signals with provenance checks',
      'Highlight the role of transparent, explainable verification in preserving digital trust',
    ],
    methodology: [
      'Literature and conceptual analysis of AI-generated media detection and provenance verification paradigms',
      'Synthesis of identity, audio-visual consistency, and verification reliability principles',
    ],
    findingsNote:
      'Research work / paper in progress; no publication venue, DOI, or empirical benchmark numbers are claimed prior to completion.',
    documentNote: 'Manuscript / presentation will be attached when finalized.',
  },
];

export const SKILL_NODES: SkillNode[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    summary: 'Primary engineering language for ML pipelines, pest prediction, data mining, and Flask AI backends.',
    relatedSkills: ['pytorch', 'tensorflow', 'scikit', 'pandas', 'flask', 'ollama'],
    relatedProjectIds: [1, 2, 8, 9],
    relatedInternships: ['iStudio Technologies (AI Trainee Intern)'],
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'AI & ML',
    summary: 'Deep learning framework for neural architectures, experimentation, and representation learning.',
    relatedSkills: ['python', 'tensorflow', 'nlp', 'datamining'],
    relatedProjectIds: [5, 6],
    relatedInternships: [],
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    category: 'AI & ML',
    summary: 'Model training and neural pipeline development for supervised and computer-vision workloads.',
    relatedSkills: ['python', 'pytorch', 'scikit'],
    relatedProjectIds: [2, 5, 8],
    relatedInternships: [],
  },
  {
    id: 'scikit',
    name: 'Scikit-learn',
    category: 'AI & ML',
    summary: 'Classical ML algorithms including classification, K-Means clustering, PCA, and predictive workflows.',
    relatedSkills: ['python', 'pandas', 'datamining'],
    relatedProjectIds: [1, 2, 8],
    relatedInternships: [],
  },
  {
    id: 'pandas',
    name: 'Pandas & NumPy',
    category: 'AI & ML',
    summary: 'Vectorized numerical computing, usage pattern aggregation, and analytical reporting.',
    relatedSkills: ['python', 'scikit', 'datamining', 'serpapi'],
    relatedProjectIds: [1, 2, 7, 8, 9],
    relatedInternships: ['iStudio Technologies (AI Trainee Intern)'],
  },
  {
    id: 'nlp',
    name: 'NLP',
    category: 'AI & ML',
    summary: 'Natural language understanding, document parsing, multilingual extraction, and semantic analysis.',
    relatedSkills: ['python', 'pytorch', 'ollama', 'datamining'],
    relatedProjectIds: [5, 6],
    relatedInternships: ['iStudio Technologies (AI Trainee Intern)'],
  },
  {
    id: 'ollama',
    name: 'Ollama (Phi-3)',
    category: 'Tools',
    summary: 'Local LLM inference powering agentic SEO analysis and automated insight generation.',
    relatedSkills: ['python', 'nlp', 'flask', 'serpapi'],
    relatedProjectIds: [6],
    relatedInternships: ['iStudio Technologies (AI Trainee Intern)'],
  },
  {
    id: 'serpapi',
    name: 'SerpAPI',
    category: 'Tools',
    summary: 'Real-time search and Google Business Profile ranking retrieval integrated into AI analytics workflows.',
    relatedSkills: ['python', 'pandas', 'ollama', 'flask'],
    relatedProjectIds: [],
    relatedInternships: ['iStudio Technologies (AI Trainee Intern)'],
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'Web & Backend',
    summary: 'Lightweight Python web server powering AI APIs, voice-enabled workflows, and analytics dashboards.',
    relatedSkills: ['python', 'ollama', 'serpapi', 'javascript'],
    relatedProjectIds: [1, 2],
    relatedInternships: ['iStudio Technologies (AI Trainee Intern)'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    summary: 'Interactive client experiences, voice-enabled UI flows, data visualizations, and Node.js services.',
    relatedSkills: ['nodejs', 'flask', 'networks'],
    relatedProjectIds: [3, 4],
    relatedInternships: ['iStudio Technologies (AI Trainee Intern)', 'Corgnetrix Global Solution'],
  },
  {
    id: 'cpp',
    name: 'C / C++ / Advanced C++',
    category: 'Languages',
    summary: 'Object-oriented device lifecycle management, file handling, data structures, and systems logic.',
    relatedSkills: ['dsa', 'networks'],
    relatedProjectIds: [4, 10, 11],
    relatedInternships: [],
  },
  {
    id: 'nodejs',
    name: 'Node.js & Express.js',
    category: 'Web & Backend',
    summary: 'RESTful backend architecture with secure password hashing, session management, and database APIs.',
    relatedSkills: ['javascript', 'mysql', 'mongodb'],
    relatedProjectIds: [3],
    relatedInternships: ['Corgnetrix Global Solution'],
  },
  {
    id: 'mysql',
    name: 'MySQL & SQLite',
    category: 'Databases',
    summary: 'Relational schema design, multi-user authentication storage, and structured analytical queries.',
    relatedSkills: ['nodejs', 'dsa', 'mongodb'],
    relatedProjectIds: [3],
    relatedInternships: ['Corgnetrix Global Solution'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Databases',
    summary: 'Document-oriented storage for flexible application schemas and JSON-centric AI payloads.',
    relatedSkills: ['nodejs', 'mysql'],
    relatedProjectIds: [3, 6],
    relatedInternships: [],
  },
  {
    id: 'dsa',
    name: 'DSA, OOP & OS',
    category: 'Core Concepts',
    summary: 'Core computer science foundations across C, C++, Java, and Python for algorithmic problem solving.',
    relatedSkills: ['python', 'cpp', 'mysql', 'networks'],
    relatedProjectIds: [1, 4, 10, 11],
    relatedInternships: [],
  },
  {
    id: 'datamining',
    name: 'Data Mining & XAI',
    category: 'Core Concepts',
    summary: 'Apriori association rules, dimensionality reduction, burnout analytics, and explainable logic.',
    relatedSkills: ['scikit', 'pandas', 'nlp', 'pytorch'],
    relatedProjectIds: [1, 5, 7, 9],
    relatedInternships: [],
  },
  {
    id: 'networks',
    name: 'Computer Networks',
    category: 'Core Concepts',
    summary: 'IP addressing, packet routing simulation, network topology analysis, and traffic diagnostics.',
    relatedSkills: ['javascript', 'dsa', 'cpp'],
    relatedProjectIds: [4],
    relatedInternships: [],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'istudio',
    role: 'AI Trainee Intern',
    company: 'iStudio Technologies',
    period: 'May 2026 – July 2026',
    location: 'Chennai / On-site',
    projectTitle: 'Voice-Enabled Agentic AI Platform for SEO Performance Analysis and Reporting',
    highlights: [
      'Developed an AI-powered SEO analytics platform featuring voice interaction to track website and Google Business Profile keyword rankings.',
      'Engineered an agentic AI assistant that synthesizes SEO insights and automated performance reports using SerpAPI and local Ollama (Phi-3) inference.',
    ],
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Pandas', 'SerpAPI', 'Ollama (Phi-3)'],
  },
  {
    id: 'corgnetrix',
    role: 'Frontend Developer Intern',
    company: 'Corgnetrix Global Solution Private Limited',
    period: 'May 2025 – July 2025',
    location: 'Narasannapeta / Remote',
    projectTitle: 'Easy Learning of Mathematics',
    highlights: [
      'Built an interactive mathematics learning web platform backed by secure user authentication and MySQL persistence.',
      'Designed Express.js backend APIs incorporating password hashing and session management for reliable multi-user access.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-python',
    title: 'Python for Data Science',
    issuer: 'IBM',
    year: '2025',
    credentialSummary:
      'Foundational Python engineering for data science, covering structured data manipulation, NumPy/Pandas workflows, and analytical scripting.',
    focusAreas: ['Python', 'Data Structures', 'Data Analysis'],
    accent: '#4A8DFF',
  },
  {
    id: 'ms-ai',
    title: 'Introduction to AI Concepts',
    issuer: 'Microsoft',
    year: '2026',
    credentialSummary:
      'Core Artificial Intelligence paradigms, machine learning workflows, natural language fundamentals, and responsible AI principles.',
    focusAreas: ['AI Foundations', 'Machine Learning', 'Responsible AI'],
    accent: '#54D9E8',
  },
  {
    id: 'tata-genai',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata Group · Forage',
    year: 'July 2026',
    credentialSummary:
      'Industry job simulation applying exploratory data analysis, predictive risk assessment, and generative AI insights for business decision-making.',
    focusAreas: ['GenAI Analytics', 'Risk Profiling', 'Data Storytelling'],
    accent: '#8055E8',
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'research-day',
    title: 'Research Day 2026',
    venue: 'Sri Ramachandra Faculty of Engineering and Technology (SRET)',
    year: '2026',
    type: 'Institutional Research Showcase',
  },
  {
    id: 'cynex',
    title: "CYNEX'26",
    venue: 'SRM Institute of Science and Technology, Ramapuram, Chennai',
    year: '2026',
    type: 'Technical Symposium & Innovation',
  },
  {
    id: 'electrolython',
    title: "Electrolython'26",
    venue: 'CMR Institute of Technology, Bengaluru',
    year: '2026',
    type: 'National Hackathon',
  },
  {
    id: 'ai-summit',
    title: "AI Summit '26",
    venue: 'Vellore Institute of Technology (VIT), Chennai',
    year: '2026',
    type: 'AI Conference & Summit',
  },
];

export const TESTIMONIALS = [
  {
    quote: '{{MENTOR_QUOTE}}',
    author: '{{MENTOR_NAME}}',
    role: '{{MENTOR_ROLE}}',
  },
];

export const WRITING_ARTICLES = [
  {
    id: 'article-1',
    title: '{{ARTICLE_1_TITLE}}',
    summary: '{{ARTICLE_1_SUMMARY}}',
    date: '{{ARTICLE_1_DATE}}',
    readTime: '{{ARTICLE_1_READ_TIME}}',
    url: '{{ARTICLE_URL}}',
  },
  {
    id: 'article-2',
    title: '{{ARTICLE_2_TITLE}}',
    summary: '{{ARTICLE_2_SUMMARY}}',
    date: '{{ARTICLE_2_DATE}}',
    readTime: '{{ARTICLE_2_READ_TIME}}',
    url: '{{ARTICLE_URL}}',
  },
];

export const STATUS_WIDGET = {
  availability: 'Available for AI/ML Roles',
  listeningTo: 'Deep Focus · Lo-Fi Instrumental',
};

export const ESTIMATOR_CONFIG = {
  scopes: [
    { id: 'landing', label: 'AI / Portfolio Landing Page', baseMin: 150, baseMax: 300, weeks: 1 },
    { id: 'webapp', label: 'Full-Stack Web / ML App', baseMin: 400, baseMax: 850, weeks: 3 },
    { id: 'analytics', label: 'Data Analytics / NLP Pipeline', baseMin: 350, baseMax: 750, weeks: 2 },
  ],
  timelines: [
    { id: 'standard', label: 'Standard Pace', multiplier: 1, weekDelta: 1 },
    { id: 'priority', label: 'Accelerated Sprint', multiplier: 1.25, weekDelta: 0 },
  ],
  addons: [
    { id: 'api', label: 'REST / AI API Integration', costMin: 120, costMax: 220, weeks: 1 },
    { id: 'viz', label: 'Interactive Analytics Charts', costMin: 100, costMax: 180, weeks: 0.5 },
    { id: 'docs', label: 'Model Eval & Architecture Docs', costMin: 80, costMax: 140, weeks: 0.5 },
  ],
};

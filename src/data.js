// ============================================================================
//  CONTENT — same facts as the main site, dressed for the "Grand Line" theme.
//  Edit here; components stay untouched for normal content changes.
// ============================================================================
const asset = (p) => `${import.meta.env.BASE_URL}${p}`

export const profile = {
  name: 'Dhruv Samdani',
  epithet: 'The Grand Line Engineer', // One Piece-style alias
  crew: 'Backend • Distributed Systems • Machine Learning',
  // Playful "bounty" — an easter egg nodding to a LeetCode rating of 1915.
  bounty: 1915000000,
  roles: [
    'Software Engineer',
    'Backend & Distributed Systems',
    'Machine Learning Engineer',
    'Competitive Programmer',
  ],
  tagline:
    'I sail the Grand Line of software — a backend & distributed-systems engineer with a strong DSA core and a competitive-programming habit (LeetCode Knight, 1915). From a C++ NoSQL engine to multilingual NER pipelines, I build things that scale and ship.',
  location: 'Prayagraj, Uttar Pradesh, India',
  email: 'dhruv010604@gmail.com',
  altEmail: 'iit2023090@iiita.ac.in',
  phone: '+91 78986 82871',
  photo: asset('images/headshot.jpg'),
  resumeUrl: 'https://drive.google.com/file/d/1q_rtXMA_3cgEjcm60BvU49LrDaBI70H-/view?usp=sharing',
}

export const socials = {
  github: 'https://github.com/TechIT0104',
  githubAlt: 'https://github.com/CosmikBlunder',
  linkedin: 'https://www.linkedin.com/in/dhruv-samdani-9a2352293/',
  leetcode: 'https://leetcode.com/u/KIReQzEOLP/',
  codeforces: 'https://codeforces.com/profile/TechIT010604',
  codechef: 'https://www.codechef.com/users/sam0104',
}

export const about = [
  "I'm a B.Tech Information Technology student at IIIT Allahabad (CGPA 8.64), focused on backend engineering, distributed systems, and applied machine learning.",
  'I like going deep on systems — a NoSQL key-value store in modern C++17, thread-safe REST APIs, and multilingual entity-linking benchmarked across 9 languages.',
  "Outside of building, I'm a competitive programmer (LeetCode Knight, rating 1915) who has led teams at national-level events. And yes — this comic theme is a nod to my love for One Piece & Invincible.",
]

export const education = [
  {
    school: 'Indian Institute of Information Technology, Allahabad',
    degree: 'B.Tech, Information Technology',
    detail: 'CGPA 8.64 / 10',
    period: 'Aug 2023 – May 2027',
  },
  {
    school: 'Green Field Public School, Manasa',
    degree: 'Class XII, CBSE',
    detail: '96.0%',
    period: 'Apr 2020 – May 2022',
  },
]

export const experience = [
  {
    role: 'Full-Stack Development Intern',
    company: 'ADY Infratech',
    period: 'Apr 2026 – Jun 2026',
    points: [
      'Engineered a real-time ERP for 2 mixing plants, raising vehicle-tracking accuracy from 70% to 90%.',
      'Built order & billing modules processing 1,200+ invoices/week 30% faster, cutting billing errors by 25%.',
      "Designed a reconciliation tool that cut manual-entry errors by 30% — now the firm's official workflow.",
    ],
  },
]

// "Powers" — Devil-Fruit-flavoured skill groups.
export const skills = [
  { group: 'Languages', power: 'Haki', items: ['C++', 'C', 'Java', 'Python', 'JavaScript / TS', 'SQL'] },
  {
    group: 'Backend & Systems',
    power: 'Gear',
    items: ['Node.js', 'Express', 'FastAPI', 'Crow (C++)', 'REST APIs', 'Concurrency', 'Lock-free Programming', 'Raft / WAL', 'OOP / LLD'],
  },
  { group: 'CS Fundamentals', power: 'Navigation', items: ['DSA', 'System Design', 'OS', 'Networks', 'DBMS'] },
  { group: 'Databases', power: 'Storage', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Indexing & Caching'] },
  { group: 'ML & AI', power: 'Devil Fruit', items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'Hugging Face', 'Transformers', 'NLP', 'RL (DQN)'] },
  { group: 'Cloud & DevOps', power: 'Ship', items: ['AWS (EC2/S3/RDS)', 'Docker', 'Kubernetes', 'Kafka', 'CI/CD', 'Linux'] },
]

// Projects. group: 'featured' | 'more' | 'hackathon'. `accent`: 'gold'|'ocean'|'blood'|'hero'.
export const projects = [
  {
    title: 'Mini-Exchange',
    subtitle: 'Fault-Tolerant Low-Latency Matching Engine',
    stack: ['C++17', 'Lock-free Ring Buffer', 'Raft', 'Write-Ahead Log', 'NASDAQ ITCH/LOBSTER'],
    points: [
      'Price-time-priority limit-order book (RB-tree price levels + intrusive FIFO + hash-indexed O(1) cancel); sustains 3.75M orders/sec single-threaded at p50 197ns / p99 685ns (rdtsc percentile benchmarks).',
      'Zero-allocation, cache-efficient hot path with pre-allocated object pools and a lock-free ring buffer (LMAX Disruptor) — 5.3× over a mutex queue; benchmarked flat-array vs RB-tree for a measured design choice.',
      'Fault-tolerant: fsync’d, CRC-checked write-ahead log + snapshots for exact crash recovery and Raft leader failover (zero data loss); replays real NASDAQ ITCH 5.0 / LOBSTER feeds (100% top-of-book match, 1.4M events), 42 tests.',
    ],
    repo: 'https://github.com/TechIT0104/mini-exchange',
    accent: 'gold',
    group: 'featured',
  },
  {
    title: 'ADIBF',
    subtitle: 'Dual-Intelligence Fraud Detection',
    stack: ['Python', 'PyTorch', 'FT-Transformer', 'FinBERT', 'Stable-Baselines3 (DQN)', 'XGBoost'],
    points: [
      'Fraud-detection system on IEEE-CIS (590K transactions) pairing an FT-Transformer risk model with a FinBERT sentiment module via a learnable sentiment-weighted threshold and a Deep-RL (DQN) decision agent.',
      'Fully reproducible, leakage-free pipeline (chronological splits, train-only SMOTE/scaling, seeded determinism); benchmarked vs 7 baselines with an ablation study and SHAP explainability.',
      'Controlled-coupling γ-sweep shows ~26% false-positive-rate reduction with recall preserved; shipped with pytest tests, YAML configs, and a one-click Colab GPU notebook.',
    ],
    repo: 'https://github.com/TechIT0104/adibf',
    accent: 'ocean',
    group: 'featured',
  },
  {
    title: 'RetailSense',
    subtitle: 'Privacy-First Vision Retail CRM',
    stack: ['Python', 'PyTorch', 'YOLOv8', 'DeepSORT', 'FastAPI', 'AWS'],
    points: [
      'Cloth-changing person re-ID (body shape & gait, no face recognition) tracks returning customers across cameras — DPDP Act 2023 compliant.',
      'Edge-to-cloud pipeline: YOLOv8 + DeepSORT + a 512-D re-ID gallery on-device, streaming only derived events to Kafka + TimescaleDB (~99% less bandwidth).',
      'On-device Phi-3 Mini SLM answers owner queries in Hindi/Hinglish, drives churn alerts, and supports machine-unlearning ("right to be forgotten").',
    ],
    repo: 'https://github.com/TechIT0104/retailsense',
    accent: 'blood',
    group: 'featured',
  },
  {
    title: 'Historical Entity Linking',
    subtitle: 'Multilingual NER & Disambiguation',
    stack: ['Python', 'PyTorch', 'XGBoost', 'BLINK', 'mReFinED'],
    points: [
      'Reproduced BLINK & mReFinED baselines, benchmarking multilingual linking on MEWSLI-9 across 9 languages.',
      'Built MHEL-LLaMo, an XGBoost confidence router reaching 82% routing accuracy (+12% over baseline).',
      'Systematic FP/FN error analysis and offset-validation fixes improved single-GPU reproducibility.',
    ],
    repo: 'https://github.com/TechIT0104/Final-Entity-Linking',
    accent: 'ocean',
    group: 'featured',
  },
  {
    title: 'DynamicKV',
    subtitle: 'Scalable NoSQL Key-Value Store',
    stack: ['C++17', 'Crow', 'Robin-Hood Hashing', 'Bloom Filters'],
    points: [
      'NoSQL engine in modern C++17 with a custom Robin-Hood hashing HashMap for fast in-memory lookups.',
      'Segmented on-disk storage with per-segment Bloom filters and tunable sizing.',
      'Thread-safe REST API over HTTP via Crow for concurrent reads and writes.',
    ],
    repo: 'https://github.com/CosmikBlunder/DynamicKV',
    accent: 'gold',
    group: 'featured',
  },
  {
    title: 'NyayaSetu',
    subtitle: 'AI-Powered Legal Intelligence',
    stack: ['Next.js', 'TypeScript', 'Gemini 2.0 Flash', 'Speech-to-Text'],
    points: [
      'Legal-research assistant surfacing the 5 most relevant Supreme Court precedents per query.',
      'Judgment predictor + NyayKaksh: real-time English→Hindi speech translation with per-sentence AI analysis.',
      'Google Gemini 2.0 Flash for case analysis & follow-up Q&A behind a Next.js + TypeScript UI.',
    ],
    repo: 'https://github.com/TechIT0104/Masterblasters',
    accent: 'hero',
    group: 'featured',
  },
  {
    title: 'InvestorPulse / FinTeQ',
    subtitle: 'Stock Recommendation Platform',
    stack: ['Next.js 14', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    points: [
      'Full-stack fintech platform serving explainable, risk-labelled stock recommendations.',
      'FastAPI + Yahoo Finance + a Next.js dashboard, containerised with Docker, Postgres, Redis.',
      '5-level risk model with SHAP explanations, deployed to Vercel & Render.',
    ],
    repo: 'https://github.com/CosmikBlunder/FinTeQ',
    accent: 'ocean',
    group: 'more',
  },
  {
    title: 'EmotiSense',
    subtitle: 'Multi-Modal Emotion Recognition',
    stack: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI', 'Raspberry Pi'],
    points: [
      'Real-time emotion recognition fusing facial expressions, ECG & GSR — 96.45% accuracy across 4 states.',
      '10 biosignal features, Random Forest (96.39%), 10–15 FPS inference, <115 ms latency.',
      'Adaptive Raspberry Pi 4 layer auto-detects sensors (multi-modal ↔ FER-only).',
    ],
    repo: 'https://github.com/TechIT0104/EmotiSense',
    accent: 'blood',
    group: 'more',
  },
  {
    title: 'Dark-Web Marketplace Fraud Detection',
    subtitle: 'Economics Term Paper — Fraud Analytics',
    stack: ['Python', 'scikit-learn', 'node2vec', 'Streamlit'],
    points: [
      'Multi-modal fraud detection across 109,598 Agora dark-web listings (104 categories, 2,815 vendors).',
      'Fused NLP (TF-IDF + LogReg, 98.9% AUC), node2vec graph embeddings & Isolation Forest over 1,099 features.',
      'Blockchain enrichment (BlockCypher) + weighted ensemble → explainable alerts at 78% precision.',
    ],
    repo: 'https://github.com/TechIT0104/ECO_TERM_PAPER',
    accent: 'gold',
    group: 'more',
  },
  {
    title: 'Advait',
    subtitle: 'One Nation, One Platform',
    stack: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Cheerio'],
    points: [
      'Full-stack civic platform (Node/Express/MongoDB/EJS) with KYC signup and bcrypt + session auth.',
      'Recommendation engine using Axios + Cheerio to scrape services.india.gov.in and match users to schemes.',
      "NEKI — a gamified module rewarding good deeds with points and a live leaderboard.",
    ],
    repo: 'https://github.com/CosmikBlunder/Advait',
    accent: 'hero',
    group: 'more',
  },
  {
    title: 'Amazon ML Challenge 2025',
    subtitle: 'Smart Product Pricing — Top ~150',
    stack: ['Python', 'Pandas', 'NLP', 'Computer Vision', 'Multimodal ML'],
    points: [
      'Predicted e-commerce prices from catalog text + product images — a multimodal regression task.',
      'Pipeline fusing NLP text features with image features over 75K listings, optimised for SMAPE.',
      'Finished top ~150 on the national leaderboard.',
    ],
    repo: 'https://github.com/TechIT0104/MLChallange',
    accent: 'gold',
    group: 'hackathon',
  },
  {
    title: 'GPAI',
    subtitle: 'Citation-Grounded STEM Tutor (RAG)',
    stack: ['Python', 'Streamlit', 'RAG', 'ChromaDB', 'Ollama'],
    points: [
      'GPAI Case-Based Hackathon: a tutor answering strictly from a student\'s own uploaded material with exact [doc | page | chunk] citations.',
      'RAG pipeline — PyMuPDF/Tesseract ingestion → sentence-transformer embeddings in ChromaDB → SymPy-verified answers.',
      'Runs fully private on local Ollama (OpenAI/Gemini optional); exports to PDF/PPT.',
    ],
    repo: 'https://github.com/TechIT0104/GPAI',
    accent: 'ocean',
    group: 'hackathon',
  },
]

// "Bounties claimed" — achievement categories.
export const achievements = [
  {
    group: 'Competitive Programming',
    items: [
      'LeetCode Knight — rating 1915; 237 / 28,244 in Weekly Contest 455 (top 1%).',
      'Codeforces Expert — rating 1664; 968th in Round 1107 (Div. 3); handle TechIT010604.',
      'CodeChef — 3-star, rating 1681; 618 / 18,797 in Starters 193D.',
      '700+ problems solved across LeetCode, Codeforces, CodeChef and other platforms.',
    ],
  },
  {
    group: 'Hackathons',
    items: [
      'Amazon ML Challenge 2025 — top ~150 nationally.',
      'Tata AI Challenge 2026 — ranked 134.',
      'Flipkart GRID 7.0 — semifinalist.',
      'GPAI Case-Based Hackathon — citation-grounded RAG tutor.',
    ],
  },
  {
    group: 'Academics',
    items: [
      'JEE Mains — AIR 4,071 (top 0.5%).',
      'JEE Advanced — AIR 8,418.',
      'Class XII (CBSE) — 96%.',
      'Class X (CBSE) — 96.4%.',
    ],
  },
  {
    group: 'Leadership',
    items: [
      'Led the team across multiple hackathons — Tata AI Challenge, Flipkart GRID, Amazon ML Challenge & GPAI.',
      "Overall Coordinator, Effervescence'25 — IIIT-A's annual cultural fest.",
      'Organizing team, TEDxIIITA 2023.',
      'Represented Madhya Pradesh in the Know Your Country competition by Gandhi Global Family.',
    ],
  },
  {
    group: 'Communication & Public Speaking',
    items: [
      'Winner, IIIT-A Model UN 2023.',
      "3× state-level winner, 'Bharat Ko Jano' national quiz.",
      'Performed original poetry before an audience of 3,000+.',
      'Write Hindi poetry.',
    ],
  },
  {
    group: 'Sports',
    items: [
      'State-level volleyball player (Madhya Pradesh).',
      'Division-level chess player (Ujjain Division).',
      'Division-level table tennis player.',
    ],
  },
]

export const stats = [
  { value: '8.64', label: 'CGPA / 10' },
  { value: '1915', label: 'LeetCode' },
  { value: 'Top 1%', label: 'Contest 455' },
  { value: '12+', label: 'Projects' },
]

export const certifications = [
  {
    title: 'OCI AI Foundations Associate',
    issuer: 'Oracle',
    image: asset('certs/oci-ai-foundations.jpg'),
    verifyUrl: null,
  },
  {
    title: 'OCI Foundations Associate',
    issuer: 'Oracle',
    image: asset('certs/oci-foundations.jpg'),
    verifyUrl: null,
  },
]

export const gallery = [
  { src: asset('images/gallery/g1.jpg'), caption: 'Speaking at Model UN' },
  { src: asset('images/gallery/g2.jpg'), caption: 'Model UN — in committee' },
  { src: asset('images/gallery/g3.jpg'), caption: 'On the main stage' },
  { src: asset('images/gallery/g4.jpg'), caption: "Hosting Effervescence'25" },
  { src: asset('images/gallery/g5.jpg'), caption: 'Anchoring an event' },
  { src: asset('images/gallery/g6.jpg'), caption: 'Performing on stage' },
  { src: asset('images/gallery/g7.jpg'), caption: 'Addressing the audience' },
  { src: asset('images/gallery/g8.jpg'), caption: 'A crowd of thousands' },
]

// ============================================================================
//  CONTENT — every fact on the site lives here; components only render it.
//  Normal updates (a new result, a paper link) only touch this file.
// ============================================================================
const asset = (p) => `${import.meta.env.BASE_URL}${p}`

// ---- Results still coming in: edit these two settings and every section updates ----
// Eternal Hackathon: once the final results are out, set `final: true` and put the
// final standing in `place` (for example 'Top 3', 'Runner-up' or 'Winner').
const ETERNAL = { place: 'Winner', teams: 56, final: true }
// Research paper: replace null with the publication URL once it is out.
const PAPER_URL = null

const eternalLine = `${ETERNAL.place} among ${ETERNAL.teams} teams`
const eternalNote = ETERNAL.final ? '' : ' Final results are due Monday.'

export const profile = {
  name: 'Dhruv Samdani',
  epithet: 'The Grand Line Engineer',
  crew: 'Applied ML · Competitive Programming · Backend & Systems',
  roles: [
    'Software Engineer',
    'ML Engineer',
    'Entity-Linking Researcher',
    'Competitive Programmer',
  ],
  tagline:
    'Final-year engineer at IIIT Allahabad, sailing between ML research and low-latency systems. B.Tech thesis on when to ask an LLM, AIR 44 of 32,000+ teams in the Amazon ML Challenge 2026, and a C++ matching engine at 197 ns median latency.',
  location: 'Prayagraj, Uttar Pradesh, India',
  email: 'dhruv010604@gmail.com',
  altEmail: 'iit2023090@iiita.ac.in',
  phone: '+91 78986 82871',
  photo: asset('images/headshot.jpg'),
  resumeUrl: asset('Dhruv_Samdani_Resume.pdf'),
}

export const socials = {
  github: 'https://github.com/TechIT0104',
  githubAlt: 'https://github.com/CosmikBlunder',
  linkedin: 'https://www.linkedin.com/in/dhruv-samdani-9a2352293/',
  leetcode: 'https://leetcode.com/u/KIReQzEOLP/',
  codeforces: 'https://codeforces.com/profile/TechIT010604',
  codechef: 'https://www.codechef.com/users/sam0104',
}

// The voyage: every section is an island. Drives the nav, the Log Pose
// compass and the progress ship. `id` must match the section's id.
export const islands = [
  { id: 'top', sea: 'Set Sail', label: 'Home' },
  { id: 'news', sea: 'News Coo', label: 'Latest' },
  { id: 'origin', sea: 'East Blue', label: 'About' },
  { id: 'voyage', sea: 'Grand Line', label: 'Journey' },
  { id: 'research', sea: 'Ohara', label: 'Research' },
  { id: 'bounties', sea: 'Treasure Hold', label: 'Projects' },
  { id: 'powers', sea: 'Armory', label: 'Skills' },
  { id: 'claimed', sea: 'Bounty Board', label: 'Achievements' },
  { id: 'log', sea: 'Log Book', label: 'Gallery' },
  { id: 'denden', sea: 'Laugh Tale', label: 'Contact' },
]

// "Extra! Extra!" — the latest headlines, shown as a spinning newspaper.
// status: 'final' | 'pending'. A pending story shows an "awaiting results" stamp.
export const news = [
  {
    kicker: 'Amazon ML Challenge 2026',
    figure: 44,
    figurePrefix: 'AIR ',
    headline: '44th of 32,000+ teams',
    body: 'Team AmazeIT resolved 1.73M businesses across the US, India and France to their records in two other sources, with a cascade of retrieval, gradient-boosted rankers, a cross-encoder and a LoRA-tuned Qwen verifier.',
    // The box score under the lead story.
    facts: [
      ['1.73M', 'businesses resolved'],
      ['9.3M', 'candidate pairs scored'],
      ['99.47%', 'candidate recall'],
      ['0.992', 'held-out macro F0.5'],
      ['0.9894', 'public leaderboard'],
      ['3', 'countries, one unlabelled'],
    ],
    link: { href: '#competitions', label: 'See the solution' },
    status: 'final',
  },
  {
    kicker: 'Research · B.Tech Thesis',
    figure: 8.2,
    figureDecimals: 1,
    figurePrefix: '+',
    figureSuffix: ' pp',
    headline: 'Thesis complete: Learning When to Ask the LLM',
    body: 'A learned reranker and router beat the MHEL-LLaMo reference on all 12 test sets while asking the LLM about 34% of names instead of 89%. Publication forthcoming.',
    link: { href: '#research', label: 'Read the research' },
    status: 'final',
  },
  {
    kicker: 'Eternal Hackathon 2026',
    figureText: ETERNAL.place,
    headline: `${eternalLine} with DropSync`,
    body: `Building-aware delivery handovers: one "come down now" nudge, timed to the rider, halved median handover time in an out-of-sample replay.${eternalNote}`,
    link: { href: '#competitions', label: 'See DropSync' },
    status: ETERNAL.final ? 'final' : 'pending',
  },
]

export const about = [
  "I'm a final-year B.Tech Information Technology student at IIIT Allahabad (CGPA 8.57). I work at the meeting point of machine learning research and systems engineering, and I like taking an idea all the way to something that runs.",
  'My B.Tech thesis teaches an entity-linking system when an LLM is worth asking, lifting accuracy on all 12 benchmark sets while cutting LLM calls by 61%. My team placed 44th of 32,000+ in the Amazon ML Challenge 2026, and on the systems side I built a C++ matching engine that matches orders in 197 ns at the median.',
  "I'm a competitive programmer (Codeforces Expert 1827, LeetCode Knight 1996) who has led teams at national hackathons. And yes, this site is a love letter to One Piece: every section is an island on the voyage.",
]

export const education = [
  {
    school: 'Indian Institute of Information Technology, Allahabad',
    degree: 'B.Tech, Information Technology',
    detail: 'CGPA 8.57 / 10',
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

// Quick stats on the About panel. `to` animates as a count-up.
export const stats = [
  { to: 44, prefix: 'AIR ', label: 'Amazon ML 2026' },
  { to: 1827, label: 'Codeforces Expert' },
  { to: 1996, label: 'LeetCode Knight' },
  { to: 8.57, decimals: 2, label: 'CGPA / 10' },
]

// The Voyage Log — a timeline from the East Blue to Laugh Tale.
export const voyage = [
  {
    when: '2022',
    sea: 'East Blue',
    title: 'Set sail',
    text: 'Class XII (CBSE) 96%. JEE Mains AIR 4,071, top 0.5% nationally.',
  },
  {
    when: '2023',
    sea: 'East Blue',
    title: 'Joined IIIT Allahabad',
    text: 'Started B.Tech in Information Technology. Won the IIIT-A Model UN and joined the TEDxIIITA organizing team.',
  },
  {
    when: '2025',
    sea: 'Reverse Mountain',
    title: 'Found a crew',
    text: "Overall Coordinator of Effervescence'25. Led hackathon teams at Flipkart GRID 7.0 (semifinalist) and the Amazon ML Challenge 2025 (top ~150).",
  },
  {
    when: 'Apr – Jun 2026',
    sea: 'Grand Line',
    title: 'First real-world deployment',
    text: "Full-stack intern at ADY Infratech: a real-time ERP for two mixing plants, now the firm's official workflow.",
  },
  {
    when: 'Summer 2026',
    sea: 'Grand Line',
    title: 'Systems in C++',
    text: 'Built Mini-Exchange, a fault-tolerant matching engine at 197 ns median latency, and reached Codeforces Expert (max 1827).',
  },
  {
    when: 'Sep 2026',
    sea: 'New World',
    title: 'AIR 44 of 32,000+ teams',
    text: 'Amazon ML Challenge 2026, business entity resolution across three countries with team AmazeIT.',
    highlight: true,
  },
  {
    when: 'Sep – Nov 2026',
    sea: 'Ohara',
    title: 'Thesis complete',
    text: 'Learning When to Ask the LLM: better on all 12 test sets with 61% fewer LLM calls. Publication forthcoming.',
    highlight: true,
  },
  {
    when: 'Nov 2026',
    sea: 'New World',
    title: `${ETERNAL.place} among ${ETERNAL.teams} teams at Eternal`,
    text: `DropSync at the Eternal Hackathon.${eternalNote}`,
    highlight: true,
    pending: !ETERNAL.final,
  },
  {
    when: 'Next',
    sea: 'Laugh Tale',
    title: 'The final island: your team',
    text: 'Graduating May 2027. Open to 6-month SDE / ML internships and new-grad roles.',
    final: true,
  },
]

// Research — "Ohara", the island of scholars who read the Poneglyphs.
// Numbers come from the final thesis / paper (all twelve MHEL-LLaMo test sets).
export const research = {
  title: 'Learning When to Ask the LLM',
  subtitle: 'Reranking and Learned Routing for Multilingual Historical Entity Linking with LLMs',
  authors: 'Dr. K. M. Pooja, Dhruv Samdani, Utkarsh Kumar, Yash Gupta',
  venue: 'B.Tech Thesis · Department of IT, IIIT Allahabad · 2026',
  status: 'Publication forthcoming',
  paperUrl: PAPER_URL, // set PAPER_URL at the top of this file; the "Read the paper" button appears automatically
  demoUrl: 'https://techit0104.github.io/mhel-llamo-plus-demo/',
  demoRepo: 'https://github.com/TechIT0104/mhel-llamo-plus-demo',
  summary: [
    'Historical newspapers are full of names that are hard to link to Wikidata. The reference system, MHEL-LLaMo, asks a 24B-parameter LLM about almost every one of them.',
    'MHEL-LLaMo+ adds two learned stages before the LLM: a LambdaMART reranker over 23 features, and a three-way router that decides for every mention whether to link the top candidate, answer NIL, or ask the LLM. No learned component ever sees data from the collection it is tested on.',
  ],
  metrics: [
    { to: 0.693, decimals: 3, label: 'Macro score', note: 'from 0.611, +8.2 pp' },
    { to: 12, suffix: '/12', label: 'Test sets better', note: 'McNemar p ≈ 8×10⁻⁷⁴' },
    { to: 34, suffix: '%', label: 'Names sent to the LLM', note: 'down from 89%' },
    { to: 1.9, decimals: 1, suffix: ' ms', label: 'Reranker + router', note: 'per mention, on a CPU' },
  ],
  // Where the router sends each of the 13,925 test mentions (24B system).
  routes: [
    { name: 'Linked directly', n: 5933, acc: 80.6 },
    { name: 'NIL directly', n: 3193, acc: 69.1 },
    { name: 'Asked the LLM', n: 4799, acc: 61.0 },
  ],
  // Per-test-set scores: MHEL-LLaMo best published variant vs MHEL-LLaMo+ (Mistral-Small-24B).
  sets: ['HIPE de', 'HIPE en', 'HIPE fr', 'NewsEye de', 'NewsEye fi', 'NewsEye fr', 'NewsEye sv', 'AJMC de', 'AJMC en', 'AJMC fr', 'MHERCL en', 'MHERCL it'],
  baseline: [0.62, 0.723, 0.692, 0.556, 0.509, 0.662, 0.521, 0.521, 0.497, 0.635, 0.7, 0.698],
  ours: [0.687, 0.784, 0.773, 0.607, 0.733, 0.739, 0.727, 0.562, 0.523, 0.705, 0.738, 0.734],
  stack: ['Python', 'XGBoost LambdaMART', 'LightGBM / CatBoost', 'FAISS', 'BELA', 'Mistral-Small-24B', 'Ministral-8B', 'Wikidata'],
}

// "Powers" — skill groups.
export const skills = [
  { group: 'Languages', items: ['C++', 'C', 'Java', 'Python', 'JavaScript / TS', 'SQL'] },
  {
    group: 'Backend & Systems',
    items: ['Node.js', 'Express', 'FastAPI', 'Crow (C++)', 'REST APIs', 'Concurrency', 'Lock-free Programming', 'Raft / WAL', 'OOP / LLD'],
  },
  { group: 'ML & Deep Learning', items: ['PyTorch', 'TensorFlow', 'Hugging Face Transformers', 'Scikit-learn', 'XGBoost', 'NumPy / Pandas', 'RL (DQN)'] },
  { group: 'LLMs & Retrieval', items: ['RAG', 'FAISS', 'Learning to Rank (LambdaMART)', 'Ollama', 'Model Context Protocol', 'Multi-agent Orchestration'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Indexing & Caching'] },
  { group: 'Cloud, DevOps & CS', items: ['AWS (EC2/S3/RDS)', 'Docker', 'Kubernetes', 'Kafka', 'CI/CD', 'Linux', 'System Design', 'OS', 'Networks'] },
]

// Projects.
//   tags:    filters in the Treasure Hold — 'competition' | 'ml' | 'systems' | 'fullstack'
//   summary: one line shown on the card; `points` open with "Read the log"
//   loot:    2–3 headline numbers shown as coins on the card
//   wanted:  if present, the project is also a poster on the Most Wanted wall (in array order)
//   accent:  'gold' | 'ocean' | 'blood' | 'hero'
export const projects = [
  {
    id: 'amazon-ml-2026',
    title: 'Amazon ML Challenge 2026',
    subtitle: 'Business Entity Resolution · Team AmazeIT',
    tags: ['competition', 'ml'],
    badge: 'AIR 44 / 32,000+',
    wanted: { kicker: 'Amazon ML Challenge 2026', bounty: 'AIR 44', note: 'of 32,000+ teams' },
    summary:
      'Matched 1.73M businesses across the US, India and France with retrieval, gradient-boosted rankers, a cross-encoder and a LoRA-tuned Qwen verifier.',
    loot: ['AIR 44', 'F0.5 0.992', '1.73M records'],
    stack: ['Python', 'LightGBM', 'multilingual-e5', 'XLM-R (Ditto)', 'Qwen2.5-1.5B + LoRA'],
    points: [
      'Matched 1.73M businesses in the US, India and France to their records in two other sources: lexical + fine-tuned multilingual-e5 retrieval produced 9.3M candidate pairs at 99.47% candidate recall.',
      'Scored pairs with a LightGBM filter, Ditto cross-encoder and stacker, a Qwen2.5-1.5B LoRA verifier fine-tuned over five hard-pair rounds, and a relational second stage that judges each match against competing businesses.',
      'Held-out macro F0.5 of 0.992; France had no labels, so it got calibrated offsets plus rules each validated on labelled data first. Public leaderboard 0.9894, rank 44 of 32,000+ teams.',
    ],
    accent: 'gold',
  },
  {
    id: 'mini-exchange',
    title: 'Mini-Exchange',
    subtitle: 'Fault-Tolerant Low-Latency Matching Engine',
    tags: ['systems'],
    wanted: { kicker: 'C++17 · Low-Latency Systems', bounty: '197 ns', note: 'median order latency' },
    summary:
      'A fault-tolerant C++ matching engine: lock-free pipeline, write-ahead log and Raft failover, replaying 1.44M real NASDAQ events with 100% top-of-book agreement.',
    loot: ['3.75M orders/s', 'p50 197 ns', '42 tests'],
    stack: ['C++17', 'Lock-free Ring Buffer', 'Raft', 'Write-Ahead Log', 'NASDAQ ITCH/LOBSTER'],
    points: [
      'Price-time-priority limit-order book (RB-tree price levels, intrusive FIFO, O(1) hash-indexed cancel): 3.75M orders/s single-threaded at p50 197 ns, p99 685 ns (rdtsc percentile benchmarks).',
      'Zero-allocation hot path with pre-allocated pools and an LMAX-Disruptor-style lock-free ring buffer, 5.3× a mutex queue on raw handoff.',
      'Crash-safe: CRC-checked, fsynced write-ahead log with snapshots, plus Raft leader failover. Replays 1.44M real NASDAQ order-book events with 100% top-of-book agreement; 42 tests.',
    ],
    repo: 'https://github.com/TechIT0104/mini-exchange',
    accent: 'gold',
  },
  {
    id: 'dropsync',
    title: 'DropSync',
    subtitle: 'Eternal Hackathon · Team CosmicBlunder',
    tags: ['competition', 'fullstack'],
    badge: `${ETERNAL.place} / ${ETERNAL.teams}`,
    pending: !ETERNAL.final,
    wanted: { kicker: 'Eternal Hackathon 2026', bounty: ETERNAL.place, note: `among ${ETERNAL.teams} teams` },
    summary:
      'Learns every building\'s rider gate and handover rule from GPS traces, then times one "come down now" nudge so rider and customer meet at once.',
    loot: [`${ETERNAL.place} / ${ETERNAL.teams}`, '6.8 → 3.4 min', '94% gate precision'],
    stack: ['Python', 'FastAPI + WebSocket', 'PostGIS', 'OpenStreetMap', 'DBSCAN', 'React + Leaflet'],
    points: [
      'Learns each society, office park and mall\'s rider gate, parking spot and handover rule from past GPS traces, then sends the customer one "come down now" nudge timed to the rider\'s ETA.',
      'Profile builder on real OpenStreetMap India data and measured GPS noise: stop detection, DBSCAN-learned gates and confidence scores; 94% gate-hint precision out of sample.',
      'In a replay of 4,048 orders (simulated history on the real map), median handover time fell from 6.8 to 3.4 min and calls needed from 100% to 19% of orders.',
    ],
    repo: 'https://github.com/Naashya1420/dropsync',
    accent: 'blood',
  },
  {
    id: 'retailsense',
    title: 'RetailSense',
    subtitle: 'Privacy-First Vision Retail CRM',
    tags: ['ml', 'systems'],
    wanted: { kicker: 'Computer Vision · Privacy', bounty: '~99%', note: 'less bandwidth, zero faces stored' },
    summary:
      'Cloth-changing person re-ID tracks returning shoppers across cameras on the edge, without face recognition; an on-device SLM answers owners in Hindi.',
    loot: ['~99% less bandwidth', 'No face recognition', 'Hindi / Hinglish SLM'],
    stack: ['Python', 'PyTorch', 'YOLOv8', 'DeepSORT', 'FastAPI', 'AWS'],
    points: [
      'Cloth-changing person re-ID (body shape and gait, no face recognition) tracks returning customers across cameras, DPDP Act 2023 compliant.',
      'Edge-to-cloud pipeline: YOLOv8 + DeepSORT + a 512-D re-ID gallery on-device, streaming only derived events to Kafka + TimescaleDB (~99% less bandwidth).',
      'On-device Phi-3 Mini SLM answers owner queries in Hindi/Hinglish, drives churn alerts, and supports machine unlearning ("right to be forgotten").',
    ],
    repo: 'https://github.com/TechIT0104/retailsense',
    accent: 'blood',
  },
  {
    id: 'adibf',
    title: 'ADIBF',
    subtitle: 'Dual-Intelligence Fraud Detection',
    tags: ['ml'],
    summary:
      'Fraud detection that pairs an FT-Transformer risk model with FinBERT sentiment and a DQN decision agent, on 590K real transactions.',
    loot: ['590K transactions', '~26% lower FPR', '7 baselines'],
    stack: ['Python', 'PyTorch', 'FT-Transformer', 'FinBERT', 'Stable-Baselines3 (DQN)', 'XGBoost'],
    points: [
      'Fraud detection on IEEE-CIS (590K transactions) pairing an FT-Transformer risk model with a FinBERT sentiment module through a learnable sentiment-weighted threshold and a DQN decision agent.',
      'Reproducible, leakage-free pipeline (chronological splits, train-only SMOTE and scaling, seeded runs), benchmarked against 7 baselines with ablations and SHAP.',
      'A controlled-coupling gamma sweep shows about 26% lower false-positive rate with recall preserved; ships with tests, YAML configs and a one-click Colab notebook.',
    ],
    repo: 'https://github.com/TechIT0104/adibf',
    accent: 'ocean',
  },
  {
    id: 'dynamickv',
    title: 'DynamicKV',
    subtitle: 'Scalable NoSQL Key-Value Store',
    tags: ['systems'],
    summary: 'A NoSQL key-value engine in modern C++17 with Robin-Hood hashing, Bloom-filtered on-disk segments and a thread-safe REST API.',
    loot: ['C++17', 'Robin-Hood hashing', 'Bloom filters'],
    stack: ['C++17', 'Crow', 'Robin-Hood Hashing', 'Bloom Filters'],
    points: [
      'NoSQL engine in modern C++17 with a custom Robin-Hood hashing HashMap for fast in-memory lookups.',
      'Segmented on-disk storage with per-segment Bloom filters and tunable sizing.',
      'Thread-safe REST API over HTTP via Crow for concurrent reads and writes.',
    ],
    repo: 'https://github.com/CosmikBlunder/DynamicKV',
    accent: 'hero',
  },
  {
    id: 'amazon-ml-2025',
    title: 'Amazon ML Challenge 2025',
    subtitle: 'Smart Product Pricing',
    tags: ['competition', 'ml'],
    badge: 'Top ~150',
    summary: 'Predicted e-commerce prices from catalog text and product images: a multimodal regression over 75K listings, optimised for SMAPE.',
    loot: ['Top ~150', '75K listings', 'Text + image'],
    stack: ['Python', 'Pandas', 'NLP', 'Computer Vision', 'Multimodal ML'],
    points: [
      'Predicted e-commerce prices from catalog text and product images, a multimodal regression task.',
      'Pipeline fusing NLP text features with image features over 75K listings, optimised for SMAPE.',
      'Finished in the top ~150 on the national leaderboard.',
    ],
    repo: 'https://github.com/TechIT0104/MLChallange',
    accent: 'ocean',
  },
  {
    id: 'gpai',
    title: 'GPAI',
    subtitle: 'Citation-Grounded STEM Tutor (RAG)',
    tags: ['competition', 'ml'],
    summary: "A private RAG tutor that answers only from a student's own material, citing the exact document, page and chunk.",
    loot: ['Exact citations', 'Runs fully local', 'SymPy-verified'],
    stack: ['Python', 'Streamlit', 'RAG', 'ChromaDB', 'Ollama'],
    points: [
      "GPAI Case-Based Hackathon: a tutor that answers strictly from a student's own uploaded material with exact [doc | page | chunk] citations.",
      'RAG pipeline: PyMuPDF/Tesseract ingestion, sentence-transformer embeddings in ChromaDB, SymPy-verified answers.',
      'Runs fully private on local Ollama (OpenAI/Gemini optional) and exports to PDF/PPT.',
    ],
    repo: 'https://github.com/TechIT0104/GPAI',
    accent: 'hero',
  },
  {
    id: 'emotisense',
    title: 'EmotiSense',
    subtitle: 'Multi-Modal Emotion Recognition',
    tags: ['ml'],
    summary: 'Real-time emotion recognition that fuses facial expressions with ECG and GSR signals on a Raspberry Pi.',
    loot: ['96.45% accuracy', '< 115 ms', '10–15 FPS'],
    stack: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI', 'Raspberry Pi'],
    points: [
      'Real-time emotion recognition fusing facial expressions, ECG and GSR: 96.45% accuracy across 4 states.',
      '10 biosignal features, Random Forest (96.39%), 10–15 FPS inference, under 115 ms latency.',
      'Adaptive Raspberry Pi 4 layer auto-detects sensors (multi-modal or FER-only).',
    ],
    repo: 'https://github.com/TechIT0104/EmotiSense',
    accent: 'blood',
  },
  {
    id: 'darkweb',
    title: 'Dark-Web Marketplace Fraud Detection',
    subtitle: 'Economics Term Paper · Fraud Analytics',
    tags: ['ml'],
    summary: 'Multi-modal fraud detection over 109,598 Agora listings, fusing NLP, node2vec graph embeddings and Isolation Forest.',
    loot: ['109,598 listings', '98.9% AUC', '78% precision'],
    stack: ['Python', 'scikit-learn', 'node2vec', 'Streamlit'],
    points: [
      'Multi-modal fraud detection across 109,598 Agora dark-web listings (104 categories, 2,815 vendors).',
      'Fused NLP (TF-IDF + LogReg, 98.9% AUC), node2vec graph embeddings and Isolation Forest over 1,099 features.',
      'Blockchain enrichment (BlockCypher) + weighted ensemble gives explainable alerts at 78% precision.',
    ],
    repo: 'https://github.com/TechIT0104/ECO_TERM_PAPER',
    accent: 'gold',
  },
  {
    id: 'nyayasetu',
    title: 'NyayaSetu',
    subtitle: 'AI-Powered Legal Intelligence',
    tags: ['fullstack', 'ml'],
    summary: 'A legal-research assistant that surfaces the most relevant Supreme Court precedents and translates hearings live from English to Hindi.',
    loot: ['Top-5 precedents', 'EN → HI speech'],
    stack: ['Next.js', 'TypeScript', 'Gemini 2.0 Flash', 'Speech-to-Text'],
    points: [
      'Legal-research assistant surfacing the 5 most relevant Supreme Court precedents per query.',
      'Judgment predictor + NyayKaksh: real-time English to Hindi speech translation with per-sentence AI analysis.',
      'Google Gemini 2.0 Flash for case analysis and follow-up Q&A behind a Next.js + TypeScript UI.',
    ],
    repo: 'https://github.com/TechIT0104/Masterblasters',
    accent: 'hero',
  },
  {
    id: 'finteq',
    title: 'InvestorPulse / FinTeQ',
    subtitle: 'Stock Recommendation Platform',
    tags: ['fullstack'],
    summary: 'A full-stack fintech platform serving explainable, risk-labelled stock recommendations.',
    loot: ['5-level risk model', 'SHAP explanations'],
    stack: ['Next.js 14', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    points: [
      'Full-stack fintech platform serving explainable, risk-labelled stock recommendations.',
      'FastAPI + Yahoo Finance + a Next.js dashboard, containerised with Docker, Postgres and Redis.',
      '5-level risk model with SHAP explanations, deployed to Vercel and Render.',
    ],
    repo: 'https://github.com/CosmikBlunder/FinTeQ',
    accent: 'ocean',
  },
  {
    id: 'advait',
    title: 'Advait',
    subtitle: 'One Nation, One Platform',
    tags: ['fullstack'],
    summary: 'A civic platform that matches citizens to government schemes, with KYC sign-up and a gamified good-deeds leaderboard.',
    loot: ['Scheme matching', 'KYC + sessions'],
    stack: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Cheerio'],
    points: [
      'Full-stack civic platform (Node/Express/MongoDB/EJS) with KYC signup and bcrypt + session auth.',
      'Recommendation engine using Axios + Cheerio to scrape services.india.gov.in and match users to schemes.',
      'NEKI, a gamified module rewarding good deeds with points and a live leaderboard.',
    ],
    repo: 'https://github.com/CosmikBlunder/Advait',
    accent: 'hero',
  },
]

// Trophy room — headline numbers above the bounty board. `to` counts up; `text` is shown as-is.
export const trophies = [
  { to: 44, prefix: 'AIR ', label: 'Amazon ML Challenge 2026', note: 'of 32,000+ teams' },
  { text: ETERNAL.place, label: 'Eternal Hackathon 2026', note: `among ${ETERNAL.teams} teams`, pending: !ETERNAL.final },
  { to: 1827, label: 'Codeforces', note: 'Expert, max rating' },
  { to: 1996, label: 'LeetCode', note: 'Knight' },
  { to: 4071, prefix: 'AIR ', label: 'JEE Mains', note: 'top 0.5%' },
  { to: 700, suffix: '+', label: 'Problems solved', note: 'across CP platforms' },
]

// "Bounty board" — achievement categories. Items may be strings or
// { text, pending: true } for results that are not final yet.
export const achievements = [
  {
    group: 'ML Competitions & Hackathons',
    items: [
      'Amazon ML Challenge 2026: AIR 44 among 32,000+ teams.',
      { text: `Eternal Hackathon 2026: ${eternalLine} with DropSync.${ETERNAL.final ? '' : ' Final results awaited.'}`, pending: !ETERNAL.final },
      'EudiaXIIITA Hackathon: Top 10.',
      'Amazon ML Challenge 2025: top ~150 nationally.',
      'Tata AI Challenge 2026: rank 134. Flipkart GRID 7.0: semifinalist.',
    ],
  },
  {
    group: 'Competitive Programming',
    items: [
      'Codeforces Expert, max rating 1827 (handle TechIT010604).',
      'LeetCode Knight, rating 1996; 237 / 28,244 in Weekly Contest 455 (top 1%).',
      'CodeChef 3-star, rating 1681; 618 / 18,797 in Starters 193D.',
      'IICPC Regional rank 450. 700+ problems solved across platforms.',
    ],
  },
  {
    group: 'Research',
    items: [
      'B.Tech thesis: Learning When to Ask the LLM (multilingual historical entity linking). Publication forthcoming.',
      '+8.2 pp macro score over MHEL-LLaMo, better on all 12 test sets, with 61% fewer LLM calls.',
      'Built a live, in-browser demo of the trained reranker and router.',
    ],
  },
  {
    group: 'Academics',
    items: [
      'JEE Mains: AIR 4,071 (top 0.5%).',
      'JEE Advanced: AIR 8,418.',
      'Class XII (CBSE): 96%.',
      'Class X (CBSE): 96.4%.',
    ],
  },
  {
    group: 'Leadership',
    items: [
      'Led teams across hackathons: Tata AI Challenge, Flipkart GRID, Amazon ML Challenge and GPAI.',
      "Overall Coordinator, Effervescence'25, IIIT-A's annual cultural fest.",
      'Organizing team, TEDxIIITA 2023.',
      'Represented Madhya Pradesh in the Know Your Country competition by Gandhi Global Family.',
    ],
  },
  {
    group: 'Speaking & Sports',
    items: [
      'Winner, IIIT-A Model UN 2023. 3× state-level winner of the Bharat Ko Jano national quiz.',
      'Performed original Hindi poetry before an audience of 3,000+.',
      'State-level volleyball (Madhya Pradesh); division-level chess (Ujjain) and table tennis.',
    ],
  },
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
  { src: asset('images/gallery/g0-eternal.jpg'), caption: 'Winners, Eternal Hackathon 2026 (team CosmicBlunder)' },
  { src: asset('images/gallery/g1.jpg'), caption: 'Speaking at Model UN' },
  { src: asset('images/gallery/g2.jpg'), caption: 'Model UN, in committee' },
  { src: asset('images/gallery/g3.jpg'), caption: 'On the main stage' },
  { src: asset('images/gallery/g4.jpg'), caption: "Hosting Effervescence'25" },
  { src: asset('images/gallery/g5.jpg'), caption: 'Anchoring an event' },
  { src: asset('images/gallery/g6.jpg'), caption: 'Performing on stage' },
  { src: asset('images/gallery/g7.jpg'), caption: 'Addressing the audience' },
  { src: asset('images/gallery/g8.jpg'), caption: 'A crowd of thousands' },
]

// Exposed for small UI bits (e.g. the ribbon) that mention pending results.
export const results = { eternal: ETERNAL, paperUrl: PAPER_URL }

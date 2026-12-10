export type SectionCode = "ALL" | "S.I.S." | "STRU" | "ENG";

export const SECTION_COLORS: Record<
  "S.I.S." | "STRU" | "ENG" | "CMPT CTRL",
  string
> = {
  "S.I.S.": "#32A89C",
  STRU: "#D99B26",
  ENG: "#E65525",
  "CMPT CTRL": "#1A1B1E",
};

export interface ProjectMetric {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface ExperimentLog {
  index: string;
  catalogId: string;
  section: Exclude<SectionCode, "ALL">;
  sectionName: string;
  year: string;
  title: string;
  summary: string;
  keyMetric: string;
  /**
   * Optional path or URL to a real project image or figure (e.g. "/assets/projects/sample.png").
   * Rendered inside the Specification Dossier modal when populated.
   */
  imageUrl: string;
  metrics: ProjectMetric[];
  techStack: string[];
  repoUrl: string;
  demoUrl: string;
  demoLabel?: string;
  dossier: {
    objective: string;
    methodology: string[];
    architectureNotes: string;
  };
}

export interface EquipmentSpecItem {
  code: string;
  name: string;
  details: string;
}

export interface EquipmentColumn {
  id: string;
  sectionCode: Exclude<SectionCode, "ALL">;
  title: string;
  subtitle: string;
  items: EquipmentSpecItem[];
}

export interface ClearanceRecord {
  id: string;
  period: string;
  category: string;
  institution: string;
  role: string;
  details: string;
  certificatePath?: string;
  certificateLabel?: string;
  isPlaceholder?: boolean;
}

export const PROFILE_DATA = {
  dossierId: "SDP-777",
  departmentCode: "CMPT CTRL",
  organization: "RHINE LAB",
  fullName: "Satya Darma Padmakumara",
  discipline: "Computer Science & Statistics",
  degreeLabel: "Double Degree · BINUS University",
  cohortSummary: "2023–2027 · GPA 3.75 / 4.00",
  bio: "Third-year Double Degree student in Computer Science and Statistics at BINUS University. My work focuses on quantitative analytics, credit risk and factor modeling, deep learning, and fault-tolerant systems built for production.",
  location: "Jakarta Barat, Indonesia",
  coordinates: "6.2019° S, 106.7812° E",
  email: "satyadarma511@gmail.com",
  githubUrl: "https://github.com/thestardustman",
  githubHandle: "@thestardustman",
  linkedinUrl: "https://www.linkedin.com/in/satya-darma-padmakumara/",
  cvPath: "/cv/Satya_Darma_Padmakumara_CV.pdf",
  audioTrack: {
    path: "/assets/arknights/ad_astra.mp3",
    title: "Ad Astra",
    frequency: "1420.405 MHz",
  },
};

export const NAV_LINKS = [
  { index: "01", label: "Index", href: "#archives" },
  { index: "02", label: "Specifications", href: "#specs" },
  { index: "03", label: "Curriculum", href: "#records" },
  { index: "04", label: "Contact", href: "#comms" },
];

export const SECTION_FILTERS: {
  id: SectionCode;
  label: string;
  fullName: string;
}[] = [
  { id: "ALL", label: "All", fullName: "All Sections" },
  { id: "S.I.S.", label: "S.I.S.", fullName: "Statistics & Quant" },
  { id: "STRU", label: "STRU", fullName: "ML & Data" },
  { id: "ENG", label: "ENG", fullName: "Systems & IT" },
];

export const EXPERIMENT_LOGS: ExperimentLog[] = [
  {
    index: "01",
    catalogId: "CW-01",
    section: "STRU",
    sectionName: "ML & Data",
    year: "2026",
    title: "Indonesian BNPL Credit Risk & Profit Engine",
    summary:
      "Credit underwriting warehouse, isotonic probability calibration, and Rupiah expected-loss optimizer across 49,760 BNPL loans.",
    keyMetric: "ROC-AUC 0.8575 · Rp 3,25 M Profit",
    imageUrl: "",
    metrics: [
      { label: "OOT Discrimination", value: "ROC-AUC 0.8575 · PR-AUC 0.5773" },
      { label: "Optimal Cutoff (t* = 0.14)", value: "Rp 3,25 M Profit · 4.83% NPL" },
      { label: "Gain vs. Naive 0.50", value: "+Rp 565,48 Jt · −3.38 pp NPL" },
    ],
    techStack: [
      "DuckDB",
      "SQL",
      "XGBoost",
      "SHAP",
      "Scikit-Learn",
      "Pydantic",
      "Pandera",
      "Pytest",
    ],
    repoUrl:
      "https://github.com/thestardustman/id-fintech-data-portfolio/tree/main/02-bnpl-credit-risk-engine",
    demoUrl:
      "https://thestardustman.github.io/id-fintech-data-portfolio/02-bnpl-credit-risk-engine/",
    demoLabel: "Live Validation Report",
    dossier: {
      objective:
        "Engineer zero-leakage repeat-borrower behavioral features across 18 origination months, calibrate XGBoost default probabilities, and find the Rupiah profit-maximizing approval cutoff under an 8.0% 90+ DPD portfolio cap.",
      methodology: [
        "Audited 52,246 raw records down to 49,760 clean loans across 27,500 borrowers, splitting strictly out-of-time (months 16–18; 3,800 disjoint new OOT borrowers).",
        "Benchmarked interpretable Logistic Regression against Isotonic-calibrated XGBoost inside TRAIN_CV, achieving OOT ROC-AUC 0.8575, PR-AUC 0.5773, Brier 0.0733, and ECE 0.0087.",
        "Optimized approval threshold t* = 0.14 (79.9% approval, 4.83% NPL) to generate Rp 3,25 M net OOT profit, saving Rp 565,48 Jt in losses versus naive 0.50 thresholding.",
      ],
      architectureNotes:
        "Built around an embedded DuckDB underwriting warehouse, Pydantic/Pandera schema contracts, TreeSHAP applicant underwriting dossiers (Approve / Manual Review / Reject), static HTML validation report on GitHub Pages, and Pytest + Hypothesis automated tests.",
    },
  },
  {
    index: "02",
    catalogId: "CW-02",
    section: "S.I.S.",
    sectionName: "Statistics & Quant",
    year: "2026",
    title: "IDX LQ45 Quantitative Factor & Risk Engine",
    summary:
      "Point-in-time DuckDB factor warehouse and multi-factor portfolio risk engine across 45 IDX LQ45 blue-chip equities under 25 bps costs.",
    keyMetric: "10.83% Net CAGR · IR 0.614",
    imageUrl: "",
    metrics: [
      { label: "Composite Net (25 bps)", value: "10.83% CAGR · Sharpe 0.397" },
      { label: "Active Risk & Hit Rate", value: "IR 0.614 · 63.3% Monthly Hit" },
      { label: "Investable Panel", value: "57,824 Rows · 45 LQ45 Stocks" },
    ],
    techStack: [
      "DuckDB",
      "SQL",
      "Python",
      "Pydantic",
      "Pandera",
      "Plotly",
      "Matplotlib",
      "Pytest",
    ],
    repoUrl:
      "https://github.com/thestardustman/id-fintech-data-portfolio/tree/main/03-idx-lq45-quant-tracker",
    demoUrl:
      "https://thestardustman.github.io/id-fintech-data-portfolio/03-idx-lq45-quant-tracker/",
    demoLabel: "Live Factor Tearsheet",
    dossier: {
      objective:
        "Enforce zero-leakage point-in-time equity factor construction on Indonesia Stock Exchange (IDX) LQ45 constituents and measure which signals survive realistic 25 bps one-way brokerage, levy, and slippage costs.",
      methodology: [
        "Cleaned 58,695 raw daily OHLCV rows to 57,824 valid records (98.52% retention) across 1,042 trading days (2021–2025) with an ADTV >= Rp 5,00 M trailing liquidity filter.",
        "Evaluated 12-1M Momentum, Low-Volatility, Liquidity, and a 40/35/25 Composite portfolio against the cap-weighted LQ45 benchmark (8.79% CAGR, Sharpe 0.270, MaxDD −24.02%).",
        "Verified monthly composite rebalancing delivers 10.83% net CAGR (Sharpe 0.397, IR 0.614, MaxDD −22.11%, Rp 152,97 M net NAV) and remains ahead of benchmark up to 60 bps one-way costs.",
      ],
      architectureNotes:
        "Modular SQL + Python research engine with DuckDB point-in-time storage, Pandera validation, CLI backtester, and an interactive Plotly HTML tearsheet published via GitHub Pages.",
    },
  },
  {
    index: "03",
    catalogId: "CW-03",
    section: "S.I.S.",
    sectionName: "Statistics & Quant",
    year: "2026",
    title: "Indonesian E-Commerce Retention & Cashback A/B Engine",
    summary:
      "DuckDB analytics warehouse, RFM segmentation, and statistical A/B experimentation engine evaluating a Rp 20.000 cashback promo across 101,936 orders.",
    keyMetric: "+4.32 pp Retention · +21.4% ROI",
    imageUrl: "",
    metrics: [
      { label: "30-Day Retention Lift", value: "+4.32 pp (p = 4.67e-11)" },
      { label: "Incremental GMV (ITT)", value: "Rp 488,32 Jt (p = 3.77e-42)" },
      { label: "Net Profit & Verdict", value: "Rp 12,91 Jt · +21.4% ROI (SHIP)" },
    ],
    techStack: [
      "DuckDB",
      "SQL",
      "Python",
      "SciPy",
      "Streamlit",
      "Plotly",
      "Pytest",
    ],
    repoUrl:
      "https://github.com/thestardustman/id-fintech-data-portfolio/tree/main/01-ecommerce-retention-ab",
    demoUrl: "https://thestardustman-id-ecommerce-retention-ab.streamlit.app/",
    demoLabel: "Live Streamlit App",
    dossier: {
      objective:
        "Diagnose marketplace buyer retention, funnel drop-off, and whether shipping a Rp 20.000 cashback incentive yields statistically valid retention lift and positive net Rupiah profit.",
      methodology: [
        "Deduplicated 107,186 raw events to 101,936 clean paid orders across 35,000 users (Rp 23,05 M GMV, Rp 226.121 AOV) with a right-censoring guard excluding incomplete trailing cohorts.",
        "Built deterministic NTILE(4) RFM segments and View-to-Paid funnel diagnostics (15.13% CVR; primary 60.1% drop-off at Add-to-Cart).",
        "Audited 10,000 vs 10,000 A/B assignment via SRM Chi-Square (p = 1.000), Welch's t-test, and Bonferroni city-tier slices, confirming +4.32 pp retention lift and Rp 12,91 Jt net incremental profit (+21.4% ROI -> SHIP).",
      ],
      architectureNotes:
        "Standalone DuckDB SQL transforms paired with Python SciPy experimentation statistics, automated Pytest checks, and a live Streamlit executive dashboard with interactive promo ROI simulation.",
    },
  },
  {
    index: "04",
    catalogId: "CW-04",
    section: "ENG",
    sectionName: "Systems & IT",
    year: "2026",
    title: "Proactive Self-Healing Microservices Framework",
    summary:
      "Telemetry-driven Docker and Nginx payment gateway framework detecting memory-leak gradients before OOM for zero-downtime container recovery.",
    keyMetric: "ΔM/Δt Detector · Nginx Failover",
    imageUrl: "",
    metrics: [
      { label: "Anomaly Trigger", value: "Memory Gradient ΔM/Δt" },
      { label: "Recovery Flow", value: "Nginx Drain + Docker Rebuild" },
      { label: "Observability", value: "Live SSE Dashboard · Locust" },
    ],
    techStack: ["Python", "Docker SDK", "Nginx", "Flask", "Locust", "SSE"],
    repoUrl: "https://github.com/thestardustman/self-healing-microservices",
    demoUrl: "",
    dossier: {
      objective:
        "Prevent Out-of-Memory (OOM) cascading failures in containerized payment gateways by detecting abnormal memory growth trends ahead of hard crashes and executing automated zero-downtime replacement.",
      methodology: [
        "Built a Python telemetry agent polling the Docker Engine SDK every Δt seconds to compute memory growth gradients ΔM/Δt across sustained detection windows.",
        "Upon threshold breach, dynamically marked the degrading upstream Flask node down in nginx.conf and reloaded Nginx to drain in-flight connections gracefully.",
        "Orchestrated automated container stop, clean rebuild, traffic restoration, and Locust load-test validation with CSV recovery metrics and live Server-Sent Events (SSE) telemetry.",
      ],
      architectureNotes:
        "Implemented as the proof-of-concept architecture for the Software Engineering research paper 'A Proactive Telemetry-Driven Self-Healing Framework for Containerized Payment Gateways'.",
    },
  },
  {
    index: "05",
    catalogId: "CW-05",
    section: "STRU",
    sectionName: "ML & Data",
    year: "2026",
    title: "Indonesian Sentiment Analysis (PyTorch Bi-LSTM)",
    summary:
      "Bidirectional LSTM neural classifier and Streamlit web app for Indonesian text sentiment analysis with custom vocabulary encoding and saved PyTorch weights.",
    keyMetric: "PyTorch Bi-LSTM · Live App",
    imageUrl: "",
    metrics: [
      { label: "Architecture", value: "Bi-LSTM + Avg Pooling" },
      { label: "Training Setup", value: "15 Epochs · Custom Vocab" },
      { label: "Deployment", value: "PyTorch Weights + Streamlit" },
    ],
    techStack: ["Python", "PyTorch", "Bi-LSTM", "NLP", "Streamlit"],
    repoUrl: "https://github.com/thestardustman/asg-textmining-sesi12",
    demoUrl: "https://satya-asg-textmining-sesi12.streamlit.app/",
    demoLabel: "Live Streamlit App",
    dossier: {
      objective:
        "Classify Indonesian-language review text into positive or negative sentiment using a lightweight Bidirectional LSTM model served through an interactive web interface.",
      methodology: [
        "Preprocessed Indonesian review text and built a custom word-to-index vocabulary mapping (vocab.json) for consistent sequence tokenization.",
        "Trained a PyTorch Bidirectional LSTM with a learned word-embedding layer and global average pooling across 15 epochs.",
        "Exported trained model weights (model.pth) and evaluation logs (metrics.json) into a self-contained Streamlit inference application.",
      ],
      architectureNotes:
        "Clean separation between model definition (model_def.py), offline training script (train.py), serialized vocabulary/weights, and live Streamlit UI (app.py).",
    },
  },
  {
    index: "06",
    catalogId: "CW-06",
    section: "ENG",
    sectionName: "Systems & IT",
    year: "2026",
    title: "Pathfinder Interactive Skill-Tree Tracker",
    summary:
      "Graph-based learning and career progression tracker built with React Flow, Dagre auto-layout, cycle validation, per-tree XP, and JSON state backup.",
    keyMetric: "React Flow · Dagre DAG · Zustand",
    imageUrl: "",
    metrics: [
      { label: "Graph Canvas", value: "@xyflow/react + Dagre Layout" },
      { label: "Validation & State", value: "Cycle Check · Zustand · JSON" },
      { label: "Built-In Presets", value: "7 Node Types · 8 Career Trees" },
    ],
    techStack: [
      "React 18",
      "Vite",
      "React Flow",
      "Dagre",
      "Zustand",
      "Framer Motion",
    ],
    repoUrl: "https://github.com/thestardustman/pathfinder",
    demoUrl: "",
    dossier: {
      objective:
        "Model structured career and technical learning roadmaps as directed acyclic skill graphs with automated topological layout, prerequisite validation, and XP progression tracking.",
      methodology: [
        "Implemented an interactive node-edge editor on @xyflow/react with Dagre top-to-bottom and left-to-right auto-layout plus circular dependency guards.",
        "Designed 7 typed node schemas (Skill, Goal, Milestone, Certification, Project, Experience, Custom) and 8 starter templates including Data Scientist, Quantitative Analyst, and AI/ML Engineer.",
        "Added Zustand persistence with localStorage auto-save, multi-character profiles, per-tree XP dashboards, and full/single-tree JSON import/export.",
      ],
      architectureNotes:
        "Client-side React 18 + Vite application engineered with clean state separation between graph topology, progression analytics, and portable JSON serialization.",
    },
  },
];

export const EQUIPMENT_SPECS: EquipmentColumn[] = [
  {
    id: "QUANT",
    sectionCode: "S.I.S.",
    title: "Quantitative & Statistical",
    subtitle: "Scientific Investigation Section",
    items: [
      {
        code: "01.1",
        name: "Experimentation & Hypothesis Testing",
        details: "A/B Testing, SRM Audits, Chi-Square, Welch's t-test, Bonferroni",
      },
      {
        code: "01.2",
        name: "Quantitative Risk & Factor Research",
        details: "Multi-Factor Equity Modeling, Sharpe/IR, Drawdown & Cost Drag",
      },
      {
        code: "01.3",
        name: "Stochastic & Time-Series Modeling",
        details: "ARIMA, ARIMAX, NNAR, GLM/Regression, Stationarity Diagnostics",
      },
      {
        code: "01.4",
        name: "Statistical Computing Suite",
        details: "R Programming, SciPy, Statsmodels, SPSS, Quantitative Reporting",
      },
    ],
  },
  {
    id: "ML_DATA",
    sectionCode: "STRU",
    title: "Machine Learning & Data",
    subtitle: "Structural Section",
    items: [
      {
        code: "02.1",
        name: "Credit Risk & Calibrated ML",
        details: "XGBoost, TreeSHAP, Isotonic Calibration, Expected-Loss Cutoffs",
      },
      {
        code: "02.2",
        name: "Analytics Engineering & Warehousing",
        details: "DuckDB, Point-in-Time SQL Transforms, Pydantic, Pandera",
      },
      {
        code: "02.3",
        name: "Python Scientific & BI Stack",
        details: "Scikit-Learn, PyTorch, Pandas, NumPy, Plotly, Streamlit",
      },
      {
        code: "02.4",
        name: "Deep Learning & NLP",
        details: "PyTorch, Bidirectional LSTM, Word Embeddings, Sequence Modeling",
      },
    ],
  },
  {
    id: "SYSTEMS",
    sectionCode: "ENG",
    title: "Systems & Software",
    subtitle: "Engineering Section",
    items: [
      {
        code: "03.1",
        name: "Core & Application Languages",
        details: "Python, TypeScript, JavaScript, C, Java, SQL",
      },
      {
        code: "03.2",
        name: "Web & Interactive Interfaces",
        details: "Next.js, React 18, React Flow, Zustand, Laravel, Tailwind CSS",
      },
      {
        code: "03.3",
        name: "Infrastructure, Telemetry & QA",
        details: "Docker SDK, Nginx Reverse Proxy, Locust, Pytest, GitHub Actions",
      },
      {
        code: "03.4",
        name: "Languages",
        details: "English (IELTS ~7), Chinese (HSK ~2), Indonesian (Native)",
      },
    ],
  },
];

export const CLEARANCE_RECORDS: ClearanceRecord[] = [
  {
    id: "01",
    period: "2023–Present",
    category: "Education",
    institution: "Bina Nusantara University (BINUS)",
    role: "Double Degree in Computer Science & Statistics (Binusian 2027)",
    details:
      "Dual-discipline curriculum spanning algorithms, software engineering, probability theory, and statistical modeling. Cumulative GPA: 3.75 / 4.00.",
  },
  {
    id: "02",
    period: "Sep 2026",
    category: "Symposium",
    institution: "International Joint Student Research Symposium 2026 (IJSRS)",
    role: "Research Presenter (BINUS, KTH, USM, UM, PUP, TAR UMT)",
    details:
      "Presented undergraduate research at the International Joint Student Research Symposium hosted by BINUS University School of Computer Science (21–25 September 2026).",
    certificatePath: "/assets/certs/ijsrs-2026-presenter.pdf",
    certificateLabel: "View Certificate (PDF)",
  },
  {
    id: "03",
    period: "2025",
    category: "Symposium",
    institution: "Himpunan Mahasiswa Statistika (HIMSTAT)",
    role: "Staff, Competition Division (HIMSTAT SPSS 2025)",
    details:
      "Authored competition themes, analytical prompts, and technical guidelines for the infographic competition; coordinated event execution and jury liaison.",
  },
  {
    id: "04",
    period: "2024–2025",
    category: "Leadership",
    institution: "Himpunan Mahasiswa Statistika (HIMSTAT)",
    role: "Activist, Education & Technology Division",
    details:
      "Managed structured kelas responsi peer-instruction sessions to strengthen cohort mastery across quantitative coursework.",
  },
  {
    id: "05",
    period: "2023–2025",
    category: "Operations",
    institution: "Keluarga Mahasiswa Buddhis Dhammavaddhana (KMBD)",
    role: "Creative Media Activist & Fundraising Staff (Waisak Puja 2568 B.E.)",
    details:
      "Produced event visual campaigns, mentored incoming activists, and conducted external sponsor outreach.",
  },
];

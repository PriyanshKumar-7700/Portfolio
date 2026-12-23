export const PROFILE = {
  brand: 'PriyanshKumar',
  name: 'Priyansh Kumar',
  role: 'B.Tech CSE (Data Science) · Data Analytics & Software Developer',
  subRole: 'IILM University, Greater Noida (2023 – 2027)',
  valueProposition:
    'Computer Science student (Data Science specialization) building Python data pipelines, SQL analytics workflows, cloud-backed Flask/AWS S3 applications, and React web experiences.',
  aboutSummary:
    'Computer Science student (Data Science specialization) with hands-on experience in Python, SQL and data analysis. Built data pipelines and cloud-backed applications using Flask and AWS S3, and a React portfolio website. Seeking internship and contract opportunities in data analytics and software development.',
  email: 'priyanshkumar21jul@gmail.com',
  phone: '+91 79030 37700',
  phoneHref: 'tel:+917903037700',
  location: 'Greater Noida, India',
  availability: 'Open to Opportunities',
  avatar: '/profile.jpg',
  initials: 'PK',
  portfolioUrl: 'https://priyansh-kumar-7700.vercel.app',
  portfolioDisplay: 'priyansh-kumar-7700.vercel.app',
  socials: {
    linkedin: 'https://linkedin.com/in/priyansh-kumar-326487302',
    github: 'https://github.com',
    leetcode: 'https://leetcode.com',
  },
};

export const HIGHLIGHTS = [
  {
    label: 'Degree',
    value: 'B.Tech CSE (Data Science)',
    detail: 'IILM University, Greater Noida · 2023–2027',
  },
  {
    label: 'Problem Solving',
    value: '100+ LeetCode Solved',
    detail: 'Data Structures & Algorithms practice',
  },
  {
    label: 'Core Focus',
    value: 'Data, AI/LLM & Backend',
    detail: 'Python, SQL, Flask, AWS S3, React',
  },
  {
    label: 'Certifications',
    value: '4+ Verified Certs',
    detail: 'Deloitte, Google Cloud, Great Learning',
  },
];

export const COURSEWORK = [
  'Python',
  'DSA',
  'DBMS',
  'Mathematics for Data Science',
  'Probability & Statistics',
  'Data Visualization',
  'Big Data Analytics',
  'AI Fundamentals',
  'Deep Learning',
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Languages & Problem Solving',
    subtitle: 'Core programming, algorithms, and web foundations',
    skills: [
      { name: 'Python', badge: 'Py' },
      { name: 'SQL', badge: 'SQL' },
      { name: 'Java', badge: 'Jv' },
      { name: 'C', badge: 'C' },
      { name: 'C++', badge: 'C++' },
      { name: 'JavaScript', badge: 'JS' },
      { name: 'DSA (100+ LeetCode)', badge: 'DSA' },
    ],
  },
  {
    id: 'web',
    title: 'Web, Backend & Cloud',
    subtitle: 'Full-stack interfaces, REST APIs, and object storage',
    skills: [
      { name: 'React', badge: 'Re' },
      { name: 'Flask', badge: 'Fl' },
      { name: 'REST APIs', badge: 'API' },
      { name: 'AWS S3', badge: 'S3' },
      { name: 'Node.js', badge: 'Nd' },
      { name: 'HTML & CSS', badge: 'Web' },
      { name: 'Git & GitHub', badge: 'Git' },
      { name: 'Vercel', badge: 'Vcl' },
    ],
  },
  {
    id: 'data',
    title: 'Data Analysis, ML & Databases',
    subtitle: 'EDA, predictive modeling, and relational schema design',
    skills: [
      { name: 'Pandas & NumPy', badge: 'Pd' },
      { name: 'Matplotlib & Seaborn', badge: 'Viz' },
      { name: 'Power BI', badge: 'BI' },
      { name: 'Excel (Pivot Tables, VLOOKUP)', badge: 'XL' },
      { name: 'EDA & Statistical Analysis', badge: 'EDA' },
      { name: 'Feature Engineering', badge: 'FE' },
      { name: 'Scikit-learn', badge: 'ML' },
      { name: 'Regression, Trees & K-Means', badge: 'Mod' },
      { name: 'Model Evaluation & Tuning', badge: 'Val' },
      { name: 'MySQL & Schema Design', badge: 'My' },
      { name: 'Query Optimization & DBMS', badge: 'DB' },
    ],
  },
  {
    id: 'ai',
    title: 'AI / LLM Engineering',
    subtitle: 'Modern LLM integrations and retrieval-augmented pipelines',
    skills: [
      { name: 'LLM Integration (Gemini / OpenAI)', badge: 'LLM' },
      { name: 'Prompt Engineering', badge: 'Prm' },
      { name: 'RAG Concepts & Pipeline Design', badge: 'RAG' },
      { name: 'LangChain / LlamaIndex (Basic)', badge: 'LC' },
    ],
  },
];

export const RESUME_SKILL_ROWS = [
  { label: 'Languages', value: 'Python, SQL, Java, C' },
  {
    label: 'Data Analysis & Visualization',
    value:
      'Pandas, NumPy, Matplotlib, Seaborn, Power BI, Excel (Pivot Tables, VLOOKUP), EDA, Statistical Analysis, Feature Engineering',
  },
  {
    label: 'Machine Learning',
    value:
      'Scikit-learn, Linear & Logistic Regression, Decision Trees, Random Forest, K-Means Clustering, Model Evaluation & Tuning',
  },
  {
    label: 'Databases',
    value: 'MySQL, Normalized Schema Design, Query Optimization, Data Integration',
  },
  { label: 'Backend & Cloud', value: 'Flask, REST APIs, AWS S3' },
  {
    label: 'Problem Solving',
    value: 'Data Structures & Algorithms (100+ LeetCode problems solved)',
  },
  { label: 'Web Development', value: 'React (portfolio website)' },
  {
    label: 'AI / LLM',
    value:
      'LLM Integration (Gemini / OpenAI APIs), Prompt Engineering, RAG concepts & pipeline design, LangChain / LlamaIndex (basic)',
  },
  { label: 'Tools', value: 'Git, GitHub, Vercel' },
];

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'AI / Data Science', 'Cloud'];

export const PROJECTS = [
  {
    id: 'fault-aware-fars',
    title: 'Fault-Aware Cloud Architecture & FARS Scheduler',
    year: '2026',
    paperBadge: 'IEEE ICICDSE 2027 · v1.1.0',
    categories: ['AI / Data Science', 'Cloud'],
    tagline: 'Early-warning HDFS log risk scoring and proactive SimPy scheduling console',
    description:
      'Engineered a leakage-safe ML/DL pipeline on 11.18M HDFS log lines (0.792 strict PR-AUC, 26-min median lead) and FARS scheduler cutting task interruptions by 64% in SimPy simulations.',
    tech: ['Python', 'PyTorch', 'XGBoost', 'FastAPI', 'React', 'SimPy', 'Docker'],
    githubUrl: 'https://github.com/Aryan-Raj-cs27/Cloud-Fault-Prediction-BT185',
    liveUrl: null,
    highlights: {
      problem:
        'Reactive cloud schedulers restart tasks only after node failures, losing in-progress work; standard log evaluations can also overstate early warning due to right-censoring.',
      features: [
        'Parsed 1.58 GB HDFS_v1 trace (54 templates, 575,061 blocks) with chronological 70/15/15 splits, 30-min gaps, and leakage checks for 60 s / 10 s early-warning windows.',
        'Evaluated 14 ML, DL, and unsupervised models (5 seeds each), proving right-censoring inflates PR-AUC (0.963 vs. strict 0.792) and applying isotonic calibration + risk fusion.',
        'Implemented FARS (avoid, checkpoint, migrate) in a 40-node SimPy discrete-event simulator with Weibull failures and 6 baselines.',
        'Built a FastAPI inference service and login-protected React FaultAware console with live/replay scoring, CI, Docker, and 126 tests (93% coverage).',
      ],
      outcome:
        'Achieved 0.792 strict test PR-AUC with a 26-minute median lead time, reduced task interruptions and wasted compute by 64% and SLA violations by 60% vs. baselines, and submitted a 7-page IEEE paper (ICICDSE 2027, v1.1.0 release).',
    },
  },
  {
    id: 'cloud-data-storage',
    title: 'Cloud-Based Data Management & Storage System',
    year: '2024',
    categories: ['Full-Stack', 'Cloud', 'AI / Data Science'],
    tagline:
      'Multi-source ingestion pipeline with AWS S3, normalized SQL, and RAG-ready architecture',
    description:
      'Built a data pipeline to ingest, store, and retrieve multi-user data across multiple sources using Python, Flask, AWS S3, and normalized SQL schemas with automated real-time integrity checks.',
    tech: ['Python', 'Flask', 'AWS S3', 'SQL', 'Git'],
    githubUrl: 'https://github.com',
    liveUrl: null,
    highlights: {
      problem:
        'Ingesting and storing multi-user data across multiple sources often introduces data inconsistencies and manual error correction overhead.',
      features: [
        'Built a data pipeline to ingest, store and retrieve multi-user data across multiple sources, with automated integrity checks and real-time validation.',
        'Designed a normalized SQL schema with optimized queries for consistent and efficient data retrieval.',
        'Applied statistical data quality checks and automated exception handling to flag and resolve inconsistencies in real time, removing manual correction of routine errors.',
        'Structured the database and pipeline as a foundation for future Retrieval-Augmented Generation (RAG) and natural-language querying by AI agents.',
      ],
      outcome:
        'Eliminated routine manual error correction through automated real-time validation while establishing a clean, RAG-ready SQL and S3 data foundation.',
    },
  },
  {
    id: 'inventory-management',
    title: 'Inventory Management System',
    year: '2024',
    categories: ['AI / Data Science', 'Full-Stack'],
    tagline:
      'End-to-end inventory & sales analytics pipeline, EDA visualizations, and SQL reconciliation',
    description:
      'Performed end-to-end analysis of inventory and sales records using Python, Pandas, SQL, Matplotlib, and Seaborn to uncover stock trends, anomalies, and prepare ML-ready structured datasets.',
    tech: ['Python', 'SQL', 'Pandas', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com',
    liveUrl: null,
    highlights: {
      problem:
        'Raw inventory and sales logs contained duplicates and inconsistencies that hindered reliable reporting, anomaly detection, and predictive modeling.',
      features: [
        'Performed end-to-end analysis of inventory and sales records; cleaned raw data and removed duplicates using Pandas to improve dataset quality.',
        'Conducted EDA to identify stock trends, demand patterns and order anomalies; communicated findings through Matplotlib and Seaborn visualizations.',
        'Wrote SQL queries for extraction, aggregation and reconciliation, and loaded CSV data into structured SQL databases for business reporting.',
        'Prepared clean, structured datasets ready for training predictive ML models and supporting AI agent integrations.',
      ],
      outcome:
        'Transformed noisy operational logs into reconciled SQL reporting tables and ML-ready datasets backed by clear visual EDA insights.',
    },
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    year: '2025',
    categories: ['Full-Stack'],
    tagline: 'Responsive React & Vercel developer portfolio for recruiters',
    description:
      'Built and deployed a React portfolio website presenting projects, technical skills, credentials, and direct contact channels to recruiters.',
    tech: ['React', 'Vercel', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://priyansh-kumar-7700.vercel.app',
    highlights: {
      problem:
        'Recruiters and hiring managers need a fast, structured, mobile-friendly view of projects, skills, and verified credentials.',
      features: [
        'Built and deployed a React portfolio website presenting projects, skills and contact details to recruiters.',
        'Implemented interactive project filtering, project highlight modals, Dark/Light theming, and printable resume preview.',
        'Deployed continuously on Vercel with clean responsive design across desktop, tablet, and mobile.',
      ],
      outcome:
        'Live at priyansh-kumar-7700.vercel.app as a central recruiter-ready showcase of technical work.',
    },
  },
];

export const TIMELINE_ITEMS = [
  {
    id: 'btech-iilm',
    type: 'Education',
    badge: 'Education',
    title: 'B.Tech, CSE (Data Science Specialization)',
    organization: 'IILM University, Greater Noida',
    period: '2023 – 2027',
    metric: 'Data Science Track',
    description:
      'Relevant Coursework: Python, DSA, DBMS, Mathematics for Data Science, Probability & Statistics, Data Visualization, Big Data Analytics, AI Fundamentals, Deep Learning.',
  },
  {
    id: 'internship-inventory',
    type: 'Experience',
    badge: 'Project & Analytics Experience',
    title: 'Data Analytics & Software Development Projects',
    organization: 'Applied Engineering & Internship Work',
    period: '2024 – Present',
    metric: 'Python · SQL · Flask · AWS S3',
    description:
      'Built multi-source data pipelines with Flask & AWS S3, performed end-to-end Pandas/SQL inventory & sales analytics, and created full-stack web applications.',
  },
  {
    id: 'intermediate-school',
    type: 'Education',
    badge: 'Education',
    title: 'Intermediate (Class XII), Science (PCM)',
    organization: 'Govt. Sr. Sec. School',
    period: '2021 – 2023',
    metric: 'Percentage: 62%',
    description:
      'Completed senior secondary education in Physics, Chemistry, and Mathematics (PCM).',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia (Forage)',
    year: '2026',
    focus: 'Data Analytics & Business Insights',
  },
  {
    name: 'Database Management Systems (DBMS)',
    issuer: 'Great Learning',
    year: '2025',
    focus: 'Normalized Schema & SQL Queries',
  },
  {
    name: 'Introduction to Generative AI',
    issuer: 'Google Cloud Skills Boost',
    year: '2024',
    focus: 'Generative AI Fundamentals',
  },
  {
    name: 'Generative AI for Developers',
    issuer: 'Google Cloud Skills Boost',
    year: '2024',
    focus: 'LLM Application Development',
  },
  {
    name: 'Python Fundamentals & Full Stack',
    issuer: 'Infosys Springboard, Edu Skill Academy',
    year: 'Coursework',
    focus: 'Python & Full-Stack Engineering',
  },
  {
    name: 'Programming in C & Java',
    issuer: 'Get It Project LTD.',
    year: 'Coursework',
    focus: 'Core Procedural & OOP Programming',
  },
];

export const RESUME_CERTIFICATIONS = [
  {
    name: 'Data Analytics Job Simulation, Deloitte Australia (Forage)',
    year: '2026',
  },
  {
    name: 'Database Management Systems (DBMS), Great Learning',
    year: '2025',
  },
  {
    name: 'Introduction to Generative AI, Google Cloud Skills Boost',
    year: '2024',
  },
  {
    name: 'Generative AI for Developers, Google Cloud Skills Boost',
    year: '2024',
  },
];

export const ACHIEVEMENTS = [
  'Solved 100+ problems on LeetCode, practising data structures and algorithms.',
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

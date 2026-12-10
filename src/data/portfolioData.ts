export interface StatItem {
  label: string;
  value: string;
  subtext?: string;
}

export interface FocusArea {
  title: string;
  description: string;
  tags: string[];
}

export interface EducationInfo {
  degree: string;
  institution: string;
  period?: string;
  description?: string;
}

export interface CVItem {
  id: string;
  name: string;
  description: string;
  fileName: string;
  url: string;
  badge: string;
}

export interface PersonalInfo {
  name: string;
  rolePrefix: string;
  rotatingKeywords: string[];
  availability: {
    status: boolean;
    text: string;
  };
  shortBio: string;
  bioParagraphs: string[];
  stats: StatItem[];
  education: EducationInfo;
  focusAreas: FocusArea[];
  cvUrl: string;
  cvName?: string;
  resumes: CVItem[];
}

export interface SocialLinks {
  linkedin: string;
  github: string;
  instagram?: string;
  email: string;
  location?: string;
  portfolioUrl?: string;
}

export interface TechCategory {
  category: string;
  items: string[];
}

export interface LeadershipItem {
  id: string;
  role: string;
  period: string;
  organization: string;
  location?: string;
  isCurrent?: boolean;
  description?: string;
  badge?: string;
}

export interface AwardItem {
  title: string;
  placement: string;
  institution: string;
  year?: string;
}

export interface ProjectItem {
  id: number;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  image: string | null;
  github: string | null;
  live: string | null;
  keyHighlights: string[];
}

export interface GitHubRepoItem {
  id: string;
  name: string;
  title: string;
  category: 'AI & Agents' | 'Computer Vision' | 'Data & ML' | 'Full-Stack & Systems';
  description: string;
  language: string;
  stack: string[];
  github: string;
  highlight?: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  socials: SocialLinks;
  techStack: TechCategory[];
  leadership: LeadershipItem[];
  awards: AwardItem[];
  projects: ProjectItem[];
  otherGithubProjects: GitHubRepoItem[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Harol Maxilan",
    rolePrefix: "AI/ML Engineer & Data Scientist Pioneering",
    rotatingKeywords: [
      "Machine Learning",
      "Deep Learning & NLP",
      "Data Pipelines & ETL",
      "Computer Vision",
      "Predictive Analytics",
    ],
    availability: {
      status: true,
      text: "Available for AI / ML & Data Engineering Internships",
    },
    shortBio:
      "Data Science undergraduate at Sabaragamuwa University of Sri Lanka specializing in Machine Learning, Deep Learning, Computer Vision, and scalable Data Engineering pipelines.",
    bioParagraphs: [
      "I'm Harol Maxilan (Maxi), an AI/ML Engineer, Data Scientist, and aspiring Data Engineer currently pursuing a B.Sc. (Hons) in Data Science at Sabaragamuwa University of Sri Lanka (Expected Graduation: 2028).",
      "My technical work focuses on developing end-to-end data pipelines, building transformer architectures for text classification, training computer vision emotion recognition models, and optimizing telemetry batch-processing workflows.",
      "Beyond technical engineering, I actively contribute as AWS Logistics and Operations Lead, IEEE INSL Ambassador, and student mentor, bringing leadership, collaboration, and high execution standards to every team."
    ],
    stats: [
      { value: "6+", label: "Hackathon Honors", subtext: "Winner & Finalist across Sri Lanka" },
      { value: "24+", label: "F1 Grand Prix Rounds", subtext: "Telemetry Audited & Precomputed" },
      { value: "56+", label: "Automated Tests", subtext: "Pytest Suite for Data Integrity" },
      { value: "2028", label: "Graduation Year", subtext: "BSc (Hons) Data Science @ SUSL" },
    ],
    education: {
      degree: "B.Sc. (Hons) in Data Science",
      institution: "Sabaragamuwa University of Sri Lanka (SUSL)",
      period: "Expected Graduation: 2028",
      description: "Comprehensive curriculum in Machine Learning, Deep Learning, Computer Vision, Big Data Architecture, Database Management, and Statistical Computing."
    },
    focusAreas: [
      {
        title: "Artificial Intelligence & Machine Learning",
        description: "Training and evaluating deep learning models, transformer NLP architectures (BERT, DistilBERT), and computer vision pipelines with PyTorch and Scikit-learn.",
        tags: ["PyTorch", "Hugging Face", "BERT / DistilBERT", "Scikit-learn", "Deep Learning"]
      },
      {
        title: "Data Science & Telemetry Analytics",
        description: "Designing statistical processing workflows, exploratory data analysis, and interactive Plotly visualizations to analyze driver pace, telemetry deltas, and consistency.",
        tags: ["Pandas", "Plotly", "Statistical Workflows", "EDA", "Data Auditing"]
      },
      {
        title: "Data Engineering & Batch Pipelines",
        description: "Developing robust batch-processing pipelines to aggregate, audit, and cache high-volume datasets with Pytest suites and FastAPI model endpoints.",
        tags: ["FastAPI", "Batch Processing", "Pytest (56 tests)", "ETL / Caching", "Data Integrity"]
      }
    ],
    cvUrl: "/Cv/Harol_Maxilan_CV.pdf",
    cvName: "Harol_Maxilan_CV.pdf",
    resumes: [
      {
        id: "general-cv",
        name: "General CV",
        description: "Comprehensive master CV spanning Data Engineering (Medallion lakehouse over 2.3M+ records), fine-tuned BERT NLP (0.88 Macro F1), and multi-agent LangGraph RAG systems.",
        fileName: "Harol_Maxilan_CV.pdf",
        url: "/Cv/Harol_Maxilan_CV.pdf",
        badge: "All-Rounder"
      },
      {
        id: "ai-engineering-cv",
        name: "AI Engineering CV",
        description: "Focused on Agentic AI, multi-layer hybrid RAG (MeetingOS with 135/135 programmatic eval passes), LangGraph state orchestration, FAISS/BM25, and deterministic schema verification.",
        fileName: "Harol_Maxilan_CV_AI_Engineering.pdf",
        url: "/Cv/Harol_Maxilan_CV_AI_Engineering.pdf",
        badge: "Agentic AI & RAG"
      },
      {
        id: "machine-learning-cv",
        name: "Machine Learning CV",
        description: "Focused on supervised & deep learning models, transformer fine-tuning (BERT/DistilBERT with +24% minority-class recall), CNN facial emotion recognition, SMOTE, and MLflow.",
        fileName: "Harol_Maxilan_CV_Machine_Learning.pdf",
        url: "/Cv/Harol_Maxilan_CV_Machine_Learning.pdf",
        badge: "ML & Deep Learning"
      },
      {
        id: "data-engineering-cv",
        name: "Data Engineering CV",
        description: "Focused on Bronze–Silver–Gold Medallion lakehouse ETL (2.3M+ transactions with automated data-quality quarantine), Star/Snowflake schemas, batch F1 telemetry pipelines, and Pytest auditing.",
        fileName: "Harol_Maxilan_CV_Data_Engineering.pdf",
        url: "/Cv/Harol_Maxilan_CV_Data_Engineering.pdf",
        badge: "ETL & Lakehouse"
      },
      {
        id: "computer-vision-cv",
        name: "Computer Vision & AI CV",
        description: "Focused on real-time CNN facial emotion detection (87.4% validation accuracy, <25ms latency), MediaPipe/OpenCV 21-landmark hand gesture HCI at 30+ FPS, and spatial tracking.",
        fileName: "Harol_Maxilan_CV_Computer_Vision_AI.pdf",
        url: "/Cv/Harol_Maxilan_CV_Computer_Vision_AI.pdf",
        badge: "Vision & Real-Time"
      }
    ],
  },

  socials: {
    linkedin: "https://www.linkedin.com/in/harol-maxilan-6b2b16253",
    github: "https://github.com/Max-i26",
    portfolioUrl: "https://max-i26.github.io/Portfolio",
    email: "maxilanharrol@gmail.com",
    location: "Sabaragamuwa / Vavuniya, Sri Lanka",
  },

  techStack: [
    {
      category: "Programming & Databases",
      items: ["Python", "SQL", "PHP", "TypeScript", "JavaScript", "SQLite FTS5", "MySQL", "PostgreSQL", "h5py"]
    },
    {
      category: "Machine Learning & Deep Learning",
      items: ["Scikit-learn", "XGBoost", "PyTorch", "Deep Learning", "SMOTE", "WeightedTrainer", "Label Smoothing", "Hyperparameter Tuning"]
    },
    {
      category: "Agentic AI, RAG & NLP",
      items: ["LangChain", "LangGraph", "FAISS", "BM25 / RRF", "Hugging Face", "BERT", "DistilBERT", "Claude API", "Google Generative AI"]
    },
    {
      category: "Computer Vision & Sensing",
      items: ["OpenCV", "MediaPipe", "CNNs", "Facial Emotion Detection", "Hand Gesture HCI", "HDF5 Model Weights"]
    },
    {
      category: "Data Science & Visualizations",
      items: ["Pandas", "NumPy", "Plotly", "Matplotlib", "Seaborn", "Statistical Workflows", "Telemetry Analytics"]
    },
    {
      category: "Cloud, Data Engineering & Tools",
      items: ["AWS (S3, Lambda, Glue, Athena)", "FastAPI", "Batch Processing", "Data Auditing", "Pytest", "Streamlit", "Git / GitHub", "Jupyter"]
    }
  ],

  leadership: [
    {
      id: "lead-aws",
      role: "AWS Logistics and Operations Lead",
      period: "10/2026 – Present",
      organization: "Sabaragamuwa University of Sri Lanka",
      location: "Belihuloya, Sri Lanka",
      isCurrent: true,
      description: "Directing operational logistics, cloud workshop organization, and infrastructure coordination for AWS community activities.",
      badge: "Current Leadership"
    },
    {
      id: "lead-cricket",
      role: "Club Cricket Team Captain",
      period: "10/2025",
      organization: "VSC, Vavuniya",
      location: "Vavuniya, Sri Lanka",
      isCurrent: false,
      description: "Spearheaded team strategy, on-field decision making, match preparation, and team leadership during tournament fixtures.",
      badge: "Team Captain"
    },
    {
      id: "lead-chess",
      role: "Clash of Pawns Chess Competition Mentor",
      period: "06/2025",
      organization: "AUSDAV, Vavuniya",
      location: "Vavuniya, Sri Lanka",
      isCurrent: false,
      description: "Mentored aspiring chess competitors on tactical frameworks, opening theory, and competitive time-management mindset.",
      badge: "Student Mentor"
    },
    {
      id: "lead-insl",
      role: "Zone C University Ambassador – IEEE INSL",
      period: "04/2025",
      organization: "Sabaragamuwa University of Sri Lanka",
      location: "Sri Lanka",
      isCurrent: false,
      description: "Represented the university across national IEEE INSL hackathon networks, coordinating regional outreach and innovation engagement.",
      badge: "Ambassador"
    },
    {
      id: "lead-pentathlon",
      role: "Pentathalon 2.0 Logistics Lead",
      period: "12/2023",
      organization: "AUSDAV, Vavuniya",
      location: "Vavuniya, Sri Lanka",
      isCurrent: false,
      description: "Managed end-to-end logistics, schedule synchronization, resource allocation, and team coordination for Pentathalon 2.0.",
      badge: "Logistics Lead"
    }
  ],

  awards: [
    {
      title: "Nexora Ideathon",
      placement: "3rd Place",
      institution: "Sabaragamuwa University of Sri Lanka"
    },
    {
      title: "Cipher Hackathon",
      placement: "Finalist",
      institution: "Informatics Institute of Technology (IIT)"
    },
    {
      title: "J'PuraXtreme 3.0 Hackathon",
      placement: "Finalist",
      institution: "University of Sri Jayewardenepura"
    },
    {
      title: "CodeRally 7.0 Hackathon",
      placement: "Finalist",
      institution: "Informatics Institute of Technology (IIT)"
    },
    {
      title: "Code Arena",
      placement: "Finalist",
      institution: "General Sir John Kotelawala Defence University (KDU)"
    },
    {
      title: "Lead Spring",
      placement: "Finalist",
      institution: "SLIIT"
    }
  ],

  projects: [
    {
      id: 1,
      name: "PixelBox Studio",
      tagline: "Perceptual CIELAB K-Means Color Clustering & WebGL Engine",
      description: "Full-stack computer vision portal built with FastAPI and OpenCV that transforms any image into crisp, color-clustered pixel boxes using perceptual CIELAB K-Means clustering, alongside a zero-dependency WebGL 3D procedural point-line renderer.",
      stack: ["Python", "FastAPI", "OpenCV", "NumPy", "Pillow", "CIELAB K-Means", "WebGL", "SVG"],
      image: "/images/pixelbox-studio.png",
      github: "https://github.com/Max-i26/PixelBox-Studio",
      live: null,
      keyHighlights: [
        "Perceptual CIELAB K-Means clustering (6–64 clusters) across 32–200 area-averaged horizontal pixel boxes (cv2.INTER_AREA)",
        "4 box styles (Crisp, Merged Clusters, Rounded, 3D Blocks) with interactive coordinate inspection, cluster isolation & split compare",
        "Zero-dependency exports to standalone offline HTML (~14–40 KB), high-res PNG, and cluster-grouped vector SVG"
      ]
    },
    {
      id: 2,
      name: "Catalist — MeetingOS",
      tagline: "Evidence-Grounded Agentic Meeting Intelligence",
      description: "Autonomous meeting intelligence engine engineered for the Catalist Agentic AI assessment to retrieve, synthesize, and audit historical decisions across 138 multi-team meeting transcripts (48,148 speaker turns) with zero cross-team leakage.",
      stack: ["Python", "SQLite FTS5", "FAISS", "Reciprocal Rank Fusion", "Claude Haiku 4.5", "all-MiniLM-L6-v2", "Pytest"],
      image: "/images/catalist-meetingos.png",
      github: "https://github.com/Max-i26/Catlist_Media",
      live: null,
      keyHighlights: [
        "5-layer Source-of-Truth architecture with 35 team-isolated FAISS indexes & FTS5 BM25 via RRF (100% Recall@10, 0.698 MRR, 0.0% leakage)",
        "Event-sourced decision & action memory paired with deterministic verbatim citation verification (100% pass across 135 eval questions, 291 citations)",
        "Bounded FSM orchestrator with SQLite checkpointing & coverage-aware planning preventing partial-history hallucinations"
      ]
    },
    {
      id: 3,
      name: "Academic-Agent",
      tagline: "Locally Hosted Grounded Academic RAG & Citation System",
      description: "Locally hosted, domain-specific AI agent transforming university lecture PDFs into an interactive academic knowledge assistant with layout-aware parsing, hybrid RRF retrieval, and strict policy-verified page-level citations.",
      stack: ["Python", "PyMuPDF", "FAISS", "BGE-small", "BM25 / RRF", "Pydantic", "Ollama", "Pytest"],
      image: "/images/academic-agent.png",
      github: "https://github.com/Max-i26/Academic-Agent",
      live: null,
      keyHighlights: [
        "Staged PyMuPDF layout & table extraction with conservative cleaning and structure-aware recursive chunking across 237+ lecture pages",
        "Hybrid dense (BGE-small) + sparse BM25 retrieval fused via Reciprocal Rank Fusion (RRF) and cross-encoder reranking",
        "Anti-hallucination EvidenceContextBuilder, CitationValidator & 6-outcome AnswerPolicyValidator backed by 471+ automated tests"
      ]
    },
    {
      id: 4,
      name: "AWS Customer Churn Prediction",
      tagline: "End-to-End Cloud Data Science & Retention Analytics Pipeline",
      description: "Serverless AWS cloud data pipeline and predictive churn modeling solution analyzing 7,043 telecom customer records to identify attrition drivers, score at-risk accounts, and deliver actionable Athena SQL retention insights.",
      stack: ["AWS S3", "AWS Lambda", "AWS Glue", "AWS Athena", "CloudWatch", "Python", "XGBoost", "Scikit-learn", "SMOTE"],
      image: "/images/aws-churn-prediction.png",
      github: "https://github.com/sankajithdjinasena/AWS_Project_Team_07",
      live: null,
      keyHighlights: [
        "Event-driven AWS pipeline (S3, Lambda, CloudWatch, Glue & Athena) governed with SSE-S3 encryption, least-privilege IAM & Free Tier budget controls",
        "Focal Loss XGBoost (80.21% Recall, 0.8468 ROC-AUC) & SMOTE Random Forest (76.51% Accuracy) engineered for imbalanced churn detection",
        "Serverless Athena SQL analytics identifying $139,130.85 monthly churn revenue exposure and targeted retention levers"
      ]
    },
    {
      id: 5,
      name: "CareerCompass AI",
      tagline: "Multi-Agent AI Career Coaching & Skill Gap Analysis System",
      description: "Developed an autonomous multi-agent career navigation platform utilizing LLMs and NLP to analyze resumes, identify industry skill gaps, conduct interactive mock interviews, and dynamically generate personalized learning roadmaps.",
      stack: ["Python", "FastAPI", "React", "LangChain", "Groq API", "Tailwind CSS"],
      image: "/images/Craeer-Compass-AI.png",
      github: "https://github.com/Max-i26",
      live: null,
      keyHighlights: [
        "Orchestrated multi-agent pipeline integrating resume parsing, taxonomy-based skill gap detection, and job matching",
        "Adaptive feedback loop that recalibrates learning roadmaps based on real-time mock interview answer evaluation",
        "Modern full-stack web application featuring a FastAPI REST backend, SQLite session store, and a responsive React interface"
      ]
    },
    {
      id: 6,
      name: "NEXLAB",
      tagline: "Intelligent University Resource Allocation & Predictive Analytics",
      description: "Developed a smart university resource management system that automates lab and equipment bookings using priority-based allocation, conflict resolution, and predictive demand analytics.",
      stack: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "Predictive Analytics", "Data Visualization"],
      image: "/images/Nex-Lab.jpg",
      github: "https://github.com/sankajithdjinasena/NEXLAB",
      live: null,
      keyHighlights: [
        "Priority-based booking engine with automated conflict resolution, fair resource allocation, and waitlist management",
        "Intelligence dashboard featuring 7-day resource demand forecasting and behavioral activity monitoring",
        "Role-based access control, booking analytics, and automated email notifications for streamlined resource management"
      ]
    },
    {
      id: 7,
      name: "F1 Super Intelligence System",
      tagline: "Data Analytics & Precomputation Pipeline",
      description: "Developed a batch-processing pipeline to aggregate and cache Formula 1 telemetry datasets, supporting sub-second rendering for interactive analytical dashboards.",
      stack: ["Python", "Pandas", "Plotly", "Pytest", "Batch Processing", "Data Auditing"],
      image: "/images/Portfolio.png",
      github: "https://github.com/Max-i26/F1-Super-Intelligence-System",
      live: null,
      keyHighlights: [
        "Batch-processing pipeline aggregating & caching F1 telemetry for sub-second dashboard rendering",
        "Dataset completeness auditing across 24 rounds with a 56-test Pytest suite covering anomalies & race strategies",
        "Statistical processing workflows to analyze driver pace, telemetry deltas, and consistency via interactive Plotly charts"
      ]
    },
    {
      id: 8,
      name: "Image-Based Emotion Detection",
      tagline: "Computer Vision & Deep Learning Emotion Recognition",
      description: "Developed a computer vision-based emotion recognition system utilizing OpenCV for facial image processing and deep learning models to recognize multiple human emotional expressions.",
      stack: ["Python", "OpenCV", "Deep Learning", "Streamlit", "h5py"],
      image: "/images/Emotion-Detection.png",
      github: "https://github.com/Max-i26/emotion_detection",
      live: null,
      keyHighlights: [
        "Computer vision facial image processing pipeline built with OpenCV",
        "Deep learning model trained to recognize multiple facial expressions with weights stored in HDF5 format",
        "Interactive web application deployed with Streamlit facilitating real-time and image-based emotion inference"
      ]
    },
    {
      id: 9,
      name: "BEE — Hand Gesture-Controlled System Interface",
      tagline: "Touchless Human-Computer Interaction & Real-Time Computer Vision",
      description: "Built a touchless human-computer interaction (HCI) interface using MediaPipe Hands and OpenCV, tracking 21 3D hand landmarks from live webcam streams at 30+ FPS with <20ms latency to control desktop navigation and application workflows.",
      stack: ["Python", "MediaPipe", "OpenCV", "PyAutoGUI", "Real-Time Computer Vision", "HCI"],
      image: "/images/bee-gesture.png",
      github: "https://github.com/Max-i26/Bee",
      live: null,
      keyHighlights: [
        "Touchless HCI interface using MediaPipe Hands & OpenCV tracking 21 3D hand landmarks at 30+ FPS with <20ms latency",
        "Geometric coordinate classifier achieving 96% recognition accuracy across 7 discrete multi-finger gestures (browser navigation, tab switching, media playback)",
        "Asynchronous action dispatch engine using PyAutoGUI and system-level APIs for cross-platform desktop automation"
      ]
    },
    {
      id: 10,
      name: "Friday",
      tagline: "Automated Machine Learning Pipeline",
      description: "Developed an automated machine learning pipeline with a FastAPI backend to support data-driven predictive modelling, automated preprocessing, and generative insights.",
      stack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Google Generative AI"],
      image: "/images/food-picker.png",
      github: "https://github.com/Max-i26/Friday",
      live: null,
      keyHighlights: [
        "Automated ML pipeline with high-throughput FastAPI backend for predictive modeling",
        "Data-processing workflows using Pandas and Scikit-learn transforming raw data into statistical analyses",
        "Integrated Google Generative AI to generate structured analytical reports from processed data"
      ]
    },
    {
      id: 11,
      name: "NLP-Based Emotion Detection Pipeline",
      tagline: "Transformer Architectures & Imbalance Handling",
      description: "Developed an end-to-end NLP pipeline for text classification, implementing a baseline TF-IDF + Logistic Regression model alongside advanced transformer architectures (BERT, DistilBERT).",
      stack: ["Python", "Scikit-learn", "Hugging Face", "Transformers", "BERT", "DistilBERT"],
      image: "/images/NLP.png",
      github: "https://github.com/Max-i26/NLP-Emotion-Detection",
      live: null,
      keyHighlights: [
        "End-to-end NLP pipeline comparing TF-IDF + Logistic Regression with fine-tuned BERT and DistilBERT",
        "Advanced class imbalance mitigation with custom WeightedTrainer, class weights, and label smoothing",
        "Rigorous unseen test evaluation with Precision, Recall, Macro F1, and Weighted F1 metrics"
      ]
    }
  ],

  otherGithubProjects: [
    {
      id: "syndicate-datastrom",
      name: "Syndicate_DataStrom",
      title: "Syndicate DataStorm — Lakehouse & Demand Forecasting",
      category: "Data & ML",
      description: "Medallion Lakehouse ETL pipeline (Bronze–Silver–Gold) with automated data quality gates, dead-letter quarantine, and OpenStreetMap POI geospatial feature engineering predicting monthly demand across 20,000+ retail outlets.",
      language: "Python",
      stack: ["Python", "Medallion Architecture", "PySpark", "Pandas", "OpenStreetMap API", "Data Quality"],
      github: "https://github.com/Max-i26/Syndicate_DataStrom",
      highlight: "Data Storm v7.0"
    },
    {
      id: "traffic-analysis",
      name: "Traffic-Analysis",
      title: "Traffic Intelligence — Multi-Model Computer Vision",
      category: "Computer Vision",
      description: "Deep neural network traffic scene understanding pipeline combining custom CNNs, UNet road segmentation, and FCOS object detectors trained on BDD100K and DETRAC benchmarks with real-time inference tracking.",
      language: "Python",
      stack: ["Python", "PyTorch", "FCOS", "UNet", "CNN", "OpenCV"],
      github: "https://github.com/Max-i26/Traffic-Analysis",
      highlight: "CV & Deep Learning"
    },
    {
      id: "resqcity-codearena",
      name: "Code-Arena-Disaster-Com-",
      title: "ResQCity — Hybrid AI Disaster & Hazard Response",
      category: "AI & Agents",
      description: "End-to-end 6-stage urban flood & road hazard orchestration platform processing citizen reports and weather telemetry through a 5-check hybrid verification engine (2 deterministic + 3 AI checks) across 4 operational portals.",
      language: "TypeScript",
      stack: ["TypeScript", "React", "Node.js", "Hybrid AI Engine", "SQL"],
      github: "https://github.com/Max-i26/Code-Arena-Disaster-Com-",
      highlight: "CodeArena '26 Finalist"
    },
    {
      id: "reality-spec",
      name: "Reality-Spec",
      title: "Reality-Spec — Neural AR & Computer Vision Privacy",
      category: "Computer Vision",
      description: "Real-time webcam privacy & AR suite featuring neural selfie segmentation for a full-body invisibility cloak, dual-hand gesture-resizable privacy portals, virtual backgrounds, and virtual camera loopback.",
      language: "Python / JS",
      stack: ["Python", "OpenCV", "MediaPipe", "Three.js", "Streamlit", "Vite"],
      github: "https://github.com/Max-i26/Reality-Spec",
      highlight: "Real-Time AR"
    },
    {
      id: "air-painter",
      name: "Air-Painter",
      title: "Air Painter — Touchless Gesture Canvas",
      category: "Computer Vision",
      description: "Touchless digital painting studio using 21-point MediaPipe hand tracking and OpenCV with normal, spray, calligraphy, and neon glow brushes, pinch brush-sizing, 20-step undo/redo, and PNG export.",
      language: "Python",
      stack: ["Python", "OpenCV", "MediaPipe", "NumPy", "Pillow"],
      github: "https://github.com/Max-i26/Air-Painter",
      highlight: "60 FPS HCI"
    },
    {
      id: "f1-analytics",
      name: "f1-analytics",
      title: "F1 Analytics — Bahrain GP 2024 Momentum Engine",
      category: "Data & ML",
      description: "Interactive Formula 1 telemetry storytelling dashboard powered by the FastF1 API featuring rolling 5-lap momentum scoring, tire compound stint timelines, position evolution charts, and pace heatmaps.",
      language: "Python",
      stack: ["Python", "FastF1", "Streamlit", "Pandas", "Seaborn"],
      github: "https://github.com/Max-i26/f1-analytics",
      highlight: "Race Storytelling"
    },
    {
      id: "stealthdrop",
      name: "StealthDrop",
      title: "StealthDrop — Encrypted QR Secret Delivery",
      category: "Full-Stack & Systems",
      description: "Zero-trust secret message delivery web application supporting binary/octal/decimal/hex encoding, 15-character per-message password encryption, decoy QR delivery, and 3-attempt auto-destruction.",
      language: "TypeScript",
      stack: ["TypeScript", "React", "Tailwind CSS", "Vite", "Encryption"],
      github: "https://github.com/Max-i26/StealthDrop",
      highlight: "Security Tool"
    },
    {
      id: "health-analytics",
      name: "Health-Analytics",
      title: "Health Analytics — ML Risk Prediction",
      category: "Data & ML",
      description: "Supervised machine learning pipeline exploring clinical patient indicators, feature correlations, and predictive classification models for early health risk stratification.",
      language: "Jupyter Notebook",
      stack: ["Python", "Scikit-learn", "Pandas", "EDA", "Classification"],
      github: "https://github.com/Max-i26/Health-Analytics",
      highlight: "Risk Modeling"
    },
    {
      id: "digital-habit-model",
      name: "Digital_Habit_Model",
      title: "Digital Habit Model — Behavioral Prediction",
      category: "Data & ML",
      description: "Behavioral data science notebook analyzing digital screen-time habits, feature engineering, and predictive modeling on lifestyle telemetry datasets.",
      language: "Jupyter Notebook",
      stack: ["Python", "Pandas", "Scikit-learn", "Jupyter"],
      github: "https://github.com/Max-i26/Digital_Habit_Model"
    },
    {
      id: "iphone-sales-analysis",
      name: "iphone_sales_Analysis",
      title: "Global iPhone Sales EDA & Revenue Analysis",
      category: "Data & ML",
      description: "Exploratory data analysis uncovering regional revenue breakdown, monthly sales trends, storage tier preferences, and payment method distributions across global Apple sales data.",
      language: "Jupyter Notebook",
      stack: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA"],
      github: "https://github.com/Max-i26/iphone_sales_Analysis"
    },
    {
      id: "web-scraping-usa",
      name: "Web_Scrapping-USA_Companies-wiki-",
      title: "USA Companies Wikipedia Scraping Pipeline",
      category: "Data & ML",
      description: "Automated HTML table extraction and data structuring pipeline scraping largest U.S. companies data from Wikipedia into clean analytical CSV datasets.",
      language: "Jupyter Notebook",
      stack: ["Python", "BeautifulSoup", "Pandas", "Web Scraping"],
      github: "https://github.com/Max-i26/Web_Scrapping-USA_Companies-wiki-"
    },
    {
      id: "clothnet",
      name: "ClothNet",
      title: "ClothNet — B2B E-Commerce Storefront",
      category: "Full-Stack & Systems",
      description: "Full-stack B2B apparel marketplace and online order management platform built with PHP and relational database backends.",
      language: "PHP",
      stack: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
      github: "https://github.com/Max-i26/ClothNet"
    },
    {
      id: "care-code",
      name: "CARE-CODE",
      title: "CARE-CODE & Health-Ministry Portals",
      category: "Full-Stack & Systems",
      description: "Centralized hospital and patient administration interfaces designed for managing clinical records, ward allocations, and care coordination.",
      language: "HTML / JS",
      stack: ["HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/Max-i26/CARE-CODE"
    },
    {
      id: "smart-home-lighting",
      name: "SmartHomeLightingSystem",
      title: "Smart Home Lighting Preset CLI",
      category: "Full-Stack & Systems",
      description: "Modular Python CLI system for managing multi-room smart lighting states and customizable presets backed by persistent JSON configuration storage.",
      language: "Python",
      stack: ["Python", "JSON Persistence", "CLI Architecture"],
      github: "https://github.com/Max-i26/SmartHomeLightingSystem"
    }
  ]
};

export type ProjectSlug =
  | "peter"
  | "mentiscope"
  | "srm-opportunity-intelligence-platform-v2"
  | "smart-bharat"
  | "battery-degradation-analytics";

export type ProjectMaturityStatus =
  | "Functional MVP"
  | "Ongoing"
  | "Developed Platform / Ongoing Refinement"
  | "Prototype"
  | "In Development";

export interface ProjectDeepDiveQA {
  question: string;
  answer: string;
}

export interface ProjectApiEndpoint {
  method: string;
  path: string;
  description: string;
}

export interface ProjectDeepDive {
  problemAddressed: string;
  whatItDoes: string;
  keyFeatures: readonly string[];
  architectureSteps: readonly string[];
  apiEndpoints?: readonly ProjectApiEndpoint[];
  engineeringHighlights: readonly string[];
  currentStatusDetail: string;
  qa: readonly ProjectDeepDiveQA[];
}

export interface ProjectItem {
  number: string;
  slug: ProjectSlug;
  title: string;
  tagline: string;
  category: string;
  secondaryCategory?: string;
  role?: string;
  organization?: string;
  year?: string;
  statusLabel: string;
  maturityStatus: ProjectMaturityStatus;
  architectureFlow: readonly string[];
  description: string;
  technologies: readonly string[];
  deepDive: ProjectDeepDive;
  /** Set to a real repository URL when verified */
  githubUrl: string | null;
  /** Set to a real live demo URL when available */
  demoUrl: string | null;
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    number: "01",
    slug: "peter",
    title: "PETER",
    tagline: "Multi-Provider Voice Intelligence Agent",
    category: "Conversational AI",
    secondaryCategory: "Voice Intelligence",
    role: "AI Backend & System Development",
    statusLabel: "Functional MVP",
    maturityStatus: "Functional MVP",
    architectureFlow: [
      "Browser Voice Capture",
      "Next.js → FastAPI & PyAV",
      "Sarvam Saaras v3 (STT)",
      "Google Gemini → Sarvam Bulbul v3 (TTS)",
    ],
    description:
      "PETER is a multi-provider voice intelligence system designed to conduct natural, spoken recruitment pre-screening conversations. It coordinates specialized AI services for speech recognition (Sarvam Saaras v3), conversational reasoning (Google Gemini), and speech synthesis (Sarvam Bulbul v3) through a unified Python/FastAPI backend.",
    technologies: [
      "Python",
      "TypeScript",
      "FastAPI",
      "Next.js",
      "Google Gemini",
      "Sarvam Saaras v3",
      "Sarvam Bulbul v3",
      "PyAV",
    ],
    deepDive: {
      problemAddressed:
        "Traditional automated interview systems often depend on a single AI provider for the entire voice pipeline, limiting flexibility in speech recognition, conversational intelligence, and voice generation. PETER separates these responsibilities and orchestrates specialized providers through one system.",
      whatItDoes:
        "Allows candidates to respond to recruitment questions through voice. The backend processes spoken responses, maintains interview session context, generates context-aware conversational replies, supports session report generation, and returns synthesized speech.",
      keyFeatures: [
        "Speech Recognition: Converts candidate audio into text using Sarvam Saaras v3.",
        "Conversational Intelligence: Uses Google Gemini to understand responses and generate contextual dialogue.",
        "Voice Synthesis: Converts generated responses into speech using Sarvam Bulbul v3.",
        "Audio Processing: Handles uploaded audio and divides longer recordings into manageable chunks with PyAV.",
        "Session Management: Maintains interview session state and conversation context.",
        "Interview Reporting: Supports session report generation.",
      ],
      architectureSteps: [
        "Browser captures the candidate's spoken response.",
        "Next.js frontend sends audio to the Python backend.",
        "FastAPI coordinates audio processing and transcription.",
        "Sarvam Saaras v3 converts speech into text.",
        "Google Gemini generates the next contextual response.",
        "Sarvam Bulbul v3 synthesizes the response into audio.",
        "The frontend presents the generated voice response and maintains the interaction.",
      ],
      engineeringHighlights: [
        "Multi-provider AI orchestration",
        "Audio chunking and processing via PyAV",
        "Separation of STT, reasoning, and TTS responsibilities",
        "Session-based conversational workflows",
        "API integration across specialized AI services",
      ],
      currentStatusDetail:
        "Functional turn-based MVP. The current implementation is not a fully streaming, real-time voice system.",
      qa: [
        {
          question: "How does PETER coordinate multiple AI providers?",
          answer:
            "It decouples speech recognition (Sarvam Saaras v3), conversational reasoning (Google Gemini), and voice synthesis (Sarvam Bulbul v3) behind a Python/FastAPI backend with PyAV audio chunking.",
        },
        {
          question: "Is PETER a real-time streaming voice system?",
          answer:
            "No—it is currently a functional turn-based MVP designed for spoken recruitment pre-screening workflows.",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
  },
  {
    number: "02",
    slug: "mentiscope",
    title: "MentiScope",
    tagline: "AI-Driven Cognitive & Psychometric Assessment Platform",
    category: "Cognitive AI",
    secondaryCategory: "Applied Research · Assessment Systems",
    role: "AI & Software Development Contributor",
    organization: "NIRMAAN Pre-Incubator, IIT Madras",
    statusLabel: "Ongoing · NIRMAAN Pre-Incubator, IIT Madras",
    maturityStatus: "Ongoing",
    architectureFlow: [
      "React Session Client",
      "FastAPI REST Endpoints",
      "Python Assessment & Stimulus Modules",
      "PostgreSQL Session Store",
    ],
    description:
      "MentiScope is a structured cognitive and psychometric assessment platform associated with the NIRMAAN Pre-Incubator at IIT Madras, focused on evaluating attention and behavioral performance through software-driven stimulus generation, response collection, and session-based evaluation.",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL", "REST APIs"],
    deepDive: {
      problemAddressed:
        "Cognitive assessments require structured presentation of stimuli, controlled response collection, and consistent recording of participant performance—processes that are difficult to standardize manually or across disconnected tools.",
      whatItDoes:
        "Provides a digital start-answer-finish assessment workflow where participants complete structured cognitive tasks while the FastAPI backend executes Python assessment modules, processes responses, and persists session results in PostgreSQL.",
      keyFeatures: [
        "Structured Assessment Sessions: Supports a start-answer-finish assessment lifecycle.",
        "Stimulus Generation: Implements programmatic generation of assessment stimuli.",
        "Cognitive Assessment Modules: Supports Python-based cognitive and psychometric assessment functionality.",
        "Response Processing: Handles participant answers and session data.",
        "Result Retrieval: Provides session-based assessment result access.",
        "Full-Stack Integration: Connects Python services with a React interface and PostgreSQL database.",
      ],
      architectureSteps: [
        "React frontend initiates an assessment session.",
        "FastAPI backend creates and manages the session.",
        "Python modules handle assessment and stimulus-generation functionality.",
        "Participant responses are submitted through REST APIs.",
        "PostgreSQL stores assessment sessions and responses.",
        "Results are retrieved through session-specific endpoints.",
      ],
      apiEndpoints: [
        {
          method: "POST",
          path: "/api/start",
          description: "Initiates an assessment session.",
        },
        {
          method: "POST",
          path: "/api/answer",
          description: "Submits participant responses.",
        },
        {
          method: "POST",
          path: "/api/finish",
          description: "Completes the assessment session.",
        },
        {
          method: "GET",
          path: "/api/result/{session_id}",
          description: "Retrieves assessment results.",
        },
      ],
      engineeringHighlights: [
        "Backend microservice development",
        "Session lifecycle management",
        "Programmatic stimulus generation",
        "Database-backed assessment workflows",
        "Integration between Python backend services and React frontend",
      ],
      currentStatusDetail:
        "Ongoing development and contribution within the MentiScope initiative at NIRMAAN Pre-Incubator, IIT Madras.",
      qa: [
        {
          question: "What is my contribution to MentiScope?",
          answer:
            "Developing Python-based cognitive and psychometric assessment modules, engineering programmatic stimulus-generation workflows, building FastAPI REST endpoints, and integrating workflows across React and PostgreSQL.",
        },
        {
          question: "How is the assessment lifecycle exposed via API?",
          answer:
            "Sessions flow through /api/start, /api/answer, /api/finish, and /api/result/{session_id} backed by PostgreSQL.",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
  },
  {
    number: "03",
    slug: "srm-opportunity-intelligence-platform-v2",
    title: "SRM Opportunity Intelligence Platform V2",
    tagline: "A Unified Opportunity Discovery & Management Platform",
    category: "Full-Stack Engineering",
    secondaryCategory: "Platform Development",
    statusLabel: "Developed Platform / Ongoing Refinement",
    maturityStatus: "Developed Platform / Ongoing Refinement",
    architectureFlow: [
      "Next.js 15 + React 19 UI",
      "Supabase Auth & Server Actions",
      "Deterministic 0–100 Relevance",
      "PostgreSQL (9 Tables + RLS)",
    ],
    description:
      "A centralized university platform designed to help students discover, organize, and track campus opportunities—events, hackathons, internships, research, and competitions—while enabling verified clubs and administrators to publish and manage engagement through role-based workflows.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "Next.js 15",
      "React 19",
      "Tailwind CSS",
      "Next.js Server Actions",
      "Supabase Auth",
      "PostgreSQL",
      "Row Level Security",
    ],
    deepDive: {
      problemAddressed:
        "Students frequently encounter campus events, hackathons, internships, research openings, and competitions across fragmented channels, while clubs lack a structured environment to publish opportunities and manage engagement.",
      whatItDoes:
        "Connects students, verified club representatives, and super administrators through role-based dashboards. Students can search, save, and track deadlines with deterministic 0–100 relevance scoring, while clubs publish and manage listings.",
      keyFeatures: [
        "Opportunity Discovery & Smart Search: Centralized discovery with keyword-based natural-language parsing and structured filters.",
        "Deterministic Relevance Scoring: 0–100 matching based on available skills, department, and academic year.",
        "Opportunity Tracker: Organize saved opportunities and track application progress.",
        "Club Management & Role-Based Access: Distinct workflows for students, verified club representatives, and super administrators.",
        "Notifications & Personalized Dashboards: Role-specific dashboard interfaces and notification workflows.",
      ],
      architectureSteps: [
        "Next.js 15 frontend provides role-specific platform interfaces.",
        "Supabase Auth handles authentication.",
        "Next.js Server Actions manage application workflows.",
        "PostgreSQL stores platform entities across a nine-table relational schema.",
        "Row Level Security enforces role-based data access restrictions.",
        "Deterministic relevance logic evaluates opportunities using profile attributes.",
      ],
      engineeringHighlights: [
        "Multi-role platform architecture",
        "Relational database design with a nine-table schema",
        "Row Level Security implementation",
        "Deterministic 0–100 opportunity relevance scoring",
        "Keyword-based natural-language search parsing",
        "Role-specific application workflows",
      ],
      currentStatusDetail:
        "Core platform functionality has been developed; some dashboard views use sample data. Advanced AI recommendations and AI-powered opportunity matching remain future enhancements.",
      qa: [
        {
          question: "How does opportunity matching work currently?",
          answer:
            "It uses deterministic 0–100 relevance scoring from skills, department, and academic year plus keyword-based search parsing—not AI/LLM matching yet.",
        },
        {
          question: "How is multi-role data security handled?",
          answer:
            "Authentication runs on Supabase Auth and data isolation is enforced through PostgreSQL Row Level Security across a nine-table schema.",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
  },
  {
    number: "04",
    slug: "smart-bharat",
    title: "Smart Bharat",
    tagline: "AI-Powered Civic Companion",
    category: "Applied AI",
    secondaryCategory: "Civic Technology · Full-Stack Development",
    statusLabel: "Prototype",
    maturityStatus: "Prototype",
    architectureFlow: [
      "Next.js 16 Citizen & Officer UI",
      "API Routes + Zod Validation",
      "Gemini / OpenRouter Classification",
      "Supabase + Leaflet & Recharts",
    ],
    description:
      "Smart Bharat is an AI-powered civic companion designed to make public-service scheme discovery and citizen grievance workflows more accessible through a unified Next.js 16 platform combining Gemini-assisted classification, duplicate detection, tracking IDs, and civic analytics.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "Supabase",
      "Google Gemini",
      "OpenRouter",
      "Zod",
      "Leaflet",
      "Recharts",
    ],
    deepDive: {
      problemAddressed:
        "Citizens often struggle to locate relevant government scheme information and navigate grievance filing, while civic issues can be difficult to categorize, route to the right department, and track consistently.",
      whatItDoes:
        "Unifies scheme queries and grievance handling: citizens can query an AI scheme assistant, search schemes, submit complaints with generated tracking IDs, and view status, while officers manage categorized complaint queues and civic heatmaps.",
      keyFeatures: [
        "AI Scheme Assistant & Search: Structured answers to civic and government scheme queries.",
        "Smart Complaint Classification: Uses Google Gemini (with OpenRouter fallback) to classify categories, priority, and department assignment.",
        "Duplicate Detection & Tracking: Checks recent complaints for duplicates and generates tracking IDs.",
        "Civic Analytics & Officer Workflows: Includes Leaflet complaint heatmaps, Recharts reporting views, and officer queue interfaces.",
      ],
      architectureSteps: [
        "Next.js 16 frontend provides citizen and officer interfaces.",
        "API routes process scheme queries and complaints.",
        "Zod validates and sanitizes incoming payloads.",
        "Google Gemini (with OpenRouter fallback) handles scheme responses and complaint classification.",
        "Duplicate checking evaluates recent complaint records.",
        "Supabase handles complaint persistence (with demonstration fallback when unavailable).",
        "Leaflet and Recharts present reporting interfaces and analytics.",
      ],
      engineeringHighlights: [
        "AI-assisted complaint categorization",
        "Structured API validation with Zod",
        "Rate limiting and response caching",
        "Retry and backoff handling",
        "Duplicate complaint detection",
        "Database-backed complaint tracking",
      ],
      currentStatusDetail:
        "Prototype with implemented API workflows and supporting interfaces. Some reporting and fallback views can use demonstration data when Supabase is unavailable. Document AI, complaint image analysis, and profile-based scheme matching are not implemented.",
      qa: [
        {
          question: "Which AI capabilities are implemented vs. out of scope?",
          answer:
            "Gemini (with OpenRouter fallback) powers scheme Q&A and complaint category/department/priority classification; document AI, complaint image analysis, and profile-based scheme matching are not implemented.",
        },
        {
          question: "How is API reliability handled?",
          answer:
            "Routes enforce Zod validation, rate limiting, response caching, retry/backoff handling, and recent-complaint duplicate checks.",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
  },
  {
    number: "05",
    slug: "battery-degradation-analytics",
    title: "Battery Degradation Analytics",
    tagline: "Machine Learning for Battery Health & Degradation Analysis",
    category: "Machine Learning",
    secondaryCategory: "Predictive Analytics · Research",
    statusLabel: "In Development",
    maturityStatus: "In Development",
    architectureFlow: [
      "Battery Cycling Datasets",
      "Pandas & NumPy Preprocessing",
      "Degradation Pattern Analysis",
      "Scikit-learn Experiments [WIP]",
    ],
    description:
      "An ongoing machine learning research project exploring how battery performance changes across repeated charge-discharge cycles, investigating data-driven degradation patterns, health indicators, and early Remaining Useful Life (RUL) modeling approaches in Python.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Jupyter Notebook",
    ],
    deepDive: {
      problemAddressed:
        "Repeated charge-discharge cycling causes battery performance to decline over time; identifying early degradation trends requires structured analysis of historical cycling measurements and health indicators.",
      whatItDoes:
        "Applies Python data-analysis and machine-learning experimentation workflows to clean battery cycling datasets, visualize degradation patterns, investigate candidate features, and explore battery health estimation and RUL modeling.",
      keyFeatures: [
        "Data Exploration: Investigating battery cycling datasets and underlying characteristics.",
        "Degradation Analysis: Studying performance changes across repeated charge-discharge cycles.",
        "Feature Analysis: Exploring relevant battery health indicators.",
        "Machine Learning Experiments: Evaluating Scikit-learn models for battery analytics.",
        "Health Estimation & RUL Research: Investigating approaches for battery health estimation and Remaining Useful Life modelling.",
      ],
      architectureSteps: [
        "Collect and inspect battery cycling data.",
        "Clean and preprocess the dataset with Pandas and NumPy.",
        "Explore degradation patterns through statistical analysis and Matplotlib visualization.",
        "Identify candidate health features and indicators.",
        "Experiment with Scikit-learn machine learning models.",
        "Evaluate model behavior as development progresses.",
      ],
      engineeringHighlights: [
        "Exploratory data analysis across cycling data",
        "Degradation feature investigation",
        "Controlled Scikit-learn experimentation",
        "Investigation of health estimation and RUL modelling",
      ],
      currentStatusDetail:
        "In development. Battery health estimation and remaining useful life modelling are actively being explored—no validated prediction performance or completed predictive deployment is claimed.",
      qa: [
        {
          question: "What is the current status of Battery Degradation Analytics?",
          answer:
            "It is in development as an exploratory ML research project studying cycling datasets, degradation indicators, and Scikit-learn modeling—without claimed production validation metrics yet.",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
  },
] as const;

export const FEATURED_PROJECTS: readonly ProjectItem[] = PROJECTS;

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

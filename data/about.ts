export interface SnapshotMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface WorkflowStage {
  number: string;
  label: string;
  description: string;
}

export interface EngineeringInterestItem {
  number: string;
  title: string;
  description: string;
  icon: "brain" | "mic" | "server" | "flask";
}

export interface ToolkitCategory {
  id: "programming" | "ai-ml" | "backend" | "frontend" | "database-tools";
  category: string;
  items: readonly string[];
}

export interface EducationEntry {
  degreeTag: string;
  degreeTitle: string;
  specialization: string;
  institution: string;
  location: string;
  admissionYear: string;
  expectedGraduation: string;
}

export const ABOUT_OPENING = {
  identifier: "ABOUT",
  headingLead: "The mind behind",
  headingAccent: "intelligent systems.",
  supportingStatement:
    "Computer Science. Artificial Intelligence. Engineering ideas into reality.",
  introLine:
    "I'm Charanjeet MVN — a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at SRM Institute of Science and Technology.",
} as const;

/**
 * Verified snapshot items derived from workspace project & portfolio data.
 * Unverified academic metrics (e.g. CGPA, scholarship, year standing) are
 * intentionally omitted until confirmed against approved academic records.
 */
export const VERIFIED_SNAPSHOT_METRICS: readonly SnapshotMetric[] = [
  {
    id: "systems-built",
    value: "05",
    label: "Systems & Prototypes",
    detail: "Voice AI, cognitive, ML & web",
  },
  {
    id: "workflow-stages",
    value: "04",
    label: "Stack Workflow",
    detail: "Explore to working software",
  },
  {
    id: "tech-domains",
    value: "05",
    label: "Core Disciplines",
    detail: "Languages, ML, APIs, UI & DB",
  },
] as const;

export const WHO_I_AM_CONTENT = {
  label: "// WHO I AM",
  paragraphs: [
    {
      before: "I study ",
      highlight: "Computer Science",
      middle: " with a specialization in ",
      highlightTwo: "Artificial Intelligence and Machine Learning",
      after: " at SRMIST — and I spend much of my time building things with it.",
    },
    {
      before: "I believe the best way to learn AI is to ",
      highlight: "build it, experiment with it, and ship it",
      middle: "",
      highlightTwo: "",
      after: ".",
    },
    {
      before: "I'm interested in understanding ",
      highlight: "how intelligent systems work",
      middle: ", how software architecture supports them, and how technical ideas can become ",
      highlightTwo: "useful products",
      after: ".",
    },
  ],
} as const;

export const WHAT_I_BUILD_CONTENT = {
  label: "// WHAT I BUILD",
  heading: "From intelligent models to working products.",
  lead: "End-to-end intelligent systems. Machine learning pipelines. AI-powered applications. Web products that ship.",
  body: "I work across the engineering stack — from experimenting with models and developing AI workflows to building APIs, connecting databases and deploying functional applications.",
  scopeNote:
    "Represents my end-to-end engineering workflow; individual projects sit at different stages of maturity.",
  stages: [
    {
      number: "01",
      label: "EXPLORE",
      description: "Understand the problem and investigate possible solutions.",
    },
    {
      number: "02",
      label: "EXPERIMENT",
      description: "Develop models, test approaches and evaluate results.",
    },
    {
      number: "03",
      label: "ENGINEER",
      description:
        "Build APIs, interfaces, data pipelines and application architecture.",
    },
    {
      number: "04",
      label: "SHIP",
      description: "Integrate components into working software products.",
    },
  ] satisfies readonly WorkflowStage[],
} as const;

export const CURRENT_FOCUS_CONTENT = {
  label: "// CURRENT FOCUS",
  heading: "Where research meets product engineering.",
  description:
    "Currently contributing to MentiScope at the NIRMAAN Pre-Incubator, IIT Madras, working on cognitive assessment systems and applied AI product development.",
  highlights: ["MENTISCOPE", "NIRMAAN PRE-INCUBATOR", "IIT MADRAS"] as const,
  roleDesignation: "AI Intern (2026 – Present)",
  programName: "NIRMAAN Pre-Incubator · IIT Madras",
  projectSlug: "mentiscope",
  focusAreas: [
    "Cognitive assessment",
    "Python-based assessment modules",
    "FastAPI backend development",
    "Assessment workflows",
    "Applied AI experimentation",
  ] as const,
} as const;

export const ENGINEERING_INTERESTS: readonly EngineeringInterestItem[] = [
  {
    number: "01",
    title: "AI & MACHINE LEARNING",
    description:
      "Exploring machine learning, deep learning, neural networks and intelligent applications.",
    icon: "brain",
  },
  {
    number: "02",
    title: "VOICE INTELLIGENCE",
    description:
      "Interested in speech technologies, conversational systems, AI agents and multi-provider voice architectures.",
    icon: "mic",
  },
  {
    number: "03",
    title: "SOFTWARE ENGINEERING",
    description:
      "Building APIs, backend services, full-stack applications and maintainable software systems.",
    icon: "server",
  },
  {
    number: "04",
    title: "APPLIED RESEARCH",
    description:
      "Exploring cognitive systems, predictive analytics and practical AI applications.",
    icon: "flask",
  },
] as const;

/**
 * Verified technology stack confirmed across projects and portfolio records.
 * Technologies not yet verified against a resume/project in this workspace are excluded.
 */
export const TECHNICAL_TOOLKIT: readonly ToolkitCategory[] = [
  {
    id: "programming",
    category: "PROGRAMMING",
    items: ["Python", "JavaScript", "Java"],
  },
  {
    id: "ai-ml",
    category: "AI & MACHINE LEARNING",
    items: [
      "PyTorch",
      "TensorFlow/Keras",
      "Scikit-learn",
      "OpenCV",
      "NumPy",
      "Pandas",
      "Matplotlib",
    ],
  },
  {
    id: "backend",
    category: "BACKEND",
    items: ["FastAPI", "Node.js", "REST APIs"],
  },
  {
    id: "frontend",
    category: "FRONTEND",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    id: "database-tools",
    category: "DATABASE & TOOLS",
    items: ["PostgreSQL", "MySQL", "Git", "GitHub", "VS Code"],
  },
] as const;

export const EDUCATION_RECORD: EducationEntry = {
  degreeTag: "B.TECH",
  degreeTitle: "Computer Science and Engineering",
  specialization: "Artificial Intelligence and Machine Learning",
  institution: "SRM Institute of Science and Technology",
  location: "Kattankulathur, Tamil Nadu",
  admissionYear: "2024",
  expectedGraduation: "2028 (subject to verification)",
};

export const CURRENT_WORK = {
  eyebrow: "Current Work",
  organization: "NIRMAAN, IIT Madras",
  project: "MentiScope",
  projectSlug: "mentiscope",
  roleLabel: "AI Intern — Mentiscope",
  summary:
    "Contributing to MentiScope, a structured cognitive and psychometric assessment platform associated with NIRMAAN, IIT Madras.",
  responsibilities: [
    "Developing Python-based cognitive and psychometric assessment modules",
    "Building programmatic stimulus-generation functionality for structured evaluations",
    "Integrating assessment workflows across FastAPI services, React, and PostgreSQL",
  ] as const,
} as const;

/* ============================================================================
 * FIVE-CHAPTER EDITORIAL ABOUT DATA MODEL ("BEYOND THE MODEL. INTO THE MAKING.")
 * ============================================================================ */

export interface MindsetQuestionItem {
  number: string;
  tag: string;
  question: string;
  description: string;
}

export interface TechnicalInterestArea {
  number: string;
  title: string;
  description: string;
}

export interface EditorialExperienceEntry {
  number: string;
  organization: string;
  context: string;
  role: string;
  period?: string;
  description: string;
  projectHref?: string;
}

export const ABOUT_CHAPTER_INTRO = {
  label: "01 / ABOUT",
  coordinate: "THE ENGINEERING PROFILE",
  headlineLineOneLead: "BEYOND THE",
  headlineLineOneAccent: "MODEL.",
  headlineLineTwoLead: "INTO THE",
  headlineLineTwoAccent: "MAKING.",
  paragraphs: [
    "I'm Charanjeet MVN, a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at SRMIST.",
    "I enjoy working at the intersection of intelligent models and practical software systems.",
  ] as const,
  profileColophon: [
    { label: "DEGREE", value: "B.Tech CSE (AI & ML)" },
    { label: "UNIVERSITY", value: "SRMIST, Kattankulathur" },
    { label: "DIRECTION", value: "Intelligent Models & Software Systems" },
  ] as const,
} as const;

export const ABOUT_MINDSET_CHAPTER = {
  label: "THE ENGINEERING MINDSET",
  headlineLead: "GOOD QUESTIONS LEAD TO",
  headlineAccent: "BETTER SYSTEMS.",
  items: [
    {
      number: "01",
      tag: "UNDERSTAND",
      question: "Understand",
      description: "Explore the models, concepts, and logic behind an idea.",
    },
    {
      number: "02",
      tag: "CONNECT",
      question: "Connect",
      description: "Bring APIs, models, backends, and interfaces together.",
    },
    {
      number: "03",
      tag: "CREATE IMPACT",
      question: "Create Impact",
      description: "Build solutions that address practical problems.",
    },
  ] satisfies readonly MindsetQuestionItem[],
} as const;

export const ABOUT_INTERESTS_CHAPTER = {
  label: "TECHNICAL DIRECTION",
  headlineLead: "WHERE CURIOSITY MEETS",
  headlineAccent: "ENGINEERING.",
  areas: [
    {
      number: "01",
      title: "Applied AI & Machine Learning",
      description: "Models, experimentation & applied intelligence",
    },
    {
      number: "02",
      title: "AI Systems & Integration",
      description: "APIs, orchestration & connected pipelines",
    },
    {
      number: "03",
      title: "Voice Intelligence",
      description: "Speech recognition, reasoning & synthesis",
    },
    {
      number: "04",
      title: "Full-Stack Engineering",
      description: "User interfaces, services & persistent data",
    },
  ] satisfies readonly TechnicalInterestArea[],
} as const;

export const ABOUT_EXPERIENCE_CHAPTER = {
  label: "BEYOND THE CODE",
  headlineLead: "ENGINEERING IS MORE THAN",
  headlineAccent: "WRITING CODE.",
  supportingCopy:
    "Working alongside teams, shaping product workflows, and engaging with organizations outside the editor.",
  entries: [
    {
      number: "01",
      organization: "MENTISCOPE",
      context: "NIRMAAN Pre-Incubator, IIT Madras",
      role: "AI product development contribution",
      period: "2026 – Present",
      description: "AI product development contribution.",
      projectHref: "/projects/mentiscope",
    },
    {
      number: "02",
      organization: "ACM-W SRM — CORPORATE RELATIONS",
      context: "ACM-W Student Chapter, SRMIST",
      role: "Board Member, Corporate Relations",
      description:
        "Engaging in corporate outreach, communication, sponsorship coordination, and event partnerships.",
    },
  ] satisfies readonly EditorialExperienceEntry[],
} as const;

export const ABOUT_CLOSING_CHAPTER = {
  label: "SIGNATURE",
  lineOne: "CURIOSITY STARTS THE PROCESS.",
  lineTwo: "ENGINEERING BRINGS THE IDEA TO LIFE.",
  supportingLine: "Still learning. Still experimenting. Always building.",
  nextAnchorLabel: "02 / Skills",
  nextAnchorHref: "#skills",
} as const;

export type CapabilityDiagramVariant =
  | "voice-pipeline"
  | "ml-lifecycle"
  | "vision-pipeline"
  | "fullstack-layers"
  | "assessment-workflow"
  | "dev-terminal";

export interface CapabilityProjectLink {
  label: string;
  href: string;
}

export interface EngineeringCapability {
  number: string;
  category: string;
  title: string;
  headline: string;
  description: string;
  capabilities: readonly string[];
  technologies: readonly string[];
  projectContextLabel?: string;
  projectLinks?: readonly CapabilityProjectLink[];
  diagramVariant: CapabilityDiagramVariant;
  /** Kept optional for backwards readability with legacy consumers */
  tags?: readonly string[];
}

export const CAPABILITIES_OPENING = {
  label: "02 / ENGINEERING TOOLKIT",
  metadata: "06 CAPABILITY CHAPTERS · PROJECT-DRIVEN",
  headingLead: "ENGINEERED",
  headingAccent: "THROUGH BUILDING.",
  subtitle: "The capabilities behind my work.",
  intro:
    "My technical capabilities have grown through building intelligent applications, experimenting with machine learning, and engineering software systems that connect ideas to practical solutions.",
} as const;

export const CAPABILITIES_HEADER = {
  eyebrow: CAPABILITIES_OPENING.label,
  title: "Engineered Through Building.",
  subtitle: CAPABILITIES_OPENING.intro,
} as const;

export const CAPABILITIES_EXPLORATION = {
  eyebrow: "TECHNICAL ARCHIVE · 01–06",
  heading: "EXPLORE THE ENGINEERING BEHIND MY WORK.",
  supportingCopy:
    "Explore the technologies, implementation details, workflows, and engineering concepts behind the capabilities presented above.",
  buttonLabel: "EXPLORE TECHNICAL DETAILS",
} as const;

export const ENGINEERING_CAPABILITIES: readonly EngineeringCapability[] = [
  {
    number: "01",
    category: "Voice & Orchestration",
    title: "AI Systems & Integration",
    headline: "Connecting intelligent services into unified systems.",
    description:
      "Exploring how speech recognition, language-model reasoning, and speech synthesis can work together through a coordinated AI application.",
    projectContextLabel: "Project Connection",
    projectLinks: [
      {
        label: "PETER — Multi-Provider Voice Intelligence Agent",
        href: "/projects/peter",
      },
    ],
    capabilities: [
      "Multi-provider AI integration",
      "Speech-to-text and text-to-speech pipelines",
      "LLM orchestration",
      "API integration",
      "Backend coordination",
      "Session management",
    ],
    technologies: ["Python", "FastAPI", "Google Gemini", "Sarvam AI"],
    diagramVariant: "voice-pipeline",
  },
  {
    number: "02",
    category: "Data & Modeling",
    title: "Machine Learning & Data Analysis",
    headline: "Turning raw data into model-driven insights.",
    description:
      "Working through the machine learning lifecycle, from data preparation and feature exploration to model training and evaluation.",
    projectContextLabel: "Applied Experimentation",
    projectLinks: [
      {
        label: "Battery Degradation Analytics & ML Exploration",
        href: "/projects/battery-degradation-analytics",
      },
    ],
    capabilities: [
      "Data preprocessing",
      "Exploratory data analysis",
      "Feature engineering",
      "Model experimentation",
      "Regression and classification",
      "Model evaluation",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    diagramVariant: "ml-lifecycle",
  },
  {
    number: "03",
    category: "Visual Intelligence",
    title: "Computer Vision & Deep Learning",
    headline: "Working with visual data and neural networks.",
    description:
      "Exploring image-processing workflows, neural network concepts, and deep learning tools through practical experimentation.",
    projectContextLabel: "Exploration Area",
    capabilities: [
      "Image processing",
      "Neural network fundamentals",
      "Model experimentation",
      "Computer vision workflows",
    ],
    technologies: ["PyTorch", "TorchVision", "OpenCV"],
    diagramVariant: "vision-pipeline",
  },
  {
    number: "04",
    category: "Application Architecture",
    title: "Full-Stack Application Engineering",
    headline: "Engineering the complete application experience.",
    description:
      "Building connected software applications by bringing frontend interfaces, backend logic, APIs, authentication, and databases together.",
    projectContextLabel: "Project Connections",
    projectLinks: [
      {
        label: "SRM Opportunity Intelligence Platform V2",
        href: "/projects/srm-opportunity-intelligence-platform-v2",
      },
      {
        label: "Smart Bharat — AI-Powered Civic Companion",
        href: "/projects/smart-bharat",
      },
    ],
    capabilities: [
      "Component-based frontend development",
      "REST API integration",
      "Authentication and role-based access",
      "Database integration",
      "Application architecture",
      "Full-stack development",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Supabase",
    ],
    diagramVariant: "fullstack-layers",
  },
  {
    number: "05",
    category: "Structured Workflows",
    title: "Cognitive Assessment & Data Pipelines",
    headline: "Turning assessment workflows into software systems.",
    description:
      "Contributing to AI product development and exploring how cognitive assessment concepts translate into structured software workflows.",
    projectContextLabel: "Product Contribution",
    projectLinks: [
      {
        label: "MentiScope — NIRMAAN Pre-Incubator, IIT Madras",
        href: "/projects/mentiscope",
      },
    ],
    capabilities: [
      "Assessment session management",
      "Stimulus generation",
      "Response collection",
      "Backend service development",
      "Structured data handling",
      "Result retrieval",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL"],
    diagramVariant: "assessment-workflow",
  },
  {
    number: "06",
    category: "Engineering Discipline",
    title: "Software Development Workflow",
    headline: "Building, testing, and maintaining software.",
    description:
      "Applying structured development practices to organize projects, manage code, troubleshoot issues, and maintain reliable development workflows.",
    projectContextLabel: "Core Practice",
    capabilities: [
      "Version control",
      "Debugging",
      "API testing",
      "Development environments",
      "Code organization",
      "Project maintenance",
    ],
    technologies: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
    diagramVariant: "dev-terminal",
  },
] as const;

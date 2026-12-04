export interface EngineeringCapability {
  number: string;
  category: string;
  title: string;
  description: string;
  tags: readonly string[];
}

export const CAPABILITIES_HEADER = {
  eyebrow: "// CAPABILITIES",
  title: "Engineered at the Core.",
  subtitle:
    "Six technical pillars spanning applied machine learning, voice AI orchestration, backend architecture, and research-driven product engineering.",
} as const;

export const ENGINEERING_CAPABILITIES: readonly EngineeringCapability[] = [
  {
    number: "01",
    category: "Intelligence Systems",
    title: "Applied AI & Intelligent Systems",
    description:
      "Designing practical AI applications that combine machine learning, deep learning, neural network concepts, and structured model evaluation around real user tasks.",
    tags: [
      "Machine learning",
      "Deep learning",
      "Intelligent applications",
      "Model evaluation",
    ],
  },
  {
    number: "02",
    category: "Spoken Interfaces",
    title: "Voice AI & Conversational Systems",
    description:
      "Coordinating speech recognition, language model reasoning, and speech synthesis across specialized providers to enable natural conversational workflows.",
    tags: [
      "Speech recognition",
      "LLM integration",
      "Text-to-speech",
      "Multi-provider orchestration",
    ],
  },
  {
    number: "03",
    category: "Data & Prediction",
    title: "Machine Learning & Predictive Analytics",
    description:
      "Building tabular preprocessing, feature-engineering, supervised classification, and predictive modeling workflows for domain-specific problems.",
    tags: [
      "Data preprocessing",
      "Feature engineering",
      "Classification",
      "Predictive modeling",
    ],
  },
  {
    number: "04",
    category: "Service Architecture",
    title: "Backend & API Engineering",
    description:
      "Structuring modular Python and Node.js services, clean REST APIs, and relational persistence layers that reliably expose AI and business logic.",
    tags: ["Python", "FastAPI", "Node.js", "REST APIs", "Database integration"],
  },
  {
    number: "05",
    category: "Product Interfaces",
    title: "Full-Stack Development",
    description:
      "Delivering responsive web interfaces with React, Next.js, and TypeScript connected cleanly to PostgreSQL and MySQL backends.",
    tags: ["React", "Next.js", "JavaScript", "TypeScript", "PostgreSQL", "MySQL"],
  },
  {
    number: "06",
    category: "Cognitive & Vision",
    title: "Research & Experimentation",
    description:
      "Translating experimental hypotheses into testable software—covering cognitive assessment modules, stimulus generation, and computer vision exploration.",
    tags: [
      "Cognitive systems",
      "Computer vision",
      "Applied research",
      "Experimental evaluation",
    ],
  },
] as const;


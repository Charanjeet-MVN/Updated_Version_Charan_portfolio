export interface LeadershipSubRole {
  id: string;
  role: string;
  organization: string;
  year?: string;
  points: readonly string[];
}

export interface ExperienceEntry {
  id: "professional-experience" | "leadership-community";
  number: string;
  title: string;
  role: string;
  organization: string;
  organizationHighlight?: string;
  period?: string;
  description: string;
  contributionsTitle: string;
  contributions?: readonly string[];
  subRoles?: readonly LeadershipSubRole[];
  tagsLabel: "Technical Stack" | "Focus";
  tags: readonly string[];
  icon: "cpu" | "users";
  internalLink?: {
    label: string;
    href: string;
  };
}

export const EXPERIENCE_HEADER = {
  eyebrow: "// LEADERSHIP & EXPERIENCE",
  title: "Leadership & Experience",
  subtitle:
    "Applied AI product development alongside student chapter leadership, technical communities, and campus innovation events.",
} as const;

export const EXPERIENCE_ENTRIES: readonly ExperienceEntry[] = [
  {
    id: "professional-experience",
    number: "01",
    title: "Professional Experience",
    role: "AI Intern — Mentiscope",
    organization: "NIRMAAN Pre-Incubator, IIT Madras",
    organizationHighlight: "IIT Madras Pre-Incubation Ecosystem",
    period: "2026 – Present | Ongoing",
    description:
      "Contributing to the development of Mentiscope, an AI-driven cognitive and psychometric assessment platform, with a focus on translating research concepts into functional software systems.",
    contributionsTitle: "Key Contributions",
    contributions: [
      "Developing Python-based cognitive and psychometric assessment modules.",
      "Engineering programmatic stimulus-generation workflows for structured attention assessments.",
      "Building backend services and REST APIs using Python and FastAPI.",
      "Integrating assessment workflows across React, FastAPI and PostgreSQL.",
      "Contributing to the development of research-oriented assessment functionality.",
    ],
    tagsLabel: "Technical Stack",
    tags: ["Python", "FastAPI", "React", "PostgreSQL"],
    icon: "cpu",
    internalLink: {
      label: "Explore Mentiscope Project",
      href: "/projects/mentiscope",
    },
  },
  {
    id: "leadership-community",
    number: "02",
    title: "Leadership & Community",
    role: "ACM-W SRM · SRM Insider · Event Committees",
    organization: "SRMIST Student Chapters & Technical Events",
    period: "2025 – 2026",
    description:
      "Contributing to corporate relations, AI/ML domain initiatives, event coordination, and inclusive community-driven technical programs across campus.",
    contributionsTitle: "Roles & Contributions",
    subRoles: [
      {
        id: "acm-w-srm",
        role: "Board Member — Corporate Relations",
        organization: "ACM-W Student Chapter, SRMIST",
        points: [
          "Managing corporate outreach and industry engagement initiatives.",
          "Contributing to sponsorship proposals and partnership development.",
          "Supporting corporate relations and event coordination for chapter activities.",
        ],
      },
      {
        id: "srm-insider",
        role: "Member — AIML Domain",
        organization: "SRM Insider",
        points: [
          "Participating in the AI and Machine Learning domain community.",
          "Engaging with technical initiatives and collaborative learning activities.",
        ],
      },
      {
        id: "designathon-2025",
        role: "Committee Member — Designathon 2025",
        organization: "Design-Focused Student Event",
        year: "2025",
        points: [
          "Contributed to event organisation and coordination.",
          "Supported design-focused student activities and event execution.",
        ],
      },
      {
        id: "make-a-thon-2026",
        role: "Volunteer — Make-A-Thon 2026",
        organization: "Student Innovation Hackathon",
        year: "2026",
        points: [
          "Supported hackathon operations and participant coordination.",
          "Contributed to the execution of student innovation activities.",
        ],
      },
      {
        id: "code-for-her-2026",
        role: "Volunteer — Code for Her 2026",
        organization: "Community Technical Initiative",
        year: "2026",
        points: [
          "Supported community-driven initiatives and event activities.",
          "Contributed to an inclusive technical learning environment.",
        ],
      },
    ],
    tagsLabel: "Focus",
    tags: [
      "Corporate Relations",
      "Sponsorships",
      "AIML Community",
      "Event Coordination",
      "Hackathon Operations",
    ],
    icon: "users",
  },
] as const;

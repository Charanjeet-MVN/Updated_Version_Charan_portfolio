export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
  isAvailableInPhase: boolean;
}

export interface SocialLinkItem {
  id: "github" | "linkedin" | "email";
  label: string;
  ariaLabel: string;
  href: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: "cpu" | "code" | "flask" | "zap";
}

export const SITE_IDENTITY = {
  name: "Charanjeet MVN",
  firstName: "Charanjeet",
  lastName: "MVN",
  monogram: "CM",
  positioning: "AI/ML Engineer | Software Engineer | Intelligent Systems Builder",
  roles: [
    "AI/ML Engineer",
    "Software Engineer",
    "Intelligent Systems Builder",
  ] as const,
} as const;

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "About", href: "/#about", sectionId: "about", isAvailableInPhase: true },
  { label: "Skills", href: "/#skills", sectionId: "skills", isAvailableInPhase: true },
  { label: "Projects", href: "/#projects", sectionId: "projects", isAvailableInPhase: true },
  {
    label: "Experience",
    href: "/#experience",
    sectionId: "experience",
    isAvailableInPhase: true,
  },
  {
    label: "Certifications & Recognition",
    href: "/#recognition",
    sectionId: "recognition",
    isAvailableInPhase: true,
  },
] as const;

export const DOCK_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/#home", sectionId: "home", isAvailableInPhase: true },
  { label: "About", href: "/#about", sectionId: "about", isAvailableInPhase: true },
  { label: "Work", href: "/#projects", sectionId: "projects", isAvailableInPhase: true },
  { label: "Contact", href: "/#contact", sectionId: "contact", isAvailableInPhase: true },
] as const;

export const RESUME_CONFIG = {
  label: "Resume",
  downloadLabel: "Download Resume",
  href: "/resume/CharanJeet_MVN_Resume_V2%20(2).pdf",
  downloadFilename: "Charanjeet_MVN_Resume.pdf",
} as const;

export const HERO_CONTENT = {
  badge: SITE_IDENTITY.positioning,
  headlineStart: "Engineering Intelligence.",
  headlineAccentPrefix: "",
  headlineAccent: "Building What Matters.",
  bio: "I'm a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at SRMIST. I explore intelligent systems, build practical AI applications, and engineer software that turns technical ideas into working solutions.",
  primaryCta: {
    label: "Explore Projects",
    href: "#projects",
    isAvailableInPhase: true,
  },
  portrait: {
    src: "/images/cherry-portfolio-new1-cutout.png",
    alt: "Charanjeet MVN — AI/ML & Software Engineer",
  },
} as const;

export const SIGNATURE_HERO_CONTENT = {
  conceptLabel: "AI/ML Engineer · Software Engineer · Intelligent Systems Builder",
  availabilityBadge: "Open to Internships",
  academicLine: "B.Tech CSE (AI & ML), SRMIST",
  currentExperienceLine:
    "AI Intern — MentiScope, NIRMAAN Pre-Incubator, IIT Madras",
  leftName: "CHARANJEET",
  rightName: "MVN",
  rotatingDescriptors: [
    "AI/ML Engineer",
    "Software Engineer",
    "Intelligent Systems Builder",
  ] as const,
  headlineLead: "Engineering Intelligence.",
  headlineAccent: "Building What Matters.",
  floatingLabels: {
    roleBadge: "AI/ML Engineer · Software Engineer",
    availabilityBadge: "Open to Internships",
    academicBadge: "B.Tech CSE (AI & ML) · SRMIST",
  },
  statement:
    "I'm a Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning. Currently contributing to AI product development at MentiScope, NIRMAAN Pre-Incubator, IIT Madras.",
  primaryCta: {
    label: "View Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Contact",
    href: "#contact",
  },
} as const;

export const CREDIBILITY_MARQUEE_ITEMS = [
  "9.14 CGPA",
  "AI Intern · MentiScope · IIT Madras",
  "ACM-W SRM · Corporate Relations",
  "HackerRank",
  "5-Star Python",
  "AI & Machine Learning",
  "SRMIST",
] as const;

export const HERO_CAPABILITIES: readonly CapabilityItem[] = [
  {
    id: "ai-ml",
    title: "AI/ML",
    description: "Modeling · Evaluation · Deployment",
    icon: "cpu",
  },
  {
    id: "software-dev",
    title: "Software Development",
    description: "Full-Stack · APIs · Systems",
    icon: "code",
  },
  {
    id: "research",
    title: "Research",
    description: "Cognitive Systems · Applied AI",
    icon: "flask",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    description: "From idea to working product",
    icon: "zap",
  },
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: "github",
    label: "GitHub",
    ariaLabel: "Charanjeet MVN on GitHub",
    href: "https://github.com/Charanjeet-MVN",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    ariaLabel: "Charanjeet MVN on LinkedIn",
    href: "https://www.linkedin.com/in/charanjeet-mvn/",
  },
  {
    id: "email",
    label: "Email",
    ariaLabel: "Email Charanjeet MVN",
    href: "mailto:charanmvn@gmail.com",
  },
] as const;

export const FUTURE_ARCHITECTURE_ROUTES = [
  "Home",
  "About",
  "Projects",
  "Individual Project Case Studies",
  "Technical Expertise",
  "Experience",
  "Research",
  "Achievements",
  "Education",
  "Certifications",
  "Contact",
] as const;

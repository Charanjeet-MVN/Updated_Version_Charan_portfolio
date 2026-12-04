import { PROJECTS } from "./projects";

export interface OverviewStatItem {
  id: "projects" | "research" | "hackathons" | "leadership" | "education";
  icon: "code" | "flask" | "trophy" | "users" | "graduation";
  value: string;
  label: string;
}

/**
 * Verified overview strip entries aligned with DESIGN_SYSTEM.md.
 * Numeric values are used only where directly verified in project data;
 * other entries use accurate qualitative labels until exact counts are supplied.
 */
export const OVERVIEW_STATISTICS: readonly OverviewStatItem[] = [
  {
    id: "projects",
    icon: "code",
    value: String(PROJECTS.length),
    label: "Projects",
  },
  {
    id: "research",
    icon: "flask",
    value: "Applied AI",
    label: "Research Works",
  },
  {
    id: "hackathons",
    icon: "trophy",
    value: "Prototyping",
    label: "Hackathons",
  },
  {
    id: "leadership",
    icon: "users",
    value: "Technical",
    label: "Leadership Role",
  },
  {
    id: "education",
    icon: "graduation",
    value: "B.Tech CSE (AI & ML)",
    label: "SRMIST, Kattankulathur",
  },
] as const;


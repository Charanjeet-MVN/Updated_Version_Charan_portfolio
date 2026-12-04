import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";

/**
 * Projects overview route using the horizontal full-width showcase structure.
 * Archive filtering and extended case study features are scheduled for the next phase.
 */
export default function ProjectsIndexShellPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader activePath="/projects" />
      <main className="flex-1 bg-white py-12 sm:py-16">
        <Container className="space-y-8">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition-colors hover:text-royal"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <SectionHeader
              title="All Projects"
              subtitle="Full-width engineering project index with expandable technical deep-dives."
            />
          </div>

          <div className="flex flex-col gap-6 sm:gap-7">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}

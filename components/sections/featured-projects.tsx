import { FEATURED_PROJECTS } from "@/data/projects";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeader } from "@/components/shared/section-header";
import { ProjectCard } from "@/components/projects/project-card";

/**
 * 03. Projects — Work Archive & Featured Projects
 * Full-width vertical stack of horizontal project showcase entries.
 */
export function FeaturedProjects() {
  return (
    <section
      id="projects"
      aria-label="Projects and Work Archive"
      className="scroll-mt-24 border-t border-border bg-[#FAFBFD] py-16 sm:py-20 lg:py-24"
    >
      <span id="work" className="sr-only scroll-mt-24" />
      <span id="featured-projects" className="sr-only scroll-mt-24" />

      <Container>
        <MotionReveal>
          <SectionHeader
            title="Projects"
            subtitle="Applied AI, voice intelligence, cognitive assessment, predictive modeling, and full-stack architecture."
            actionLabel="View All Projects"
            actionHref="/projects"
          />
        </MotionReveal>

        <div className="mt-8 flex flex-col gap-6 sm:gap-7">
          {FEATURED_PROJECTS.map((project, index) => (
            <MotionReveal key={project.slug} delay={0.03 * index}>
              <ProjectCard project={project} />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

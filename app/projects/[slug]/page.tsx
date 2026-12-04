import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/navigation/site-header";
import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

/**
 * Full project architecture & case-study detail route.
 */
export default async function ProjectCaseStudyShellPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader activePath="/projects" />
      <main className="flex-1 bg-white py-12 sm:py-16">
        <Container size="narrow" className="space-y-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition-colors hover:text-royal"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <Card variant="elevated" padding="lg" className="space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="index">{project.number}</Badge>
                <Badge variant="category">{project.category}</Badge>
                {project.secondaryCategory && (
                  <span className="inline-flex items-center rounded-full border border-border bg-subtle-slate px-3 py-1 text-xs font-medium text-secondary">
                    {project.secondaryCategory}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-soft-blue/70 px-3 py-1 font-mono text-xs font-semibold text-navy">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-royal" />
                {project.statusLabel}
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {project.title}
              </h1>
              <p className="text-base font-semibold text-royal">
                {project.tagline}
              </p>
              {project.role && (
                <p className="font-mono text-xs text-secondary">
                  Role: {project.role}
                  {project.organization ? ` · ${project.organization}` : ""}
                </p>
              )}
            </div>

            <p className="border-l-2 border-sky-ring pl-4 text-base leading-relaxed text-body">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="tech">
                  {tech}
                </Badge>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 rounded-xl border border-border bg-soft-blue/60 p-6 md:grid-cols-2">
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                  The Problem
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  {project.deepDive.problemAddressed}
                </p>
              </div>
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                  What It Does
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  {project.deepDive.whatItDoes}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                  Key Features
                </h2>
                <ul className="mt-2.5 space-y-2">
                  {project.deepDive.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                  System Architecture
                </h2>
                <ol className="mt-2.5 space-y-2">
                  {project.deepDive.architectureSteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold text-royal">
                        {String(i + 1).padStart(2, "0")}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {project.deepDive.apiEndpoints && (
              <div className="space-y-3 border-t border-border pt-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                  API Endpoints
                </h2>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.deepDive.apiEndpoints.map((ep) => (
                    <div
                      key={ep.path}
                      className="rounded-lg border border-border bg-soft-blue/40 px-3.5 py-2.5"
                    >
                      <code className="font-mono text-xs font-bold text-royal">
                        {ep.path}
                      </code>
                      <p className="mt-0.5 text-xs text-secondary">
                        {ep.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 border-t border-border pt-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                Current Status
              </h2>
              <p className="text-sm leading-relaxed text-body">
                {project.deepDive.currentStatusDetail}
              </p>
            </div>
          </Card>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}

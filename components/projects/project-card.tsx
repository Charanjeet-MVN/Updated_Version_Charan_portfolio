"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, ExternalLink, Layers } from "lucide-react";
import { type ProjectItem } from "@/data/projects";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

function GitHubGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-4 w-4", className)}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export interface ProjectCardProps {
  project: ProjectItem;
  defaultExpanded?: boolean;
}

/**
 * Full-width horizontal project showcase entry with verified status,
 * schematic architecture flow, expandable Technical Deep-Dive & Q&A, and links.
 */
export function ProjectCard({
  project,
  defaultExpanded = false,
}: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);
  const prefersReducedMotion = useReducedMotion();
  const panelId = `deep-dive-${project.slug}`;
  const isInDevelopment = project.maturityStatus === "In Development";

  return (
    <article className="rounded-xl border border-border bg-white p-6 shadow-(--shadow-card) transition-all duration-200 hover:border-sky-ring hover:shadow-(--shadow-card-hover) sm:p-8 lg:p-9">
      {/* 1. Top Metadata Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-md border border-border-blue bg-accent-tint px-2.5 py-1 font-mono text-xs font-semibold tracking-tight text-royal">
            {project.number}
          </span>
          <Badge variant="category" className="shadow-none">
            {project.category}
          </Badge>
          {project.secondaryCategory && (
            <span className="inline-flex items-center rounded-full border border-border bg-subtle-slate px-3 py-1 text-xs font-medium text-secondary">
              {project.secondaryCategory}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-secondary">
          {project.role && (
            <span className="hidden sm:inline font-mono text-[11px] text-secondary">
              {project.role}
            </span>
          )}
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold",
              isInDevelopment
                ? "border-amber-300 bg-amber-50 text-amber-800"
                : "border-border bg-soft-blue/75 text-navy"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                isInDevelopment ? "bg-amber-600" : "bg-royal"
              )}
            />
            {project.statusLabel}
          </span>
        </div>
      </div>

      {/* 2. Title, Tagline, Description & System Flow */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-3 lg:col-span-8">
          <div className="space-y-1.5">
            <h3 className="text-2xl font-bold tracking-[-0.025em] text-navy sm:text-[28px] leading-tight">
              {project.title}
            </h3>
            <p className="text-[15px] font-semibold text-royal sm:text-base leading-snug">
              {project.tagline}
            </p>
          </div>

          <p className="text-[15px] leading-[1.7] text-body">
            {project.description}
          </p>
        </div>

        {/* Schematic System Flow Preview */}
        <div className="rounded-xl border border-border-blue/80 bg-soft-blue/65 p-4 lg:col-span-4">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-royal">
            System Architecture Flow
          </p>
          <ol className="mt-2.5 space-y-1.5">
            {project.architectureFlow.map((step, idx) => (
              <li
                key={step}
                className="flex items-center gap-2 rounded-lg border border-border/80 bg-white px-3 py-1.5 font-mono text-[11.5px] font-medium text-navy"
              >
                <span className="text-royal">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* 3. Tech Stack Pills */}
      <div
        aria-label={`${project.title} technology stack`}
        className="mt-5 flex flex-wrap gap-2"
      >
        {project.technologies.map((tech) => (
          <Badge key={tech} variant="tech" className="px-3 py-1 text-xs">
            {tech}
          </Badge>
        ))}
      </div>

      {/* 4. Bottom Action & Deep-Dive Bar */}
      <div className="mt-6 border-t border-border pt-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={panelId}
            onClick={() => setIsExpanded((prev) => !prev)}
            className={cn(
              "inline-flex items-center gap-2 self-start rounded-lg border px-3.5 py-2 text-[13px] font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal",
              isExpanded
                ? "border-sky-ring bg-accent-tint text-royal"
                : "border-border bg-soft-blue/80 text-navy hover:border-sky-ring hover:bg-accent-tint hover:text-royal"
            )}
          >
            <Layers className="h-4 w-4 text-royal" strokeWidth={1.75} aria-hidden="true" />
            <span>Technical Deep-Dive &amp; Q&amp;A</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                isExpanded && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-white px-3.5 py-2 text-[13px] font-semibold text-navy transition-colors hover:border-royal/40 hover:bg-soft-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
              >
                <GitHubGlyph />
                <span>GitHub</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-royal px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-royal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="group/link inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-3.5 py-2 text-[13px] font-semibold text-royal transition-colors hover:border-sky-ring hover:bg-accent-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
            >
              <span>Full Architecture</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={panelId}
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: EASE_STANDARD }}
              className="overflow-hidden"
            >
              <div className="mt-5 space-y-6 rounded-xl border border-border bg-soft-blue/55 p-5 sm:p-6">
                {/* Problem & What It Does */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-royal">
                      The Problem
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-body">
                      {project.deepDive.problemAddressed}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-royal">
                      What It Does
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-body">
                      {project.deepDive.whatItDoes}
                    </p>
                  </div>
                </div>

                {/* Key Features & Architecture Steps */}
                <div className="grid grid-cols-1 gap-6 border-t border-border/80 pt-5 md:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-royal">
                      Key Features
                    </h4>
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
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-royal">
                      System Architecture
                    </h4>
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

                {/* Optional API Endpoints */}
                {project.deepDive.apiEndpoints && (
                  <div className="border-t border-border/80 pt-5">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-royal">
                      API Endpoints
                    </h4>
                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {project.deepDive.apiEndpoints.map((ep) => (
                        <div
                          key={ep.path}
                          className="flex items-start gap-2.5 rounded-lg border border-border bg-white px-3.5 py-2.5"
                        >
                          <code className="shrink-0 font-mono text-xs font-bold text-royal">
                            {ep.path}
                          </code>
                          <span className="text-xs text-secondary">
                            &mdash; {ep.description}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Highlights, Status & Q&A */}
                <div className="space-y-4 border-t border-border/80 pt-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary mr-1">
                      Engineering Highlights:
                    </span>
                    {project.deepDive.engineeringHighlights.map((hl) => (
                      <Badge key={hl} variant="tech" className="bg-white text-xs">
                        {hl}
                      </Badge>
                    ))}
                  </div>

                  <p className="rounded-lg border border-border-blue bg-white px-4 py-2.5 text-xs leading-relaxed text-body">
                    <strong className="font-mono uppercase tracking-wider text-royal">
                      Status:
                    </strong>{" "}
                    {project.deepDive.currentStatusDetail}
                  </p>

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {project.deepDive.qa.map((item) => (
                      <div
                        key={item.question}
                        className="rounded-lg border border-border bg-white p-4"
                      >
                        <p className="text-[13.5px] font-semibold text-navy leading-snug">
                          {item.question}
                        </p>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

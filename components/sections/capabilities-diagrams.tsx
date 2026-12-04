"use client";

import * as React from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { CapabilityDiagramVariant } from "@/data/capabilities";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";

const DIAGRAM_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

export function CapabilityReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-editorial-reveal=""
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={DIAGRAM_VIEWPORT}
      transition={{ duration: 0.45, delay, ease: EASE_STANDARD }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PanelFrame({
  headerLeft,
  headerRight,
  footerText,
  tone = "light",
  children,
}: {
  headerLeft: string;
  headerRight?: string;
  footerText?: string;
  tone?: "light" | "tinted" | "dark";
  children: React.ReactNode;
}) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border transition-colors duration-200",
        tone === "light" && "border-border bg-white",
        tone === "tinted" && "border-border bg-[#FAFBFD]",
        isDark && "border-slate-800 bg-[#0F172A] text-white"
      )}
    >
      {/* Top Blueprint Header Strip */}
      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5",
          isDark
            ? "border-slate-800 bg-slate-900/75"
            : "border-border bg-[#F8FAFC]"
        )}
      >
        <span
          className={cn(
            "font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em]",
            isDark ? "text-[#60A5FA]" : "text-navy/80"
          )}
        >
          {headerLeft}
        </span>
        {headerRight && (
          <span
            className={cn(
              "font-mono text-[10px] uppercase tracking-[0.14em]",
              isDark ? "text-slate-400" : "text-secondary"
            )}
          >
            {headerRight}
          </span>
        )}
      </div>

      {/* Main Visualization Canvas */}
      <div className="p-4 sm:p-5">{children}</div>

      {/* Grounded Footnote Bar */}
      {footerText && (
        <div
          className={cn(
            "border-t px-4 py-2.5",
            isDark
              ? "border-slate-800 bg-slate-900/55 text-slate-400"
              : "border-border/80 bg-[#FAFBFD] text-secondary"
          )}
        >
          <p className="font-mono text-[10.5px] leading-relaxed">
            {footerText}
          </p>
        </div>
      )}
    </div>
  );
}

/**
 * 01 — Voice Intelligence Turn-Based Pipeline (PETER)
 */
function VoicePipelinePanel() {
  const prefersReducedMotion = useReducedMotion();

  const stages = [
    {
      node: "AUDIO INPUT",
      badge: "INPUT",
      detail: "Browser audio upload · PyAV chunking",
      accent: false,
    },
    {
      node: "SPEECH RECOGNITION",
      badge: "STT",
      detail: "Sarvam Saaras v3 speech-to-text",
      accent: true,
    },
    {
      node: "LLM REASONING",
      badge: "REASONING",
      detail: "Google Gemini · FastAPI session context",
      accent: true,
    },
    {
      node: "SPEECH SYNTHESIS",
      badge: "TTS",
      detail: "Sarvam Bulbul v3 text-to-speech",
      accent: true,
    },
    {
      node: "AUDIO RESPONSE",
      badge: "OUTPUT",
      detail: "Synthesized spoken turn returned",
      accent: false,
    },
  ] as const;

  return (
    <PanelFrame
      headerLeft="ARCHITECTURE · VOICE PIPELINE"
      headerRight="PETER MVP"
      footerText="Orchestrated turn-based voice request-response workflow (non-streaming MVP)."
      tone="tinted"
    >
      <ol className="space-y-0">
        {stages.map((stage, idx) => (
          <li key={stage.node}>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.28,
                delay: idx * 0.045,
                ease: EASE_STANDARD,
              }}
              className={cn(
                "rounded-md border px-3 py-2",
                stage.accent
                  ? "border-border-blue bg-white"
                  : "border-border bg-white/85"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 shrink-0 rounded-full",
                      stage.accent ? "bg-royal" : "bg-navy/35"
                    )}
                  />
                  <span className="truncate font-mono text-[11px] font-bold tracking-[0.05em] text-navy">
                    {stage.node}
                  </span>
                </div>

                <span
                  className={cn(
                    "shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]",
                    stage.accent
                      ? "border-border-blue bg-accent-tint text-royal"
                      : "border-border bg-[#F8FAFC] text-secondary"
                  )}
                >
                  {stage.badge}
                </span>
              </div>
              <p className="mt-0.5 pl-3.5 text-[11px] text-secondary">
                {stage.detail}
              </p>
            </motion.div>

            {idx < stages.length - 1 && (
              <div aria-hidden="true" className="flex h-4 items-center pl-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-4 w-px bg-sky-ring" />
                  <ArrowDown className="h-2.5 w-2.5 text-royal/75" />
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>
    </PanelFrame>
  );
}

/**
 * 02 — Machine Learning Lifecycle + Code Excerpt
 */
function MlLifecyclePanel() {
  const prefersReducedMotion = useReducedMotion();

  const steps = [
    "RAW DATA",
    "DATA PREPARATION",
    "FEATURE ENGINEERING",
    "MODEL TRAINING",
    "EVALUATION",
  ] as const;

  return (
    <PanelFrame
      headerLeft="PIPELINE · ML WORKFLOW"
      headerRight="TABULAR EXPERIMENTATION"
      footerText="Iterative preprocessing, feature analysis, and controlled model evaluation in Python."
      tone="light"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {steps.map((step, idx) => (
            <React.Fragment key={step}>
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: idx * 0.045,
                  ease: EASE_STANDARD,
                }}
                className="rounded-md border border-border-blue/80 bg-accent-tint/60 px-2.5 py-1.5"
              >
                <span className="block font-mono text-[9px] font-semibold text-royal">
                  0{idx + 1}
                </span>
                <span className="block font-mono text-[10.5px] font-bold tracking-[0.04em] text-navy">
                  {step}
                </span>
              </motion.div>

              {idx < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 text-royal/70"
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Clean Python ML Excerpt */}
        <div className="overflow-x-auto rounded-md border border-border bg-[#FAFBFD] p-3 font-mono text-[11px] leading-[1.65] text-navy">
          <div className="mb-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-secondary">
            # Exploratory Workflow Excerpt
          </div>
          <pre className="whitespace-pre text-navy/90">
            <code>
              <span className="text-royal">clean_df</span> = raw_df.dropna().copy()
              {"\n"}
              X_tr, X_te, y_tr, y_te = train_test_split(X, y)
              {"\n"}
              <span className="text-royal">model</span>.fit(X_tr, y_tr)
            </code>
          </pre>
        </div>
      </div>
    </PanelFrame>
  );
}

/**
 * 03 — Computer Vision Pixel-Grid & Neural Pipeline
 */
function VisionPipelinePanel() {
  const prefersReducedMotion = useReducedMotion();

  const stages = [
    { label: "IMAGE INPUT", meta: "Pixel Matrix" },
    { label: "PREPROCESSING", meta: "Resize · Normalize" },
    { label: "MODEL", meta: "Neural Layers" },
    { label: "PREDICTION", meta: "Output Inference" },
  ] as const;

  const highlightedCells = new Set([5, 6, 9, 10]);

  return (
    <PanelFrame
      headerLeft="WORKFLOW · VISUAL PROCESSING"
      headerRight="PYTORCH · OPENCV"
      footerText="Conceptual image preprocessing and neural network forward-pass experimentation."
      tone="tinted"
    >
      <div className="space-y-4">
        {/* Compact Spatial Pixel Matrix Header */}
        <div className="flex items-center gap-3.5 rounded-md border border-border bg-white p-3">
          <div
            aria-hidden="true"
            className="grid shrink-0 grid-cols-4 gap-1 rounded border border-border bg-[#FAFBFD] p-1.5"
          >
            {Array.from({ length: 16 }).map((_, cellIdx) => (
              <span
                key={cellIdx}
                className={cn(
                  "h-2.5 w-2.5 rounded-[2px]",
                  highlightedCells.has(cellIdx)
                    ? "bg-royal/85"
                    : cellIdx % 3 === 0
                      ? "bg-royal-soft"
                      : "bg-[#E2E8F0]"
                )}
              />
            ))}
          </div>
          <div className="min-w-0">
            <span className="block font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-navy">
              Spatial Tensor Grid
            </span>
            <span className="block text-[11px] text-secondary">
              Structured pixel sampling &amp; normalization before forward pass
            </span>
          </div>
        </div>

        {/* Sequential Stage Flow */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {stages.map((stage, idx) => (
            <motion.div
              key={stage.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.28,
                delay: idx * 0.05,
                ease: EASE_STANDARD,
              }}
              className="flex items-center justify-between gap-2 rounded-md border border-border bg-white px-3 py-2"
            >
              <div className="min-w-0">
                <span className="block font-mono text-[10.5px] font-bold tracking-[0.04em] text-navy">
                  {stage.label}
                </span>
                <span className="block text-[10.5px] text-secondary">
                  {stage.meta}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[10px] font-bold text-royal">
                0{idx + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </PanelFrame>
  );
}

/**
 * 04 — Full-Stack 4-Tier System Architecture
 */
function FullStackArchitecturePanel() {
  const prefersReducedMotion = useReducedMotion();

  const layers = [
    {
      code: "L1",
      title: "USER INTERFACE",
      detail: "React / Next.js component views & role-based dashboards",
    },
    {
      code: "L2",
      title: "APPLICATION / API LAYER",
      detail: "REST routes, Server Actions & request validation",
    },
    {
      code: "L3",
      title: "AUTHENTICATION & BUSINESS LOGIC",
      detail: "Session auth, access rules & domain logic workflows",
    },
    {
      code: "L4",
      title: "DATABASE",
      detail: "PostgreSQL relational schemas & Row Level Security",
    },
  ] as const;

  return (
    <PanelFrame
      headerLeft="ARCHITECTURE · LAYERED STACK"
      headerRight="SYSTEM TOPOLOGY"
      footerText="Technologies listed are applied selectively across separate projects rather than bundled in one stack."
      tone="light"
    >
      <div className="relative space-y-2 pl-4">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-1.5 top-4 w-px bg-sky-ring"
        />

        {layers.map((layer, idx) => (
          <motion.div
            key={layer.code}
            initial={prefersReducedMotion ? false : { opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.28,
              delay: idx * 0.05,
              ease: EASE_STANDARD,
            }}
            className="relative rounded-md border border-border bg-[#FAFBFD] px-3 py-2 transition-colors duration-150 hover:border-border-blue hover:bg-accent-tint/35"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[13px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-royal bg-white"
            />
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-mono text-[11px] font-bold tracking-[0.04em] text-navy">
                {layer.title}
              </span>
              <span className="shrink-0 font-mono text-[10px] font-semibold text-royal">
                {layer.code}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-secondary">{layer.detail}</p>
          </motion.div>
        ))}
      </div>
    </PanelFrame>
  );
}

/**
 * 05 — Cognitive Assessment Lifecycle & Verified MentiScope API Contract
 */
function AssessmentWorkflowPanel() {
  const prefersReducedMotion = useReducedMotion();

  const stages = [
    "ASSESSMENT START",
    "STIMULUS",
    "USER RESPONSE",
    "SESSION PROCESSING",
    "RESULTS",
  ] as const;

  const endpoints = [
    "POST /api/start",
    "POST /api/answer",
    "POST /api/finish",
    "GET /api/result/{session_id}",
  ] as const;

  return (
    <PanelFrame
      headerLeft="WORKFLOW · SESSION PIPELINE"
      headerRight="MENTISCOPE · IIT MADRAS"
      footerText="Contributor software workflow integrating structured assessment sessions across FastAPI and PostgreSQL."
      tone="tinted"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {stages.map((stage, idx) => (
            <React.Fragment key={stage}>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.26,
                  delay: idx * 0.045,
                  ease: EASE_STANDARD,
                }}
                className={cn(
                  "rounded-md border px-2 py-1 font-mono text-[10.5px] font-bold tracking-[0.04em]",
                  idx === 0 || idx === stages.length - 1
                    ? "border-border-blue bg-white text-royal"
                    : "border-border bg-white text-navy"
                )}
              >
                {stage}
              </motion.span>
              {idx < stages.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 text-royal/75"
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Verified Session Endpoints Strip */}
        <div className="border-t border-border pt-3">
          <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-secondary">
            Session Service Endpoints
          </p>
          <div className="flex flex-wrap gap-1.5">
            {endpoints.map((ep) => (
              <code
                key={ep}
                className="rounded border border-border bg-white px-2 py-1 font-mono text-[10.5px] text-navy"
              >
                {ep}
              </code>
            ))}
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}

/**
 * 06 — Software Development Workflow Terminal Panel
 */
function DevWorkflowTerminalPanel() {
  const prefersReducedMotion = useReducedMotion();

  const loopSteps = [
    "PLAN",
    "DEVELOP",
    "TEST",
    "VERSION CONTROL",
    "ITERATE",
  ] as const;

  return (
    <PanelFrame
      headerLeft="WORKFLOW · ENGINEERING PRACTICE"
      headerRight="LOCAL DEV & GIT"
      footerText="Structured repository organization, iterative testing, and clean version control."
      tone="dark"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {loopSteps.map((step, idx) => (
            <React.Fragment key={step}>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.26,
                  delay: idx * 0.045,
                  ease: EASE_STANDARD,
                }}
                className="rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10.5px] font-semibold tracking-[0.05em] text-white"
              >
                {step}
              </motion.span>
              {idx < loopSteps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0 text-[#3B82F6]"
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="overflow-x-auto rounded border border-slate-800 bg-slate-950/75 p-3 font-mono text-[11px] leading-[1.65] text-slate-300">
          <div>
            <span className="text-[#60A5FA]">$</span> git status --short
          </div>
          <div className="text-slate-400">
            # Organize modular UI, backend services &amp; API handlers
          </div>
          <div>
            <span className="text-[#60A5FA]">$</span> verify endpoints, types &amp; incremental changes
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}

export function CapabilityEvidenceDiagram({
  variant,
}: {
  variant: CapabilityDiagramVariant;
}) {
  switch (variant) {
    case "voice-pipeline":
      return <VoicePipelinePanel />;
    case "ml-lifecycle":
      return <MlLifecyclePanel />;
    case "vision-pipeline":
      return <VisionPipelinePanel />;
    case "fullstack-layers":
      return <FullStackArchitecturePanel />;
    case "assessment-workflow":
      return <AssessmentWorkflowPanel />;
    case "dev-terminal":
      return <DevWorkflowTerminalPanel />;
  }
}

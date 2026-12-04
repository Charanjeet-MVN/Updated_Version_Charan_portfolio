"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Cpu, Layers, Terminal } from "lucide-react";
import { EASE_STANDARD } from "@/lib/motion";

const FLOATING_NODES = [
  {
    id: "ai-voice",
    label: "Applied AI & Voice",
    stack: "Gemini · Sarvam AI",
    icon: Cpu,
    position: "top-3 left-2 sm:top-5 sm:left-4",
    delay: 0.1,
    duration: 5.4,
    floatY: 5,
  },
  {
    id: "ml-core",
    label: "ML Pipelines",
    stack: "PyTorch · Scikit-learn",
    icon: Layers,
    position: "top-8 right-1 sm:top-10 sm:right-3",
    delay: 0.25,
    duration: 6.0,
    floatY: 4,
  },
  {
    id: "systems",
    label: "Systems & APIs",
    stack: "FastAPI · Next.js · SQL",
    icon: Terminal,
    position: "bottom-3 right-3 sm:bottom-5 sm:right-6",
    delay: 0.18,
    duration: 5.7,
    floatY: 5,
  },
] as const;

/**
 * Layered 3D architectural visualization representing AI engineering,
 * interconnected computational nodes, and full-stack system depth.
 */
export function NeuralCore3D() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 20, mass: 0.6 };
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-5.5, 5.5]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [5.5, -5.5]),
    springConfig
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="3D AI Engineering Core Visualization"
      className="relative flex min-h-[340px] w-full items-center justify-center sm:min-h-[410px]"
      style={{ perspective: 1100 }}
    >
      {/* Ambient Royal & Soft-Blue Volumetric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(37,99,235,0.16)_0%,_rgba(147,197,253,0.22)_42%,_transparent_74%)] blur-2xl sm:h-[360px] sm:w-[360px]"
      />

      {/* Interactive 3D Stage */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_STANDARD }}
        className="relative flex h-[320px] w-full max-w-[440px] items-center justify-center rounded-3xl border border-white/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.88)_0%,rgba(244,247,252,0.78)_60%,rgba(239,246,255,0.88)_100%)] shadow-[0_28px_70px_-18px_rgba(15,23,42,0.12),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-md sm:h-[380px]"
      >
        {/* Subtle Architectural Back Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-2xl border border-border-blue/60 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:20px_20px] opacity-55"
        />

        {/* Orbital Depth Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[230px] w-[230px] rounded-full border border-sky-ring/45 sm:h-[270px] sm:w-[270px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[168px] w-[168px] rounded-full border border-dashed border-royal/25 sm:h-[196px] sm:w-[196px]"
        />

        {/* Central Translucent Neural Core Lens */}
        <div
          className="relative z-10 flex h-36 w-36 items-center justify-center rounded-full border border-white/95 bg-white/80 shadow-[0_20px_48px_-12px_rgba(37,99,235,0.28),inset_0_2px_6px_rgba(255,255,255,0.95)] backdrop-blur-md sm:h-44 sm:w-44"
          style={
            prefersReducedMotion ? undefined : { transform: "translateZ(26px)" }
          }
        >
          <svg
            viewBox="0 0 180 180"
            fill="none"
            className="h-full w-full p-3"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="edgeLine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            {/* Inner Soft Ambient Core Halo */}
            <circle cx="90" cy="90" r="56" fill="url(#coreGlow)" />

            {/* Interconnected Neural Lattice Edges */}
            <g stroke="url(#edgeLine)" strokeWidth="1.5" strokeLinecap="round">
              <line x1="90" y1="90" x2="90" y2="34" />
              <line x1="90" y1="90" x2="138" y2="62" />
              <line x1="90" y1="90" x2="138" y2="118" />
              <line x1="90" y1="90" x2="90" y2="146" />
              <line x1="90" y1="90" x2="42" y2="118" />
              <line x1="90" y1="90" x2="42" y2="62" />

              {/* Outer Hexagon Connections */}
              <polygon
                points="90,34 138,62 138,118 90,146 42,118 42,62"
                stroke="#93C5FD"
                strokeOpacity="0.65"
                strokeWidth="1.2"
                fill="none"
              />
            </g>

            {/* Peripheral Computational Nodes */}
            {[
              [90, 34],
              [138, 62],
              [138, 118],
              [90, 146],
              [42, 118],
              [42, 62],
            ].map(([cx, cy]) => (
              <g key={`${cx}-${cy}`}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="6"
                  fill="#FFFFFF"
                  stroke="#2563EB"
                  strokeWidth="2"
                />
                <circle cx={cx} cy={cy} r="2" fill="#2563EB" />
              </g>
            ))}

            {/* Central Computational Kernel */}
            <circle
              cx="90"
              cy="90"
              r="18"
              fill="#FFFFFF"
              stroke="#2563EB"
              strokeWidth="2.5"
            />
            <circle cx="90" cy="90" r="9.5" fill="#2563EB" />
            <circle cx="87" cy="87" r="2.5" fill="#FFFFFF" fillOpacity="0.85" />
          </svg>
        </div>

        {/* Bottom-Left Subtle System Label */}
        <div
          className="absolute bottom-3.5 left-4 hidden items-center gap-2 rounded-full border border-border-blue/80 bg-white/85 px-3 py-1 backdrop-blur-xs sm:inline-flex"
          style={
            prefersReducedMotion ? undefined : { transform: "translateZ(16px)" }
          }
        >
          <span className="h-1.5 w-1.5 rounded-full bg-royal" aria-hidden="true" />
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy">
            Architecture · AI Core
          </span>
        </div>

        {/* Floating Translucent Depth Elements */}
        {FLOATING_NODES.map((node) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.id}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -node.floatY, 0] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: node.duration,
                      repeat: Infinity,
                      repeatType: "mirror",
                      ease: "easeInOut",
                      delay: node.delay,
                    }
              }
              style={
                prefersReducedMotion
                  ? undefined
                  : { transform: "translateZ(38px)" }
              }
              className={`absolute z-20 flex items-center gap-2.5 rounded-xl border border-white/95 bg-white/90 px-3 py-2 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.15)] backdrop-blur-md ${node.position}`}
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border-blue bg-accent-tint text-royal">
                <Icon className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-[11.5px] font-bold tracking-tight text-navy">
                  {node.label}
                </p>
                <p className="font-mono text-[10px] text-secondary">
                  {node.stack}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}


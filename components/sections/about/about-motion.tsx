"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";

const EDITORIAL_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

/**
 * Lightweight viewport-triggered reveal wrapper respecting prefers-reduced-motion
 * and keeping text visible when animations/scripts are disabled.
 */
export function EditorialReveal({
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
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{ duration: 0.42, delay, ease: EASE_STANDARD }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Display-line entrance helper with gentle vertical ease and reduced-motion safety.
 */
export function EditorialLineReveal({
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
    return <span className={cn("block", className)}>{children}</span>;
  }

  return (
    <motion.span
      data-editorial-reveal=""
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={EDITORIAL_VIEWPORT}
      transition={{ duration: 0.48, delay, ease: EASE_STANDARD }}
      className={cn("block", className)}
    >
      {children}
    </motion.span>
  );
}

"use client";

import * as React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-cursor="interactive"]';

/**
 * Lightweight custom cursor with a subtle electric-blue interaction ring.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = React.useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = React.useState(false);
  const [isPressed, setIsPressed] = React.useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.45 });

  React.useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);

      const target = e.target as Element | null;
      setIsHoveringInteractive(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setIsPressed(true);
    };
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReducedMotion, cursorX, cursorY]);

  if (prefersReducedMotion || !isVisible) {
    return null;
  }

  return (
    <>
      {/* Outer Electric-Blue Interaction Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHoveringInteractive ? 44 : 28,
          height: isHoveringInteractive ? 44 : 28,
          scale: isPressed ? 0.86 : 1,
          backgroundColor: isHoveringInteractive
            ? "rgba(37, 99, 235, 0.08)"
            : "rgba(37, 99, 235, 0)",
          borderColor: isHoveringInteractive
            ? "rgba(37, 99, 235, 0.72)"
            : "rgba(37, 99, 235, 0.42)",
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="pointer-events-none fixed top-0 left-0 z-50 rounded-full border-[1.5px]"
      />

      {/* Inner Precision Center Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHoveringInteractive ? 0.5 : 1,
          opacity: isPressed ? 0.5 : 0.9,
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed top-0 left-0 z-50 h-1.5 w-1.5 rounded-full bg-royal"
      />
    </>
  );
}

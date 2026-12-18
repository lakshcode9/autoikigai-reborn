"use client";

import { motion, useReducedMotion } from "framer-motion";

// A small burst of squares in the brand colours (they echo the gold square in the logo).
const COLORS = ["#1b2a5e", "#a8863b", "#a8863b", "#1b2a5e", "#d9c58f"];

export function Burst() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className="pointer-events-none absolute left-1/2 top-12 h-0 w-0" aria-hidden>
      {Array.from({ length: 26 }).map((_, i) => {
        const angle = (i / 26) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
        const dist = 90 + (i % 5) * 28;
        return (
          <motion.span
            key={i}
            className="absolute block"
            style={{ width: 7 + (i % 3) * 2, height: 7 + (i % 3) * 2, background: COLORS[i % COLORS.length] }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
            animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist + 40, opacity: 0, rotate: 200 + i * 20, scale: 1 }}
            transition={{ duration: 1.1 + (i % 4) * 0.12, ease: [0.2, 0.8, 0.3, 1] }}
          />
        );
      })}
    </div>
  );
}

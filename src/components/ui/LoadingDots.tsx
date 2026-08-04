"use client";

import { motion } from "framer-motion";

/**
 * LoadingDots — a subtle three-dot animation shown while the AI is thinking.
 *
 * Intentionally minimal: in a luxury context, the "waiting" state should
 * feel unhurried rather than anxious. The gold dots and gentle bounce
 * convey "preparing something special" rather than "buffering."
 */
export default function LoadingDots() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3" role="status" aria-label="CHARIS is thinking">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 rounded-full bg-gold-400/60"
          animate={{
            y: [0, -6, 0],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import LoadingDots from "@/components/ui/LoadingDots";
import type { ThinkingIndicatorProps } from "@/types";

/** Pulsing dots shown while the model is composing its next reply. */
export default function ThinkingIndicator({
  label = "CHARIS",
}: ThinkingIndicatorProps) {
  return (
    <motion.div
      className="flex justify-start mb-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="glass rounded-2xl rounded-bl-md px-5 py-3">
        <p className="text-[10px] font-medium tracking-wider uppercase text-gold-400/70 mb-1">
          {label}
        </p>
        <LoadingDots />
      </div>
    </motion.div>
  );
}

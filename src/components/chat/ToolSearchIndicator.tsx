"use client";

import { motion } from "framer-motion";
import LoadingDots from "@/components/ui/LoadingDots";
import type { ToolSearchIndicatorProps } from "@/types";

/**
 * Shown while the `find_luxury_gifts` tool executes on the server.
 * Replaces a raw spinner with concierge-appropriate copy.
 */
export default function ToolSearchIndicator({
  messageId,
  partIndex,
}: ToolSearchIndicatorProps) {
  return (
    <motion.div
      key={`${messageId}-tool-${partIndex}`}
      className="flex justify-start mb-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="glass rounded-2xl rounded-bl-md px-5 py-3">
        <p className="text-[10px] font-medium tracking-wider uppercase text-gold-400/70 mb-1">
          CHARIS
        </p>
        <div className="flex items-center gap-2">
          <span className="text-cream-200 text-sm">Curating your selection</span>
          <LoadingDots />
        </div>
      </div>
    </motion.div>
  );
}

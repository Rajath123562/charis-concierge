"use client";

import { motion } from "framer-motion";
import type { ChatErrorBannerProps } from "@/types";

/**
 * Graceful failure state for the chat experience.
 *
 * We deliberately avoid surfacing raw API errors or internal env var names
 * — that would leak implementation details and break the luxury brand voice.
 */
export default function ChatErrorBanner({
  message = "We apologize for the interruption. Please try again in a moment — we'll be right with you.",
}: ChatErrorBannerProps) {
  return (
    <motion.div
      className="flex justify-center mb-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="glass rounded-2xl px-6 py-5 border border-gold-400/15 max-w-md text-center">
        <p className="text-cream-100 text-sm font-medium mb-2">
          Our concierge is currently unavailable
        </p>
        <p className="text-cream-300 text-xs leading-relaxed">{message}</p>
      </div>
    </motion.div>
  );
}

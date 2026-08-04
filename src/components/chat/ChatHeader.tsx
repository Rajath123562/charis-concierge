"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { ChatHeaderProps } from "@/types";

/**
 * ChatHeader — top navigation bar for the consultation screen.
 *
 * Keeps the CHARIS branding centered while giving users a clear path back
 * to their dashboard without breaking the immersive chat experience.
 */
export default function ChatHeader({
  backHref = "/dashboard",
  title = "CHARIS",
  subtitle = "Gift Consultation",
}: ChatHeaderProps) {
  return (
    <motion.header
      className="relative z-20 border-b border-gold-400/10 bg-wine-950/80 backdrop-blur-xl"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link
          href={backHref}
          className="flex items-center gap-2 text-cream-300 hover:text-cream-100 transition-colors group"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:-translate-x-0.5 transition-transform"
            aria-hidden="true"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span className="text-sm">Back</span>
        </Link>

        <div className="text-center">
          <h1 className="heading-luxury text-lg text-cream-100">{title}</h1>
          <p className="text-[10px] text-cream-300/60 tracking-wider uppercase">
            {subtitle}
          </p>
        </div>

        {/* Invisible spacer mirrors the back link width for optical centering */}
        <div className="w-16" aria-hidden="true" />
      </div>
    </motion.header>
  );
}

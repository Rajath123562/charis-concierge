"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import type { ChatInputBarProps } from "@/types";

/**
 * Sticky input bar anchored to the bottom of the chat screen.
 * Auto-focuses on mount so guests can start typing immediately.
 */
export default function ChatInputBar({
  input,
  isLoading,
  onInputChange,
  onSubmit,
}: ChatInputBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="border-t border-gold-400/10 bg-wine-950/80 backdrop-blur-xl">
      <form
        onSubmit={onSubmit}
        className="max-w-3xl mx-auto px-4 sm:px-6 py-4"
      >
        <div className="flex items-center gap-3 glass rounded-xl px-4 py-2">
          <input
            ref={inputRef}
            value={input}
            onChange={onInputChange}
            placeholder="Type your message..."
            className="flex-1 bg-transparent text-cream-100 text-sm placeholder:text-cream-300/40 outline-none"
            disabled={isLoading}
            maxLength={2000}
            aria-label="Chat message input"
          />
          <motion.button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Send message"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-wine-950"
              aria-hidden="true"
            >
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </motion.button>
        </div>
      </form>
    </div>
  );
}

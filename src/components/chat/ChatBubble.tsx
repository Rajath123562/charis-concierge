"use client";

import { motion } from "framer-motion";
import type { ChatBubbleProps } from "@/types";

/**
 * ChatBubble — renders a single message in the conversation.
 *
 * Visual distinction between speakers is critical for readability in a
 * concierge experience: the AI's messages use a frosted-glass effect
 * (approachable, service-oriented), while user messages use the gold
 * gradient to reinforce their role as the client.
 */
export default function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <motion.div
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`
          max-w-[80%] sm:max-w-[70%] rounded-2xl px-5 py-3.5
          ${
            isUser
              ? "gradient-gold text-wine-950 rounded-br-md"
              : "glass rounded-bl-md"
          }
        `}
      >
        {/* Subtle role label — keeps the conversation anchored */}
        <p
          className={`text-[10px] font-medium tracking-wider uppercase mb-1.5 ${
            isUser ? "text-wine-800/60" : "text-gold-400/70"
          }`}
        >
          {isUser ? "You" : "CHARIS"}
        </p>

        {/* Message body — preserves line breaks from the AI's prose */}
        <div
          className={`text-sm leading-relaxed whitespace-pre-wrap ${
            isUser ? "text-wine-950" : "text-cream-100"
          }`}
        >
          {content}
        </div>
      </div>
    </motion.div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import MessagePartRenderer from "@/components/chat/MessagePartRenderer";
import ThinkingIndicator from "@/components/chat/ThinkingIndicator";
import ChatErrorBanner from "@/components/chat/ChatErrorBanner";
import type { MessageFeedProps } from "@/types";

/**
 * Scrollable message list for the consultation thread.
 * Auto-scrolls to the latest message so long conversations stay readable.
 */
export default function MessageFeed({
  messages,
  isLoading,
  hasError,
}: MessageFeedProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="popLayout">
          {messages.map((message) => (
            <div key={message.id}>
              {(message.parts ?? []).map((_, partIndex) => (
                <MessagePartRenderer
                  key={`${message.id}-${partIndex}`}
                  message={message}
                  partIndex={partIndex}
                />
              ))}
            </div>
          ))}
        </AnimatePresence>

        {isLoading && <ThinkingIndicator />}

        {hasError && <ChatErrorBanner />}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

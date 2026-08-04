"use client";

import { useChat } from "@ai-sdk/react";
import MessageFeed from "@/components/chat/MessageFeed";
import ChatInputBar from "@/components/chat/ChatInputBar";

/**
 * ChatInterface — orchestrates the CHARIS concierge conversation.
 *
 * Wires the Vercel AI SDK's `useChat` hook to our presentation layer.
 * Business logic (validation, Groq calls, catalog search) lives entirely
 * in `/api/chat`; this component only handles rendering and user input.
 */
export default function ChatInterface() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, error } =
    useChat({
      maxSteps: 3,
      initialMessages: [
        {
          id: "welcome",
          role: "assistant",
          content:
            "Welcome to CHARIS. I'm delighted to be your guide today. Let's find something truly exceptional — may I ask, who is this gift for?",
        },
      ],
    });

  return (
    <div className="flex flex-col h-full">
      <MessageFeed
        messages={messages}
        isLoading={isLoading}
        hasError={Boolean(error)}
      />
      <ChatInputBar
        input={input}
        isLoading={isLoading}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

"use client";

import ChatBubble from "@/components/chat/ChatBubble";
import ProductCarousel from "@/components/chat/ProductCarousel";
import ToolSearchIndicator from "@/components/chat/ToolSearchIndicator";
import type { MessagePartRendererProps, MockGift } from "@/types";

/**
 * Renders a single "part" within an AI SDK message.
 *
 * Messages can contain plain text, an in-flight tool call, or a tool result
 * with product cards — this component picks the right visual for each shape.
 */
export default function MessagePartRenderer({
  message,
  partIndex,
}: MessagePartRendererProps) {
  const part = message.parts?.[partIndex];
  if (!part) return null;

  if (part.type === "text" && part.text.trim()) {
    return (
      <ChatBubble
        key={`${message.id}-text-${partIndex}`}
        role={message.role as "user" | "assistant"}
        content={part.text}
      />
    );
  }

  if (part.type === "tool-invocation") {
    const { toolInvocation } = part;

    if (toolInvocation.state !== "result") {
      return (
        <ToolSearchIndicator
          messageId={message.id}
          partIndex={partIndex}
        />
      );
    }

    // Only render carousel for our gift search tool — future tools stay isolated
    if (
      toolInvocation.toolName === "find_luxury_gifts" &&
      toolInvocation.state === "result"
    ) {
      const gifts = toolInvocation.result as MockGift[];
      if (gifts?.length > 0) {
        return (
          <ProductCarousel
            gifts={gifts}
            messageId={message.id}
            partIndex={partIndex}
          />
        );
      }
    }
  }

  return null;
}

import { z } from "zod";

export const chatRequestSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant", "system", "data", "tool"]),
      content: z.string(),
    })
  ),
});

export const giftSearchToolSchema = z.object({
  budget: z.number().describe("The exact user budget limit in USD"),
  tags: z.array(z.string()).optional().describe("Keywords such as recipient or occasion"),
});
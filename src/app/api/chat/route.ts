import { streamText, tool } from "ai";
import { createGroq } from "@ai-sdk/groq";
import { findLuxuryGifts } from "@/lib/catalog";
import { SYSTEM_PROMPT } from "@/lib/ai";
import { giftSearchToolSchema } from "@/lib/validations/chat";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      console.error("GROQ_API_KEY is not configured in .env.local");
      return Response.json({ error: "API Key missing" }, { status: 503 });
    }

    const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });

    const result = streamText({
      model: groq("llama-3.3-70b-versatile"),
      system: SYSTEM_PROMPT,
      messages,
      tools: {
        find_luxury_gifts: tool({
          description: "Search the luxury gift catalog. CALL THIS ONLY AFTER GATHERING THE EXACT BUDGET.",
          parameters: giftSearchToolSchema,
          execute: async (params) => findLuxuryGifts(params),
        }),
      },
      maxSteps: 3,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Server error in /api/chat:", error);
    return Response.json({ error: "Concierge unavailable" }, { status: 500 });
  }
}
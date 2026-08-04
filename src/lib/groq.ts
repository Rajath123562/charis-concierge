import "server-only";

import { createGroq } from "@ai-sdk/groq";

/**
 * Server-side Groq provider factory.
 *
 * `GROQ_API_KEY` is never prefixed with `NEXT_PUBLIC_`, so Next.js keeps it
 * on the server. The `server-only` guard below throws at build time if this
 * module is ever imported from a Client Component — a second line of defense
 * beyond env var naming conventions.
 */
export function createGroqProvider() {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured");
  }

  return createGroq({ apiKey });
}

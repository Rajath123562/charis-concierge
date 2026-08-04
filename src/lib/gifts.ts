import giftsData from "@/data/gifts.json";
import type { Gift, LegacyGiftSearchParams } from "@/types";

/**
 * Search and filter the luxury gift catalog based on the AI's gathered preferences.
 * Returns the top 3 matches sorted by a simple relevance heuristic.
 */
export function searchGifts(params: LegacyGiftSearchParams): Gift[] {
  const gifts = giftsData as Gift[];

  const scored = gifts
    .map((gift) => {
      let score = 0;

      // Budget filter — must fit within the client's stated range
      if (params.maxBudget && gift.priceUSD > params.maxBudget) {
        return { gift, score: -1 };
      }
      if (params.minBudget && gift.priceUSD < params.minBudget) {
        return { gift, score: -1 };
      }

      if (params.occasion) {
        const occasionLower = params.occasion.toLowerCase();
        const matched = gift.occasion.some(
          (o) =>
            o.toLowerCase().includes(occasionLower) ||
            occasionLower.includes(o.toLowerCase())
        );
        if (matched) score += 3;
      }

      if (params.recipientType) {
        const recipientLower = params.recipientType.toLowerCase();
        const matched = gift.recipientType.some(
          (r) =>
            r.toLowerCase().includes(recipientLower) ||
            recipientLower.includes(r.toLowerCase())
        );
        if (matched) score += 3;
      }

      if (params.category) {
        const catLower = params.category.toLowerCase();
        if (gift.category.toLowerCase().includes(catLower)) {
          score += 2;
        }
      }

      // Slight preference for items that use more of the stated budget
      if (params.maxBudget) {
        const utilization = gift.priceUSD / params.maxBudget;
        if (utilization > 0.5) score += 1;
      }

      return { gift, score };
    })
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.gift);

  // Never return empty — fall back to budget-filtered picks
  if (scored.length === 0) {
    return gifts
      .filter((g) => !params.maxBudget || g.priceUSD <= params.maxBudget)
      .slice(0, 3);
  }

  return scored;
}

export function getGiftById(id: string): Gift | undefined {
  return (giftsData as Gift[]).find((g) => g.id === id);
}

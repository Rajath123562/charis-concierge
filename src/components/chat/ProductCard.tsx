"use client";

import { motion } from "framer-motion";
import type { ProductCardProps } from "@/types";

/**
 * ProductCard — displays a single luxury gift recommendation inline in the chat.
 *
 * When the AI's `find_luxury_gifts` tool returns results, each matched gift
 * is rendered as one of these cards. The staggered entrance (driven by `index`)
 * creates a reveal effect that feels curated rather than dumped.
 *
 * Design note: We use a gradient "hero" area at the top with a large emoji
 * as a placeholder. In production, this would be a high-res product image
 * from an asset CDN. The emoji approach avoids broken-image states during
 * prototyping while still communicating the product category at a glance.
 */
export default function ProductCard({ gift, index }: ProductCardProps) {
  // Format price with locale-aware thousands separators
  const formattedPrice = gift.price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  });

  return (
    <motion.div
      className="glass shimmer-border rounded-2xl overflow-hidden group cursor-pointer min-w-[240px] max-w-[280px] flex-shrink-0"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay: index * 0.15,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4, scale: 1.02 }}
    >
      {/* Product hero area — gradient background with category icon */}
      <div className="relative h-36 gradient-wine flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-wine-950/60" />
        <motion.span
          className="text-6xl relative z-10"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.15 + 0.2, duration: 0.4 }}
        >
          {/* Map product tags to a relevant emoji — simple heuristic for the prototype */}
          {getProductEmoji(gift.tags)}
        </motion.span>
      </div>

      {/* Product details */}
      <div className="p-5">
        {/* Product name — Playfair Display for luxury feel */}
        <h3 className="heading-luxury text-base text-cream-100 mb-2 leading-tight">
          {gift.name}
        </h3>

        {/* Price — gold to match the brand accent color */}
        <p className="text-gold-400 font-semibold text-lg mb-3">
          {formattedPrice}
        </p>

        {/* One-liner description — clamped to 2 lines for uniform card height */}
        <p className="text-cream-200 text-xs leading-relaxed line-clamp-2 mb-4">
          {gift.description}
        </p>

        {/* CTA button */}
        <motion.button
          className="w-full py-2.5 rounded-xl border border-gold-400/30 text-gold-400 text-xs font-medium tracking-wide uppercase hover:bg-gold-400/10 hover:border-gold-400/50 transition-all duration-300 cursor-pointer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View Details
        </motion.button>
      </div>
    </motion.div>
  );
}

/**
 * Maps product tags to a representative emoji.
 * This is a quick visual cue for the prototype — would be replaced
 * by actual product images from a CDN in production.
 */
function getProductEmoji(tags: string[]): string {
  const tagSet = tags.map((t) => t.toLowerCase()).join(" ");
  if (tagSet.includes("watch")) return "⌚";
  if (tagSet.includes("jewelry") || tagSet.includes("pendant")) return "💎";
  if (tagSet.includes("experience") || tagSet.includes("retreat")) return "🏡";
  if (tagSet.includes("briefcase") || tagSet.includes("leather")) return "💼";
  return "🎁"; // Fallback for uncategorized gifts
}

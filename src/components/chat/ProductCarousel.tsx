"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/chat/ProductCard";
import type { ProductCarouselProps } from "@/types";

/**
 * Horizontal scroll row of gift cards returned by the AI tool.
 * Staggered entrance per card makes recommendations feel hand-picked.
 */
export default function ProductCarousel({
  gifts,
  messageId,
  partIndex,
}: ProductCarouselProps) {
  return (
    <motion.div
      key={`${messageId}-products-${partIndex}`}
      className="mb-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 px-1 snap-x snap-mandatory">
        {gifts.map((gift, i) => (
          <div key={gift.id} className="snap-start">
            <ProductCard gift={gift} index={i} />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

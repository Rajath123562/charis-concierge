"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import type { PastGiftCardProps } from "@/types";

export default function PastGiftCard({
  recipient,
  occasion,
  date,
  giftChosen,
  budget,
  status,
  index,
}: PastGiftCardProps) {
  const isDelivered = status === "Delivered";

  return (
    <GlassCard
      className="group hover:bg-wine-800/30 transition-colors duration-500"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -3 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="heading-luxury text-lg text-cream-100">
            For {recipient}
          </h3>
          <p className="text-cream-300 text-sm">{occasion}</p>
        </div>
        <motion.span
          className={`
            text-xs font-medium px-3 py-1 rounded-full
            ${
              isDelivered
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                : "bg-gold-400/15 text-gold-400 border border-gold-400/20"
            }
          `}
        >
          {status}
        </motion.span>
      </div>

      {/* Gift info */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-base">🎁</span>
          <p className="text-cream-100 text-sm font-medium">{giftChosen}</p>
        </div>
        <div className="flex items-center justify-between text-xs text-cream-300">
          <span>{budget}</span>
          <span>{new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
      </div>
    </GlassCard>
  );
}

"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

const features = [
  {
    icon: "🎯",
    title: "Personalized Curation",
    description:
      "Our AI asks thoughtful questions to truly understand your recipient — their passions, personality, and the sentiment you wish to convey.",
  },
  {
    icon: "💎",
    title: "Luxury Selection",
    description:
      "Every recommendation is drawn from a curated collection of the world's finest brands — Hermès, Cartier, Baccarat, and beyond.",
  },
  {
    icon: "🎁",
    title: "Effortless Elegance",
    description:
      "From consultation to curation, the experience is seamless. Beautifully presented recommendations, ready to delight.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Features() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="label-luxury mb-4">Why CHARIS</p>
          <h2 className="heading-luxury text-3xl sm:text-4xl md:text-5xl">
            Gifting as an{" "}
            <span className="gradient-gold-text">Art Form</span>
          </h2>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, i) => (
            <GlassCard
              key={i}
              shimmer
              className="text-center group hover:bg-wine-800/30 transition-colors duration-500"
              variants={cardVariants}
              whileHover={{ y: -5 }}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="heading-luxury text-xl mb-3 text-cream-100">
                {feature.title}
              </h3>
              <p className="text-cream-200 text-sm leading-relaxed">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

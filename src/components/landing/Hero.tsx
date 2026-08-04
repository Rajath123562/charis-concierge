"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { HeroParticle } from "@/types";

/* Floating gold particles — decorative motion for the landing hero */
function Particles() {
  const [particles, setParticles] = useState<HeroParticle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: "-5%",
            width: p.size,
            height: p.size,
            background: `rgba(212, 175, 55, ${0.2 + Math.random() * 0.3})`,
          }}
          animate={{
            y: [0, -window?.innerHeight * 1.2 || -1200],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.2,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      <Particles />

      {/* Radial glow behind text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-wine-800/30 blur-[120px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Label */}
        <motion.p
          className="label-luxury mb-6"
          custom={0}
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          Luxury AI Gift Concierge
        </motion.p>

        {/* Main heading */}
        <motion.h1
          className="heading-luxury text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-6"
          custom={1}
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          <span className="block">The Art of</span>
          <span className="block gradient-gold-text">Gifting, Perfected.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-cream-200 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          custom={2}
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          CHARIS is your personal AI concierge — crafting bespoke luxury gift
          recommendations through intimate conversation.
        </motion.p>

        {/* CTA */}
        <motion.div
          custom={3}
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          <Link href="/auth">
            <Button variant="primary" size="lg">
              Begin Your Consultation
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Button>
          </Link>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          className="mt-16 mx-auto w-px h-20 bg-gradient-to-b from-gold-400/50 to-transparent"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: 1.5, duration: 1, ease: "easeOut" }}
          style={{ transformOrigin: "top" }}
        />
      </div>
    </section>
  );
}

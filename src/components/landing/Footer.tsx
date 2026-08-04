"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Gold divider */}
        <motion.div
          className="w-16 h-px mx-auto mb-8 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />

        {/* Brand name */}
        <motion.p
          className="heading-luxury text-2xl text-cream-100 mb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          CHARIS
        </motion.p>

        {/* Tagline */}
        <motion.p
          className="text-cream-300 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          © 2026 — Crafted with care.
        </motion.p>
      </div>
    </footer>
  );
}

"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
  const orbs = [
    {
      size: 400,
      x: "10%",
      y: "20%",
      color: "rgba(74, 4, 4, 0.4)",
      delay: 0,
      duration: 12,
    },
    {
      size: 300,
      x: "70%",
      y: "10%",
      color: "rgba(212, 175, 55, 0.08)",
      delay: 2,
      duration: 15,
    },
    {
      size: 350,
      x: "50%",
      y: "60%",
      color: "rgba(107, 16, 16, 0.3)",
      delay: 4,
      duration: 18,
    },
    {
      size: 250,
      x: "80%",
      y: "70%",
      color: "rgba(212, 175, 55, 0.05)",
      delay: 1,
      duration: 14,
    },
    {
      size: 200,
      x: "20%",
      y: "80%",
      color: "rgba(139, 26, 26, 0.2)",
      delay: 3,
      duration: 16,
    },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(80px)",
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, 0, -15, 0],
            scale: [1, 1.1, 1, 0.95, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: orb.delay,
          }}
        />
      ))}
    </div>
  );
}

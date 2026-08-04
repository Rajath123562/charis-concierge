"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { type ReactNode } from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variant?: "default" | "dark" | "gold";
  shimmer?: boolean;
  className?: string;
}

export default function GlassCard({
  children,
  variant = "default",
  shimmer = false,
  className = "",
  ...motionProps
}: GlassCardProps) {
  const variantClasses = {
    default: "glass",
    dark: "glass-dark",
    gold: "glass-gold",
  };

  return (
    <motion.div
      className={`
        ${variantClasses[variant]}
        ${shimmer ? "shimmer-border" : ""}
        rounded-2xl p-6
        ${className}
      `}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}

"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import type { ButtonBaseProps } from "@/types";

interface ButtonProps extends HTMLMotionProps<"button">, ButtonBaseProps {
  children: ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  ...motionProps
}: ButtonProps) {
  const baseClasses =
    "relative inline-flex items-center justify-center font-inter font-medium rounded-xl transition-all duration-300 cursor-pointer overflow-hidden";

  const variantClasses = {
    primary:
      "gradient-gold text-wine-950 shadow-lg shadow-gold-400/20 hover:shadow-gold-400/40",
    secondary:
      "border border-gold-400/30 text-gold-400 hover:bg-gold-400/10 hover:border-gold-400/50",
    ghost: "text-cream-200 hover:text-cream-100 hover:bg-white/5",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm gap-1.5",
    md: "px-6 py-3 text-base gap-2",
    lg: "px-8 py-4 text-lg gap-2.5",
  };

  const sharedProps = {
    className: `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`,
    whileHover: { scale: 1.03, y: -1 },
    whileTap: { scale: 0.98 },
    ...motionProps,
  };

  const inner = (
    <>
      {variant === "primary" && (
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a href={href} {...sharedProps}>
        {inner}
      </motion.a>
    );
  }

  return <motion.button {...sharedProps}>{inner}</motion.button>;
}

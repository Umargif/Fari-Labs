import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "fade" | "mask" | "parallax";
}

export function SectionReveal({ children, className = "", variant = "mask" }: SectionRevealProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax Effect
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  
  // Mask Reveal Effect
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.25], // Triggers in the first 25% of the section entering viewport
    ["inset(10% 5% 10% 5% round 40px)", "inset(0% 0% 0% 0% round 0px)"]
  );
  
  // Opacity/Scale for Fade variant
  const opacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.15], [0.9, 1]);

  if (variant === "fade") {
    return (
      <motion.div
        ref={ref}
        style={{ opacity, scale }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === "parallax") {
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        <motion.div style={{ y }}>
          {children}
        </motion.div>
      </div>
    );
  }

  // Default "mask" variant
  return (
    <motion.div
      ref={ref}
      style={{ clipPath, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

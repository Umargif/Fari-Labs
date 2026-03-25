import { motion } from "motion/react";

interface CreativeDividerProps {
  text: string;
  direction?: "left" | "right";
  className?: string;
}

export function CreativeDivider({ text, direction = "left", className = "" }: CreativeDividerProps) {
  const cleanText = text.replace(/•/g, "");
  return (
    <div className={`relative overflow-hidden py-12 ${className}`}>
      {/* Background Gradient Line */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      {/* Scrolling Text */}
      <motion.div 
        className="whitespace-nowrap flex items-center gap-8 md:gap-16"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-8 md:gap-16 text-[5vw] font-bold uppercase tracking-tighter leading-none select-none">
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#c6a66d] to-[#c6a66d]/50">{cleanText}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#c6a66d] to-[#c6a66d]/50">{cleanText}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

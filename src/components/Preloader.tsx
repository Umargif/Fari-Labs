import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      }
    });

    // Counter Animation
    const counterInterval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(counterInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    // Exit Animation
    tl.to(counterRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power4.inOut",
      delay: 2.5 // Wait for counter
    })
    .to(containerRef.current, {
      y: "-100%",
      duration: 1.2,
      ease: "power4.inOut",
    });

    return () => clearInterval(counterInterval);
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[9999] bg-[#0e0e0e] text-[#f0f0f0] flex items-end justify-end p-10 md:p-20"
    >
      <div ref={counterRef} className="text-[15vw] leading-none font-display font-bold tracking-tighter">
        {count}%
      </div>
    </div>
  );
}

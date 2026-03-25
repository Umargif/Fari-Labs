import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.5 }); // Reduced delay for faster feel

    // Initial Zoom Out Reveal
    tl.from(textRef.current, {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out",
      skewY: 7,
    })
    .from(subRef.current, {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }, "-=1")
    .from(ctaRef.current, {
      y: 20,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }, "-=0.8");

    // Parallax Zoom on Scroll (Text only now)
    gsap.to(textRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      y: 100, // Parallax movement
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="hero" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 overflow-hidden pt-20">
      {/* Logo */}
      <div className="absolute top-6 left-6 md:left-12 z-50">
        <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-white/20 bg-white/10 backdrop-blur-md shadow-xl group hover:scale-105 transition-transform duration-500">
          <img 
            src="https://i.imgur.com/KOVwB0t.png" 
            alt="Fari Labs Logo" 
            className="w-full h-full object-cover scale-150" 
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Background removed to show global video */}
      
      <div className="max-w-[1800px] mx-auto w-full relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-white/20 pb-8">
          <div ref={subRef} className="max-w-xl mb-8 md:mb-0">
             <span className="block text-[#c6a66d] font-mono text-xs tracking-[0.2em] mb-4 uppercase drop-shadow-md">
               Fari Labs
             </span>
             <p className="text-white/90 text-sm md:text-base leading-relaxed font-light drop-shadow-md">
               Fari Labs help businesses grow through high-converting websites, local SEO, Google business profile optimization, and AI automation.
             </p>
          </div>
          <div className="hidden md:flex items-center gap-4">
             <div className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center animate-spin-slow backdrop-blur-sm">
               <ArrowDownRight className="w-4 h-4 text-white" />
             </div>
             <span className="text-xs uppercase tracking-widest text-white/80 drop-shadow-md">Scroll to Explore</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
          <h1 ref={textRef} className="text-[4.5vw] md:text-[6vw] leading-[0.9] font-bold tracking-tighter text-white drop-shadow-lg">
            Look Premium. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c6a66d] to-white">Convert Better.</span> <br />
            Grow Faster.
          </h1>

          <div ref={ctaRef} className="flex flex-col sm:flex-row items-center gap-6 shrink-0 lg:mb-4">
            <a 
              href="https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-4 px-8 py-4 bg-[#c6a66d] hover:bg-white text-black transition-all duration-500 rounded-full overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              <svg viewBox="0 0 24 24" fill="currentColor" className="relative w-6 h-6">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </a>
            
            <a 
              href="mailto:umarfari73@gmail.com?subject=Website%20Inquiry%20-%20Fari%20Labs"
              className="text-white hover:text-[#c6a66d] transition-colors font-display font-bold tracking-widest uppercase text-sm border-b border-transparent hover:border-[#c6a66d] pb-1"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Philosophy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 70%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });

    // Creative Reveal Sequence
    tl.fromTo(imageWrapperRef.current, 
      { 
        clipPath: "inset(0% 0% 100% 0%)",
        scale: 1.1 
      },
      { 
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 1.5,
        ease: "power4.inOut",
      }
    )
    .from(imageRef.current, {
      scale: 1.5,
      duration: 1.5,
      ease: "power4.out",
    }, "<")
    .from(textRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    }, "-=0.8")
    .from(badgeRef.current, {
      scale: 0,
      rotation: -45,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(1.7)",
    }, "-=0.6");

    // Parallax Watermark
    gsap.to(watermarkRef.current, {
      x: -100,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });

  }, { scope: containerRef });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imageWrapperRef.current) return;
    const { left, top, width, height } = imageWrapperRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    
    gsap.to(imageWrapperRef.current, {
      rotationY: x * 15,
      rotationX: -y * 15,
      duration: 0.5,
      ease: "power2.out",
      transformPerspective: 1000,
    });
    
    gsap.to(badgeRef.current, {
      x: x * 40,
      y: y * 40,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to([imageWrapperRef.current, badgeRef.current], {
      rotationY: 0,
      rotationX: 0,
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
    });
  };

  return (
    <section ref={containerRef} id="philosophy" className="relative py-24 md:py-32 px-6 md:px-12 overflow-hidden bg-white border-t border-zinc-100">
      
      {/* Background Watermark */}
      <div 
        ref={watermarkRef}
        className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap opacity-[0.05] text-[20vw] font-bold leading-none pointer-events-none select-none font-display text-black"
      >
        STRATEGY
      </div>

      <div className="max-w-[1800px] mx-auto w-full relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Image Side with 3D Tilt */}
          <div 
            className="relative group perspective-1000"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div 
              ref={imageWrapperRef}
              className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-2xl border border-zinc-200 shadow-2xl shadow-black/5"
            >
              <img 
                ref={imageRef}
                src="https://images.pexels.com/photos/374710/pexels-photo-374710.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Wall Street Strategy" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
            </div>
            
            {/* Floating Badge */}
            <div 
              ref={badgeRef}
              className="absolute -bottom-6 -right-6 bg-[#c6a66d] text-white p-6 rounded-xl shadow-xl hidden md:block z-30"
            >
              <span className="block text-4xl font-bold mb-1">10x</span>
              <span className="text-xs font-mono uppercase tracking-widest">Growth Potential</span>
            </div>
          </div>

          {/* Text Side */}
          <div ref={textRef} className="relative">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight mb-8">
              <span className="text-black">Good Gets Noticed.</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c6a66d] to-zinc-600">Exceptional Gets Booked.</span>
            </h2>

            <div className="space-y-6 text-lg md:text-xl text-zinc-600 font-light leading-relaxed max-w-xl">
              <p>
                In a saturated market, looking good isn’t enough. Performance is what separates brands that get attention from brands that get clients.
              </p>
              <p>
                If your visibility isn’t converting into bookings, sales, or measurable growth, it’s not a branding problem — it’s a strategy problem. And it’s time to fix it.
              </p>
              <div className="pt-6 flex flex-wrap gap-6 items-center">
                <a 
                  href="https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#c6a66d] hover:text-black transition-colors border-b border-[#c6a66d] hover:border-black pb-1 font-mono text-sm uppercase tracking-widest"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>
                <span className="text-zinc-300 hidden sm:inline">/</span>
                <a 
                  href="mailto:umarfari73@gmail.com?subject=Website%20Inquiry%20-%20Fari%20Labs"
                  className="inline-flex items-center gap-2 text-zinc-500 hover:text-black transition-colors border-b border-transparent hover:border-black pb-1 font-mono text-sm uppercase tracking-widest"
                >
                  Email Us
                </a>
              </div>
            </div>

            <div className="mt-12 h-px w-full bg-gradient-to-r from-[#c6a66d] to-transparent opacity-30" />
          </div>

        </div>
      </div>
    </section>
  );
}

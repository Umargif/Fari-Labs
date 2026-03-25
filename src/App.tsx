import { useEffect, Suspense, lazy, useState, useRef } from "react";
import Lenis from "lenis";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
// import { ContactWidget } from "@/components/ContactWidget"; // Lazy loaded now
import { CustomCursor } from "@/components/ui/cursor";

// Lazy load components below the fold
const ContactWidget = lazy(() => import("@/components/ContactWidget").then(module => ({ default: module.ContactWidget })));
const Philosophy = lazy(() => import("@/components/Philosophy").then(module => ({ default: module.Philosophy })));
const Results = lazy(() => import("@/components/Results").then(module => ({ default: module.Results })));
const Problem = lazy(() => import("@/components/Problem").then(module => ({ default: module.Problem })));
const Services = lazy(() => import("@/components/Services").then(module => ({ default: module.Services })));
const Process = lazy(() => import("@/components/Process").then(module => ({ default: module.Process })));
const About = lazy(() => import("@/components/About").then(module => ({ default: module.About })));
const Contact = lazy(() => import("@/components/Contact").then(module => ({ default: module.Contact })));
const Footer = lazy(() => import("@/components/Footer").then(module => ({ default: module.Footer })));
const SectionReveal = lazy(() => import("@/components/ui/SectionReveal").then(module => ({ default: module.SectionReveal })));
const CreativeDivider = lazy(() => import("@/components/ui/CreativeDivider").then(module => ({ default: module.CreativeDivider })));

export default function App() {
  const [isDesktop, setIsDesktop] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = () => {
      if (video.paused) {
        video.play().catch(e => console.error("Video play failed:", e));
      }
    };

    video.addEventListener('pause', playVideo);
    
    // Also try to play when visibility changes (e.g., coming back from another tab)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        playVideo();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      video.removeEventListener('pause', playVideo);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    // Check if device has a fine pointer (mouse/trackpad)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    setIsDesktop(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    // Only enable smooth scrolling on devices with fine pointers (mouse)
    // This improves performance and native feel on touch devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-[#e0e0e0] selection:bg-[#c6a66d] selection:text-black cursor-none overflow-x-hidden">
      <Suspense fallback={null}>
        <ContactWidget />
      </Suspense>
      
      {/* Global Background Video */}
      <div className="fixed inset-0 z-0 w-full h-full overflow-hidden bg-black">
        {/* Creative Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 via-black/20 to-black/80 z-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/20 z-10" /> {/* Base dimming */}
        
        {/* Poster image always visible as background/fallback */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center scale-105"
          style={{ 
            backgroundImage: "url('https://images.pexels.com/photos/1409899/pexels-photo-1409899.jpeg')",
            filter: "hue-rotate(10deg) contrast(1.1) saturate(1.3)"
          }}
        />

        {/* Video only visible on md screens and up */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.pexels.com/photos/1409899/pexels-photo-1409899.jpeg"
          className="w-full h-full object-cover scale-105 md:animate-slow-zoom absolute inset-0 will-change-transform"
          style={{ filter: "hue-rotate(10deg) contrast(1.1) saturate(1.3)" }}
        >
          <source src="https://videos.pexels.com/video-files/1409899/1409899-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
      </div>

      {isDesktop && (
        <div className="hidden md:block">
          <CustomCursor />
        </div>
      )}
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        
        <Suspense fallback={<div className="h-20" />}>
          <CreativeDivider text="VISION   STRATEGY   EXECUTION" direction="left" />
          
          <SectionReveal variant="mask">
            <Philosophy />
          </SectionReveal>

          <CreativeDivider text="GROWTH   SYSTEMS   AI   AUTOMATION" direction="right" />

          <SectionReveal variant="fade">
            <Services />
          </SectionReveal>

          <CreativeDivider text="ROADMAP   CLARITY   SCALE" direction="left" />

          <SectionReveal variant="mask">
            <Process />
          </SectionReveal>

          <CreativeDivider text="IMPACT   METRICS   REVENUE" direction="left" />

          <SectionReveal variant="mask">
            <Results />
          </SectionReveal>

          <CreativeDivider text="CHALLENGES   SOLUTIONS   INNOVATION" direction="right" />

          <SectionReveal variant="mask">
            <Problem />
          </SectionReveal>

          <CreativeDivider text="TEAM   CULTURE   MISSION" direction="left" />

          <SectionReveal variant="mask">
            <About />
          </SectionReveal>

          <CreativeDivider text="LET'S BUILD   TOGETHER" direction="right" />

          <SectionReveal variant="fade">
            <Contact />
          </SectionReveal>
        </Suspense>
      </main>
      
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

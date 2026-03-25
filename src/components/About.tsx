import { motion } from "motion/react";
import { FadeIn } from "@/components/animations";

export function About() {
  return (
    <section id="about" className="py-32 px-4 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c6a66d] rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-white rounded-full blur-[128px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative group max-w-xs mx-auto lg:mx-0"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
              <img 
                src="https://i.imgur.com/yqxTl6C.png" 
                alt="Umar Fari - Founder" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              <div className="absolute bottom-6 left-6 z-20">
                <p className="text-[#c6a66d] font-mono text-xs tracking-widest uppercase mb-1">Founder</p>
                <h3 className="text-white font-display text-2xl">Umar Fari</h3>
              </div>
            </div>
            
            {/* Decorative Frame */}
            <div className="absolute -top-4 -right-4 w-full h-full border border-[#c6a66d]/30 rounded-2xl -z-10 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
          </motion.div>

          {/* Text Section */}
          <div className="space-y-8">
            <FadeIn>
              <h2 className="text-[#c6a66d] font-mono text-sm tracking-[0.2em] uppercase mb-4">The Visionary</h2>
              <h3 className="text-4xl md:text-6xl font-serif font-light text-white leading-[1.1] mb-8">
                Crafting digital <span className="italic text-[#c6a66d]">masterpieces</span> for the modern era.
              </h3>
              
              <div className="space-y-6 text-lg text-zinc-400 font-light leading-relaxed">
                <p>
                  "I founded Fari Labs with a singular mission: to bridge the gap between <span className="text-white">human creativity</span> and <span className="text-white">artificial intelligence</span>."
                </p>
                <p>
                  We don't just build websites; we architect digital ecosystems that breathe, adapt, and grow. In a world of noise, we design the signal.
                </p>
              </div>

              <div className="pt-8 flex flex-wrap gap-6 items-center">
                 <a 
                  href="https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-8 py-4 bg-white text-black rounded-full overflow-hidden transition-all hover:bg-[#c6a66d]"
                >
                  <span className="relative z-10 font-mono text-xs uppercase tracking-widest font-bold group-hover:text-white transition-colors">
                    Connect on WhatsApp
                  </span>
                </a>
                
                <div className="h-px w-12 bg-white/20" />
                
                <span className="font-serif italic text-2xl text-[#c6a66d]">Umar Fari</span>
              </div>
            </FadeIn>
          </div>
          
        </div>
      </div>
    </section>
  );
}

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Fari Labs didn’t just redesign our website — they transformed how we generate bookings.",
    author: "Mahmoud Abdelmoniem",
    role: "Founder, Mankind Gentlemen Barbershop",
    image: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=200&auto=format&fit=crop"
  },
  {
    quote: "The AI automation alone saved us hours every week. It feels like magic.",
    author: "Alex S.",
    role: "Owner, Blossom & Bloom",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
  }
];

export function Results() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} id="results" className="relative min-h-screen flex flex-col justify-center py-32 overflow-hidden border-t border-white/5 bg-black">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#c6a66d]/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white/5 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      {/* --- Testimonials --- */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="text-center mb-24">
          <span className="text-[#c6a66d] font-mono text-sm tracking-widest uppercase mb-4 block drop-shadow-md">Client Stories</span>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tighter uppercase text-white drop-shadow-lg">What Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="relative p-10 md:p-14 rounded-[2rem] bg-zinc-900/50 border border-white/10 overflow-hidden group hover:border-[#c6a66d]/30 transition-all duration-500 shadow-2xl backdrop-blur-sm"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-8 right-8 text-white/5 group-hover:text-[#c6a66d]/10 transition-colors duration-500">
                <Quote className="w-24 h-24 rotate-12" />
              </div>
              
              <div className="relative z-10">
                <div className="mb-8 flex gap-1">
                  {[1, 2, 3, 4, 5].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#c6a66d] fill-[#c6a66d] drop-shadow-sm" />
                  ))}
                </div>
                
                <blockquote className="text-2xl md:text-3xl font-medium leading-snug mb-10 text-white font-serif italic tracking-tight">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex items-center gap-5 border-t border-white/10 pt-8">
                  <div className="w-14 h-14 rounded-full overflow-hidden border border-white/10 group-hover:border-[#c6a66d]/50 transition-colors shadow-sm">
                    <img src={testimonial.image} alt={testimonial.author} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <div>
                    <div className="font-bold text-white uppercase tracking-wide text-sm">{testimonial.author}</div>
                    <div className="text-xs text-gray-400 font-mono mt-1">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-24 flex flex-col items-center gap-6">
          <a 
            href="https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white hover:text-[#c6a66d] transition-colors border-b border-white hover:border-[#c6a66d] pb-1 font-mono text-sm uppercase tracking-widest"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
          </a>
          <a 
            href="mailto:umarfari73@gmail.com?subject=Website%20Inquiry%20-%20Fari%20Labs"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1 font-mono text-sm uppercase tracking-widest"
          >
            Email Us
          </a>
        </div>
      </div>

    </section>
  );
}

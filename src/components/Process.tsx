import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Discovery Call or Chat",
    description: "We explore your goals and current challenges.",
    action: "Chat on WhatsApp",
    link: "https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    )
  },
  {
    id: "02",
    title: "Custom Strategy",
    description: "You get a clear roadmap tailored to your business.",
    action: null,
    link: null,
    icon: null
  },
  {
    id: "03",
    title: "Execution & Growth",
    description: "We take care of everything. You start attracting better clients and growing faster.",
    action: null,
    link: null,
    icon: null
  }
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="relative py-32 px-4 bg-white border-t border-zinc-100 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c6a66d] rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-zinc-200 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter text-black mb-6"
          >
            Strategic, Simple <br />
            <span className="text-[#c6a66d]">Built to Scale</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c6a66d]/30 to-transparent z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 group"
            >
              {/* Number Badge */}
              <div className="w-24 h-24 mx-auto bg-white border border-[#c6a66d]/30 rounded-full flex items-center justify-center mb-8 relative group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_-10px_rgba(198,166,109,0.3)]">
                <span className="text-3xl font-mono font-bold text-[#c6a66d]">{step.id}</span>
                {index < 2 && (
                  <div className="absolute -right-4 md:-right-[calc(50%+2rem)] top-1/2 -translate-y-1/2 text-[#c6a66d]/30 hidden md:block">
                    <ArrowDown className="w-6 h-6 -rotate-90" />
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="text-center px-4">
                <h3 className="text-2xl font-bold text-black mb-4">{step.title}</h3>
                <p className="text-zinc-600 leading-relaxed mb-6 min-h-[3rem]">
                  {step.description}
                </p>

                {step.action && (
                  <a 
                    href={step.link!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#25D366] hover:text-white transition-colors font-mono text-sm uppercase tracking-wider border border-[#25D366]/20 hover:border-[#25D366] hover:bg-[#25D366] px-4 py-2 rounded-full duration-300"
                  >
                    {step.icon}
                    {step.action}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer / CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center max-w-2xl mx-auto bg-gradient-to-b from-zinc-50 to-transparent p-12 rounded-3xl border border-zinc-200"
        >
          <p className="text-xl md:text-2xl text-black font-light mb-8 leading-relaxed">
            No risk. All Clarity. <br />
            <span className="text-zinc-500">No endless meetings, Just structure and results.</span>
          </p>
          
          <div className="flex flex-col items-center gap-6 mb-8">
          <a 
            href="https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-bold tracking-wide transition-all duration-300 hover:scale-105 shadow-lg shadow-[#25D366]/20"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
          </a>
            <a 
              href="mailto:umarfari73@gmail.com?subject=Website%20Inquiry%20-%20Fari%20Labs"
              className="inline-flex items-center gap-2 text-zinc-500 hover:text-black transition-colors border-b border-transparent hover:border-black pb-1 font-mono text-sm uppercase tracking-widest"
            >
              Email Us
            </a>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-4 text-zinc-500 text-sm">
            <a href="mailto:umarfari73@gmail.com" className="hover:text-black transition-colors border-b border-transparent hover:border-black/50 pb-0.5">
              umarfari73@gmail.com
            </a>
            <span className="hidden md:inline text-zinc-300"> </span>
            <a href="tel:+2347035168602" className="hover:text-black transition-colors border-b border-transparent hover:border-black/50 pb-0.5">
              +234 703 516 8602
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

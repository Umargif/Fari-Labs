import { motion } from "motion/react";
import { AlertTriangle, XCircle, SearchX, Smartphone } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations";

const problems = [
  {
    icon: SearchX,
    title: "Invisible on Maps",
    desc: "Customers are searching, but they can't find you."
  },
  {
    icon: AlertTriangle,
    title: "No Booking System",
    desc: "Manual scheduling kills conversion rates."
  },
  {
    icon: Smartphone,
    title: "Poor Mobile UX",
    desc: "50% of traffic leaves if mobile sites are slow."
  },
  {
    icon: XCircle,
    title: "Zero Automation",
    desc: "Wasting hours on repetitive manual tasks."
  }
];

export function Problem() {
  return (
    <section id="problem" className="py-24 px-4 bg-white relative border-t border-zinc-100">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <FadeIn>
          <span className="text-[#c6a66d] font-mono text-sm tracking-widest uppercase mb-4 block">The Reality</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-zinc-900">
            Why Most Local Businesses <span className="text-zinc-500 line-through decoration-[#c6a66d]/50">Struggle</span> Fail Online
          </h2>
          <p className="text-zinc-600 text-lg">
            The digital landscape is crowded. Without a system, you're just noise.
          </p>
        </FadeIn>
      </div>

      <StaggerContainer className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {problems.map((item, i) => (
          <StaggerItem key={i}>
            <div className="p-6 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-[#c6a66d]/30 transition-colors group h-full">
              <div className="w-12 h-12 rounded-full bg-[#c6a66d]/10 flex items-center justify-center mb-4 group-hover:bg-[#c6a66d]/20 transition-colors">
                <item.icon className="w-6 h-6 text-[#c6a66d]" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-2">{item.title}</h3>
              <p className="text-zinc-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <FadeIn delay={0.6} className="text-center mt-16 mb-24">
        <p className="text-2xl md:text-3xl font-display font-medium text-zinc-900">
          That’s where <span className="text-black border-b-2 border-[#c6a66d]">Fari Labs</span> comes in.
        </p>
      </FadeIn>

      {/* Strategic Partner Comparison */}
      <div className="max-w-5xl mx-auto px-4">
        <FadeIn delay={0.8}>
          <div className="relative rounded-3xl overflow-hidden border border-[#c6a66d]/30 bg-zinc-900 shadow-2xl shadow-black/20">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c6a66d] to-transparent opacity-50" />
            
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Header Side */}
              <div className="p-10 md:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10 bg-black/20">
                <h3 className="text-[#c6a66d] font-mono text-sm tracking-widest uppercase mb-4 font-bold">What you get with</h3>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                  A Strategic <br /> Partner
                </h2>
                <div className="w-16 h-1 bg-[#c6a66d] rounded-full mb-8" />
                
                <div className="flex flex-col gap-4">
                  <a 
                    href="https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-[#c6a66d] transition-colors font-mono text-sm uppercase tracking-widest group w-fit"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </a>
                  
                  <a 
                    href="mailto:umarfari73@gmail.com?subject=Website%20Inquiry%20-%20Fari%20Labs"
                    className="inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors font-mono text-xs uppercase tracking-widest w-fit border-b border-transparent hover:border-white pb-1"
                  >
                    Email Us
                  </a>
                </div>
              </div>

              {/* List Side */}
              <div className="p-10 md:p-16 bg-black/40">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-[#c6a66d] flex items-center justify-center shadow-lg shadow-[#c6a66d]/20">
                    <span className="font-bold text-black text-xl">FL</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white">Fari Labs</h4>
                </div>
                
                <ul className="space-y-6">
                  {[
                    "Focused on business growth, not just design",
                    "Content built to convert",
                    "Clear Strategy",
                    "KPIs that matter",
                    "End to end execution",
                    "Ongoing support, data and smart optimization"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 group">
                      <div className="mt-1 w-5 h-5 rounded-full border border-[#c6a66d]/50 flex items-center justify-center group-hover:bg-[#c6a66d] group-hover:border-[#c6a66d] transition-all duration-300">
                        <div className="w-2 h-2 bg-[#c6a66d] rounded-full group-hover:bg-black transition-colors" />
                      </div>
                      <span className="text-zinc-300 group-hover:text-white transition-colors text-lg font-light">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

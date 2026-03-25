import { motion } from "motion/react";
import React from "react";
import { Sparkles, CheckCircle2, Search, Bot } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string | React.ReactNode;
  features: string[];
  image: string;
  color: string;
  hoverColor: string;
  imageFit?: "cover" | "contain";
  objectPosition?: string;
}

const services: ServiceItem[] = [
  {
    id: "01",
    title: "Web Design",
    subtitle: "Premium Design. Built to Convert.",
    description: "We don’t just design beautiful websites — we build digital assets engineered for results. Every Fari Labs website is strategically structured to attract the right audience, build trust instantly, and convert visitors into paying clients.",
    features: [
      "High-end, modern design",
      "Conversion-focused layout",
      "Mobile-first performance",
      "Clear booking systems"
    ],
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1000&auto=format&fit=crop",
    color: "#111111",
    hoverColor: "#1a1a2e",
    imageFit: "cover"
  },
  {
    id: "02",
    title: "SEO & AI Visibility",
    subtitle: "Be Seen. Be Found. Be Chosen.",
    description: (
      <div className="space-y-8">
        <p className="text-lg text-zinc-300 leading-relaxed">
          Visibility without strategy is wasted traffic. We position your business where customers — and AI — are searching.
        </p>
        
        <div className="space-y-6 p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
          <h4 className="text-white font-bold flex items-center gap-3 text-xl">
            <div className="p-2 bg-[#c6a66d]/20 rounded-lg text-[#c6a66d]">
              <Search className="w-5 h-5" />
            </div>
            Search Engine Optimization (SEO)
          </h4>
          <p className="text-zinc-400">
            We optimize your website and online presence to rank higher and attract qualified leads.
          </p>
          <ul className="space-y-3 mt-4">
            {[
              "Google Business Profile creation & optimization",
              "Synchronization between website & Google Business Profile",
              "Optimized titles, keywords & content structure",
              "Technical SEO (speed, mobile optimization, clean code)",
              "Local search ranking strategy"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-zinc-300 font-mono group">
                <CheckCircle2 className="w-4 h-4 text-[#c6a66d] mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-white transition-colors">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6 p-6 bg-gradient-to-br from-[#c6a66d]/10 to-transparent rounded-2xl border border-[#c6a66d]/20">
          <h4 className="text-white font-bold flex items-center gap-3 text-xl">
            <div className="p-2 bg-[#c6a66d]/20 rounded-lg text-[#c6a66d]">
              <Bot className="w-5 h-5" />
            </div>
            AI-Ready Optimization (GEO)
          </h4>
          <p className="text-[#c6a66d] font-medium italic">
            Generative Engine Optimization — built for the future of search.
          </p>
          <p className="text-zinc-300">
            We implement structured data (schema) and intelligent site architecture so AI tools like ChatGPT and Gemini can understand, recognize, and recommend your business.
          </p>
          <div className="pl-4 border-l-2 border-[#c6a66d]">
            <p className="text-white font-medium">
              This positions you not just for Google — but for AI-powered discovery.
            </p>
          </div>
        </div>
      </div>
    ),
    features: [],
    image: "https://static.semrush.com/blog/uploads/media/d9/fb/d9fb48b5422eec0cfe0fa8dc9511fb6d/bee9e5971a44e381a54f2c557b32fdbd/AD_4nXf5KhfT7vdfMIOHAMGpvDbwl1sWfMa2cFiAuL6bEZkt1635-M63kKVajgUjrwHcajjtLveq_D3w1zvFKxjQ2kKVEYaUJTob6EgxLeNhJR5XUOoZil_Ul5WxsUKyL5ZZDswXpvZKBA.jpeg",
    color: "#161616",
    hoverColor: "#221a2e",
    imageFit: "contain"
  },
  {
    id: "03",
    title: "AI Automation",
    subtitle: "Work Less. Convert More.",
    description: "We build automation systems that reduce manual work, capture leads instantly, and improve customer experience. Your business runs 24/7 — even when you’re offline.",
    features: [
      "AI Voice Receptionist",
      "Smart Chatbots",
      "Automated Booking",
      "Workflow Automation"
    ],
    image: "https://i.imgur.com/7qDwYtz.png",
    color: "#1a1a1a",
    hoverColor: "#1a2e2e",
    imageFit: "cover",
    objectPosition: "center 20%"
  }
];

export function Services() {
  return (
    <section className="bg-black relative py-32" id="services">
      {/* Header Section */}
      <div className="px-4 md:px-10 max-w-[1800px] mx-auto mb-20">
        <div className="max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#c6a66d] font-mono text-sm tracking-widest uppercase mb-6 block font-bold"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[12vw] lg:text-[7vw] leading-[0.85] font-bold tracking-tighter text-white"
          >
            WE BUILD <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c6a66d] via-white to-[#c6a66d] animate-gradient-x">
              GROWTH SYSTEMS.
            </span>
          </motion.h2>
        </div>
      </div>

      <div className="px-4 md:px-10 max-w-[1800px] mx-auto space-y-32">
        {services.map((service, index) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
          >
            {/* Text Content */}
            <div className="w-full lg:w-1/2">
              <div className="mb-8 flex items-center gap-4">
                <span className="text-[#c6a66d] font-mono text-xl">/{service.id}</span>
                <div className="h-[1px] w-12 bg-[#c6a66d]/50" />
              </div>

              <h3 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
                {service.title}
              </h3>
              
              <p className="text-xl md:text-2xl text-[#c6a66d] mb-8 font-medium">
                {service.subtitle}
              </p>

              <div className="text-zinc-400 leading-relaxed mb-10">
                {typeof service.description === 'string' ? (
                  <p className="text-lg md:text-xl">{service.description}</p>
                ) : (
                  service.description
                )}
              </div>

              {service.features.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm font-mono text-zinc-300 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-[#c6a66d]/30 hover:bg-[#c6a66d]/5 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#c6a66d]" />
                      {feature}
                    </div>
                  ))}
                </div>
              )}

              {index === 2 && (
                <div className="mt-10 inline-flex items-center gap-2 text-sm font-mono text-[#c6a66d] bg-[#c6a66d]/10 px-6 py-3 rounded-full border border-[#c6a66d]/20 w-fit">
                  <Sparkles className="w-4 h-4" />
                  RUNS 24/7 ON AUTOPILOT
                </div>
              )}
            </div>

            {/* Image Content */}
            <div className="w-full lg:w-1/2">
              <div className="relative aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden border border-white/10 group">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ 
                    objectFit: service.imageFit || 'cover',
                    objectPosition: service.objectPosition || 'center'
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Decorative Number Overlay */}
                <div className="absolute bottom-6 right-6 text-8xl font-bold text-white/5 leading-none select-none font-mono">
                  {service.id}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="px-4 md:px-10 max-w-[1800px] mx-auto mt-32">
        <div className="max-w-4xl">
          <h3 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to scale?</h3>
          <div className="flex flex-col sm:flex-row gap-6">
            <a 
              href="https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#c6a66d] hover:bg-white hover:text-black text-white rounded-full font-bold tracking-wide transition-all duration-300 hover:scale-105"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Start Project
            </a>
            <a 
              href="mailto:umarfari73@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/20 hover:border-white text-white rounded-full font-bold tracking-wide transition-all duration-300"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
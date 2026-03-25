import { motion } from "motion/react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

export function Contact() {
  return (
    <section className="relative py-32 px-4 bg-white overflow-hidden" id="contact">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#c6a66d]/5 via-transparent to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-end">
          
          {/* Left Column: Headline */}
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-7xl md:text-9xl font-display font-bold tracking-tighter leading-[0.9] mb-8 text-black"
            >
              LET'S<br />
              <span className="text-[#c6a66d]">BUILD</span><br />
              FUTURE.
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-xl text-zinc-600 max-w-md font-light"
            >
              Ready to disrupt your industry? We partner with visionaries to create digital experiences that define categories.
            </motion.p>
          </div>

          {/* Right Column: Actions */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <a 
                href="mailto:umarfari73@gmail.com"
                className="group block w-full bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 p-8 rounded-2xl transition-all duration-500 hover:border-[#c6a66d]/50"
              >
                <div className="flex justify-between items-start mb-4">
                  <Mail className="w-8 h-8 text-[#c6a66d]" />
                  <ArrowUpRight className="w-6 h-6 text-zinc-400 group-hover:text-black group-hover:rotate-45 transition-all duration-500" />
                </div>
                <h3 className="text-2xl font-display mb-2 text-black">Email Us</h3>
                <p className="text-zinc-500 group-hover:text-black transition-colors">umarfari73@gmail.com</p>
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <a 
                href="https://wa.me/2347035168602"
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-full bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 p-8 rounded-2xl transition-all duration-500 hover:border-[#c6a66d]/50"
              >
                <div className="flex justify-between items-start mb-4">
                  <MessageCircle className="w-8 h-8 text-[#c6a66d]" />
                  <ArrowUpRight className="w-6 h-6 text-zinc-400 group-hover:text-black group-hover:rotate-45 transition-all duration-500" />
                </div>
                <h3 className="text-2xl font-display mb-2 text-black">WhatsApp</h3>
                <p className="text-zinc-500 group-hover:text-black transition-colors">+234 703 516 8602</p>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

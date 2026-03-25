import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Mail, X, MessageSquare } from "lucide-react";

export function ContactWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  const whatsappLink = "https://wa.me/2347035168602?text=Hello%20Fari%20Labs,%20I%20want%20to%20build%20a%20website";
  const emailLink = "mailto:umarfari73@gmail.com?subject=Website%20Inquiry%20-%20Fari%20Labs";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <div className="flex flex-col gap-3 items-end mb-2">
            {/* Email Option */}
            <motion.a
              href={emailLink}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-3 bg-white text-black px-5 py-3 rounded-full shadow-xl hover:bg-zinc-100 transition-colors group border border-zinc-200"
            >
              <span className="font-medium text-sm whitespace-nowrap">Send an Email</span>
              <div className="w-8 h-8 bg-zinc-100 rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
                <Mail className="w-4 h-4" />
              </div>
            </motion.a>

            {/* WhatsApp Option */}
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              className="flex items-center gap-3 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-xl hover:bg-[#20bd5a] transition-colors group"
            >
              <span className="font-medium text-sm whitespace-nowrap">Chat on WhatsApp</span>
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <MessageCircle className="w-4 h-4" />
              </div>
            </motion.a>
          </div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button */}
      <motion.button
        onClick={toggleOpen}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-colors duration-300 relative overflow-hidden ${
          isOpen ? "bg-zinc-900 text-white" : "bg-[#c6a66d] text-black"
        }`}
      >
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X className="w-7 h-7" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
              >
                <MessageSquare className="w-7 h-7" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        {/* Pulse Effect when closed */}
        {!isOpen && (
          <>
            <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-20 duration-1000" />
            <span className="absolute inset-0 rounded-full border border-white/40 animate-pulse" />
          </>
        )}
      </motion.button>
    </div>
  );
}

import { motion } from "motion/react";

export function Navbar() {
  const links = [
    { name: "Philosophy", href: "#philosophy" },
    { name: "Services", href: "#services" },
    { name: "Process", href: "#process" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-black/50 backdrop-blur-md border border-white/10 rounded-full"
    >
      <ul className="flex items-center gap-6">
        {links.map((link) => (
          <li key={link.name}>
            <a href={link.href} className="text-xs font-mono text-white hover:text-[#c6a66d] transition-colors uppercase tracking-widest">
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}

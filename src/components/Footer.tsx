import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 px-4 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-display font-bold mb-6 text-black">FARI LABS<span className="text-[#c6a66d]">.</span></h2>
            <p className="text-zinc-600 max-w-sm">
              Crafting digital excellence for the boldest brands. We merge strategy, design, and technology to build the future.
            </p>
          </div>
          
          <div>
            <h3 className="font-mono text-sm text-[#c6a66d] uppercase tracking-widest mb-6">Sitemap</h3>
            <ul className="space-y-4 text-zinc-600">
              <li><a href="#" className="hover:text-black transition-colors">Work</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-black transition-colors">About</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-sm text-[#c6a66d] uppercase tracking-widest mb-6">Socials</h3>
            <ul className="space-y-4 text-zinc-600">
              <li><a href="https://x.com/UHF2424" className="hover:text-black transition-colors">Twitter / X</a></li>
              <li><a href="#" className="hover:text-black transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-200 text-xs font-mono text-zinc-500">
          <p>© {new Date().getFullYear()} FARI LABS. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-black transition-colors">TERMS OF SERVICE</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

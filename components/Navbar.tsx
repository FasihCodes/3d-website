"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-5 sm:px-8 md:px-12 bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.04]"
      >
        <div className="flex items-center">
          <div className="flex items-center gap-2">
            {/* MSI Dragon mark — simple SVG */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-msi-red">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" 
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-white font-semibold tracking-[0.15em] text-xs uppercase">
              MSI <span className="text-white/40 font-light">Vector 16</span>
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Overview", "Performance", "AI Engine", "Cooling", "Specs"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-white/50 hover:text-white/90 transition-all duration-300 text-[11px] font-medium tracking-[0.12em] uppercase relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-msi-red after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link href="#buy" className="relative group px-5 py-2 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-msi-red to-msi-cyan transition-opacity duration-300 opacity-90 group-hover:opacity-100" />
            <span className="relative text-white font-semibold text-[11px] tracking-[0.1em] uppercase">
              Buy Now
            </span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-white/70 hover:text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-5 h-[1.5px] bg-current mb-1.5 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <div className={`w-5 h-[1.5px] bg-current mb-1.5 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-[1.5px] bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-14 bg-[#050505]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {["Overview", "Performance", "AI Engine", "Cooling", "Specs"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                onClick={() => setMobileOpen(false)}
                className="text-white/70 hover:text-white text-2xl font-light tracking-[0.2em] uppercase transition-colors"
              >
                {item}
              </Link>
            ))}
            <Link
              href="#buy"
              onClick={() => setMobileOpen(false)}
              className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-msi-red to-msi-cyan text-white font-semibold tracking-wider text-sm uppercase"
            >
              Buy Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

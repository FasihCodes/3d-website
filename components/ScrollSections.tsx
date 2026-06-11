"use client";

import { motion } from "framer-motion";

export default function ScrollSections() {
  return (
    <div className="relative w-full pointer-events-none select-none">
      
      {/* 1. HERO / INTRO: 0 - 15% */}
      <section className="h-[150vh] flex items-center justify-center pt-20 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          viewport={{ amount: 0.3, margin: "-10% 0px -40% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center px-4"
        >
          <h1 className="font-display text-[clamp(3rem,10vw,8rem)] leading-none text-balance tracking-[0.04em] mb-4">
            <span className="text-white">MSI Vector</span>
            <br />
            <span className="text-gradient-brand">16 HX AI</span>
          </h1>
          <p className="text-sm sm:text-base font-light text-balance tracking-[0.25em] uppercase text-white/40 mb-8">
            Power, engineered for what&apos;s next
          </p>
          <p className="max-w-xl mx-auto text-white/50 text-base sm:text-lg leading-[1.85] font-light text-balance">
            Intel Core Ultra 9 · RTX 5080 · 64GB · 2TB — crafted for creators,
            gamers, engineers, and AI workloads.
          </p>
          
          <div className="mt-16 flex flex-col items-center gap-2 scroll-bounce">
            <span className="text-white/25 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white/25">
              <path d="M8 3v10M3 8l5 5 5-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          </div>
        </motion.div>
      </section>

      {/* 2. ENGINEERING REVEAL: 15 - 40% */}
      <section className="h-[200vh] flex flex-col justify-center relative px-6 sm:px-12 md:px-24">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.4, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-md pointer-events-auto"
        >
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-none text-balance tracking-[0.03em] mb-6 text-white">
            Desktop-class ambition.<br/>
            <span className="text-white/40">Mobile form.</span>
          </h2>
          <p className="font-light leading-[1.85] text-white/50 text-base sm:text-lg mb-6">
            Vector 16 HX AI is engineered around extreme performance density—bringing flagship compute, advanced graphics, and high-speed memory into a refined 16-inch platform.
          </p>
          <p className="font-light leading-[1.85] text-white/50 text-base sm:text-lg mb-8">
            Every layer is designed for sustained speed: processor, GPU, memory, storage, cooling, and chassis working as one connected system.
          </p>
          
          <div className="space-y-4 mt-8">
            <div className="h-[1px] bg-gradient-to-r from-msi-red/50 to-transparent mb-6" />
            {[
              { label: 'Intel Core Ultra 9 275HX', color: 'text-msi-red' },
              { label: 'RTX 5080 Laptop GPU — 16GB VRAM', color: 'text-msi-red' },
              { label: '64GB High-Performance Memory', color: 'text-msi-cyan' },
              { label: '2TB NVMe SSD Storage', color: 'text-msi-cyan' },
            ].map((spec) => (
              <div key={spec.label} className="flex items-center gap-3 group">
                <span className={`text-xs ${spec.color} font-mono`}>▸</span>
                <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-white/70 group-hover:text-white/90 transition-colors">
                  {spec.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. AI & PROCESSING POWER: 40 - 60% */}
      <section className="h-[200vh] flex flex-col justify-center items-end relative px-6 sm:px-12 md:px-24">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.4, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-md text-right pointer-events-auto"
        >
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-none text-balance tracking-[0.03em] mb-8 text-white">
            AI-ready performance<br/>
            <span className="text-gradient-brand">at full scale.</span>
          </h2>
          <div className="space-y-6 font-light leading-[1.85] text-white/50 text-base sm:text-lg">
            <p>Intel Core Ultra 9 275HX delivers elite-class processing for demanding workflows.</p>
            <p>Built for multitasking, rendering, simulation, development, and next-generation AI applications.</p>
            <p>64GB RAM keeps complex projects fluid, responsive, and ready for serious workloads.</p>
          </div>
        </motion.div>
      </section>

      {/* 4. GPU & VISUAL PERFORMANCE: 60 - 75% */}
      <section className="h-[150vh] flex flex-col justify-center relative px-6 sm:px-12 md:px-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.5, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-md pointer-events-auto"
        >
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-none text-balance tracking-[0.03em] mb-6">
            <span className="text-gradient-brand">RTX power,</span><br/>
            <span className="text-white">unleashed.</span>
          </h2>
          <p className="font-light leading-[1.85] text-white/50 text-base sm:text-lg mb-6">
            NVIDIA GeForce RTX 5080 Laptop GPU with 16GB graphics memory drives next-generation gaming, real-time ray tracing, 3D rendering, AI acceleration, and creator-grade workloads.
          </p>
          <p className="font-light leading-[1.85] text-white/50 text-base sm:text-lg mb-8">
            From cinematic worlds to complex creative pipelines, Vector 16 HX AI is built to move faster, render sharper, and respond instantly.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
            {[
              { label: 'VRAM', value: '16GB GDDR7', accent: 'border-msi-red/20 hover:border-msi-red/40' },
              { label: 'Architecture', value: 'Blackwell AI', accent: 'border-msi-cyan/20 hover:border-msi-cyan/40' },
              { label: 'Ray Tracing', value: '4th Gen RT Cores', accent: 'border-white/10 hover:border-white/20' },
              { label: 'AI Tensor', value: '5th Gen NPU', accent: 'border-white/10 hover:border-white/20' },
            ].map((stat) => (
              <div key={stat.label} className={`border ${stat.accent} bg-white/[0.03] backdrop-blur-sm p-4 rounded-xl transition-all duration-300 pointer-events-auto`}>
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/30 mb-1 font-light">{stat.label}</p>
                <p className="text-sm font-semibold text-white/90">{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. COOLING & SUSTAINED PERFORMANCE: 75 - 88% */}
      <section className="h-[150vh] flex flex-col justify-center items-end relative px-6 sm:px-12 md:px-24">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.4, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-md text-right pointer-events-auto"
        >
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-none text-balance tracking-[0.03em] mb-6 text-white">
            Thermals that<br/>
            <span className="text-white/40">keep pace.</span>
          </h2>
          <p className="font-light leading-[1.85] text-white/50 text-base sm:text-lg mb-6">
            Performance is only as powerful as the system behind it. Vector 16 HX AI is designed to move heat efficiently, helping the CPU and GPU sustain speed under pressure.
          </p>
          <p className="font-light leading-[1.85] text-white/50 text-base sm:text-lg mb-8">
            Precision airflow, reinforced cooling paths, and intelligent power balancing work together to keep demanding sessions smooth.
          </p>
          
          <ul className="space-y-3 text-right mt-8">
            {[
              'Tri-fan Cooler Boost 5 Architecture',
              'Sustained performance under full load',
              'Precision airflow across CPU & GPU zones',
            ].map((item) => (
              <li key={item} className="flex items-center justify-end gap-3">
                <span className="text-[11px] tracking-[0.15em] uppercase text-white/60 font-light">{item}</span>
                <span className="text-msi-cyan text-xs font-mono">◂</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* 6. STORAGE & MEMORY: 88 - 95% */}
      <section className="h-[100vh] flex flex-col justify-center items-center relative px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ amount: 0.5, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl pointer-events-auto"
        >
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-none text-balance tracking-[0.03em] mb-6 text-white">
            Speed across<br/>
            <span className="text-gradient-brand">every layer.</span>
          </h2>
          <p className="font-light leading-[1.85] text-white/50 text-base sm:text-lg mb-6">
            64GB RAM gives demanding applications the space to breathe. A 2TB SSD keeps games, tools, creative projects, models, and datasets ready in an instant.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {[
              { label: '64GB DDR5 RAM', bg: 'bg-msi-cyan/5 border-msi-cyan/20 text-msi-cyan' },
              { label: '2TB NVMe SSD', bg: 'bg-msi-red/5 border-msi-red/20 text-msi-red' },
              { label: 'Instant Load Times', bg: 'bg-white/[0.03] border-white/10 text-white/60' },
              { label: 'Zero Bottleneck', bg: 'bg-white/[0.03] border-white/10 text-white/60' },
            ].map((badge) => (
              <span key={badge.label} className={`px-5 py-2.5 border ${badge.bg} rounded-full text-[10px] tracking-[0.2em] uppercase font-medium`}>
                {badge.label}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 7. CTA (Final section) */}
      <section className="h-[120vh] flex flex-col justify-center items-center relative text-center px-6">
        
        {/* Ambient glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 rounded-full bg-msi-red/5 blur-[100px]" />
          <div className="w-96 h-96 rounded-full bg-msi-cyan/5 blur-[100px] -ml-32" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-4xl pointer-events-auto"
        >
          {/* Eyebrow */}
          <p className="text-[10px] tracking-[0.4em] uppercase text-msi-red/80 font-medium mb-6">
            MSI Vector 16 HX AI
          </p>

          {/* Main headline */}
          <h2 className="font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.95] text-balance tracking-[0.03em] text-white mb-8">
            Create faster.<br/>
            Play harder.<br/>
            <span className="text-gradient-brand">Compute smarter.</span>
          </h2>

          {/* Spec summary line */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {['Core Ultra 9', 'RTX 5080', '64GB RAM', '2TB SSD'].map((spec, i) => (
              <span key={spec} className="flex items-center gap-3">
                <span className="text-[11px] tracking-[0.15em] uppercase text-white/40 font-light">{spec}</span>
                {i < 3 && <span className="text-white/15">·</span>}
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group relative px-10 py-4 rounded-full overflow-hidden w-full sm:w-auto transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]">
              <div className="absolute inset-0 bg-gradient-to-r from-msi-red to-msi-cyan" />
              <div className="absolute inset-0 bg-gradient-to-r from-msi-red to-msi-cyan opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
              <span className="relative text-white font-semibold text-sm tracking-[0.12em] uppercase">
                Experience Vector 16
              </span>
            </button>
            
            <button className="group flex items-center gap-2 text-white/40 hover:text-white/80 transition-colors duration-300 text-sm tracking-wider">
              <span className="font-light">Full specifications</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Bottom fine print */}
          <p className="mt-10 text-white/20 text-[10px] tracking-[0.25em] uppercase font-light">
            Engineered for AI workloads · Elite gaming · Creative production
          </p>

          {/* Closing accent line */}
          <div className="mt-12 mx-auto w-24 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </motion.div>
      </section>

    </div>
  );
}

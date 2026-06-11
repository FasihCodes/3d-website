'use client';

import Navbar from "@/components/Navbar";
import CanvasSequence from "@/components/CanvasSequence";
import ScrollSections from "@/components/ScrollSections";
import { useScroll, useSpring, motion } from 'framer-motion';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <main className="relative min-h-screen bg-[#050505] selection:bg-msi-red/30 selection:text-white">
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-msi-red to-msi-cyan z-[100] origin-left"
        style={{ scaleX }}
      />
      <Navbar />
      
      {/* 
        This wrapper has no explicit height. 
        The ScrollSections component dictates the total scrolling height, 
        while CanvasSequence is sticky and stays visible underneath.
      */}
      <div className="relative w-full">
        <div className="sticky top-0 h-screen z-0">
          <CanvasSequence />
        </div>
        
        {/* We pull this up by 100vh so it overlaps the sticky canvas immediately */}
        <div className="relative z-10 -mt-[100vh]">
          <ScrollSections />
        </div>
      </div>
    </main>
  );
}

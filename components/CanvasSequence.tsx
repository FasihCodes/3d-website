"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, useSpring, motion } from "framer-motion";

const FRAME_COUNT = 240;

export default function CanvasSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const totalFrames = FRAME_COUNT;
  
  const { scrollYProgress } = useScroll();
  
  // Apply a spring to smooth out the discrete scroll wheel events
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map the smoothed scroll progress (0-1) to frame index (1-240)
  const frameIndex = useTransform(smoothProgress, [0, 1], [1, FRAME_COUNT]);

  useEffect(() => {
    // Preload images
    const loadedImages: HTMLImageElement[] = [];
    let count = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // Pad number with leading zeros: 001, 002...
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
      
      img.onload = () => {
        count++;
        setLoadedCount(count);
      };
      
      loadedImages.push(img);
    }
    
    setImages(loadedImages);
  }, []);

  const drawImageContain = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvas: HTMLCanvasElement) => {
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.min(hRatio, vRatio);
    const centerX = (canvas.width - img.width * ratio) / 2;
    const centerY = (canvas.height - img.height * ratio) / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw background color to blend perfectly
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, img.width, img.height, centerX, centerY, img.width * ratio, img.height * ratio);
  };

  const drawFrame = (index: number) => {
    if (!canvasRef.current || images.length === 0) return;
    
    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;
    
    // Arrays are 0-indexed, so index 1 is at index 0
    const img = images[Math.round(index) - 1];
    if (!img) return;
    
    const canvas = canvasRef.current;
    
    drawImageContain(ctx, img, canvas);
  };

  useEffect(() => {
    if (loadedCount === totalFrames && images.length > 0 && canvasRef.current) {
      // Draw first frame initially
      drawFrame(1);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadedCount, images, totalFrames]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (loadedCount === totalFrames) {
      drawFrame(latest);
    }
  });

  useEffect(() => {
    const resizeCanvas = () => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-draw current frame after resize
      drawFrame(frameIndex.get());
    };
    
    resizeCanvas(); // Initial size setup
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadedCount, frameIndex]);

  return (
    <div className="sticky top-0 h-screen w-full bg-[#050505] overflow-hidden">
      {loadedCount < totalFrames && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050505]">
          <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
            <motion.div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-msi-red to-msi-cyan"
              style={{ width: `${(loadedCount / totalFrames) * 100}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <p className="mt-4 text-white/30 text-[10px] tracking-[0.3em] uppercase font-light">
            Loading {Math.round((loadedCount / totalFrames) * 100)}%
          </p>
        </div>
      )}
      
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {/* Bottom vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />
        {/* Side vignettes */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050505]/40 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050505]/40 to-transparent" />
      </div>

      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        style={{ opacity: loadedCount === totalFrames ? 1 : 0, transition: "opacity 1s ease" }}
      />
    </div>
  );
}

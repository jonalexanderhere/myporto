"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLDivElement>(null);
  const topTextRef = useRef<HTMLDivElement>(null);
  const bottomTextRef = useRef<HTMLDivElement>(null);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (isComplete) return;
    
    // Lock scrolling
    document.body.style.overflow = "hidden";

    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setIsComplete(true);
        document.body.style.overflow = "";
      }
    });

    // Rapid counter and content fades
    tl.fromTo([topTextRef.current, bottomTextRef.current],
      { opacity: 0, y: 10 },
      { opacity: 0.5, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.1 }
    )
    .fromTo(percentRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
      "-=0.4"
    )
    .to(obj, {
      val: 100,
      duration: 1.8,
      ease: "power3.inOut",
      onUpdate: () => {
        if (percentRef.current) {
          percentRef.current.textContent = String(Math.floor(obj.val)).padStart(3, '0');
        }
      }
    })
    .to([topTextRef.current, bottomTextRef.current, percentRef.current], {
      opacity: 0,
      y: -20,
      duration: 0.5,
      ease: "power3.in"
    })
    .to(containerRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)", // curtain wipe up
      duration: 1.2,
      ease: "expo.inOut"
    }, "-=0.2");

    return () => {
      document.body.style.overflow = "";
    };
  }, [isComplete]);

  if (isComplete) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[10000] bg-primary text-background flex flex-col justify-between p-8 md:p-16 select-none pointer-events-none"
      style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
    >
      {/* Top Metadata */}
      <div 
        ref={topTextRef} 
        className="w-full flex justify-between text-[10px] font-mono tracking-widest uppercase opacity-0"
      >
        <span>INITIATING CORE ASSETS...</span>
        <span>[ 2026 ]</span>
      </div>

      {/* Massive Typographic Percentage Counter */}
      <div className="flex flex-col items-center justify-center my-auto">
        <div className="relative leading-none flex items-baseline">
          <span 
            ref={percentRef} 
            className="text-[20vw] font-black tracking-tighter text-background opacity-0"
          >
            000
          </span>
          <span className="text-accent text-[5vw] font-mono font-bold tracking-tight">%</span>
        </div>
      </div>

      {/* Bottom Metadata */}
      <div 
        ref={bottomTextRef} 
        className="w-full flex flex-col md:flex-row justify-between items-start md:items-end text-[10px] font-mono tracking-widest uppercase gap-2 opacity-0"
      >
        <span>GHIFARI AZHAR // SEC RESEARCH</span>
        <span>STATUS: ACTIVE &amp; SECURE</span>
      </div>
    </div>
  );
}

"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const navItems = [
  { name: "About", href: "#about", number: "01" },
  { name: "Records", href: "#achievements", number: "02" },
  { name: "Selected Works", href: "#projects", number: "03" },
  { name: "Contact", href: "#contact", number: "04" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  
  const pillRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  // Prevent hydration mismatch for theme toggle
  useEffect(() => {
    setMounted(true);
  }, []);

  useGSAP(() => {
    // Initial Pill Reveal
    gsap.fromTo(pillRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", delay: 1.5 } // delay after preloader
    );
  }, { scope: pillRef });

  useGSAP(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      gsap.to(overlayRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1,
        ease: "expo.inOut"
      });
      gsap.fromTo(
        gsap.utils.toArray('.menu-link'),
        { y: 100, opacity: 0, rotate: 5 },
        { y: 0, opacity: 1, rotate: 0, duration: 1, stagger: 0.1, ease: "power4.out", delay: 0.4 }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(overlayRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 0.8,
        ease: "expo.inOut"
      });
    }
  }, [isOpen]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      {/* Super Premium Floating Pill */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100]">
        <div 
          ref={pillRef}
          className="bg-primary text-background px-6 py-3 rounded-full flex items-center gap-6 md:gap-12 shadow-2xl backdrop-blur-md border border-background/20 opacity-0 transform -translate-y-full"
        >
          <Link href="#" className="hover:text-accent transition-colors flex items-center justify-center" onClick={() => setIsOpen(false)} aria-label="Home">
            <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-background">
              {/* Abstract G & A Geometry */}
              <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
              <path d="M50 10 L50 50 L90 70" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
              <path d="M50 50 L10 70" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
              <circle cx="50" cy="50" r="8" fill="currentColor" />
            </svg>
          </Link>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full border border-background/30 flex items-center justify-center hover:bg-background hover:text-primary transition-colors"
              aria-label="Toggle Theme"
            >
              {mounted && theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors group"
            >
              <span className="hidden md:inline">{isOpen ? 'Close' : 'Menu'}</span>
              <div className="w-8 h-8 rounded-full border border-background/30 flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-colors">
                {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Overlay Menu */}
      <div 
        ref={overlayRef}
        suppressHydrationWarning
        className="fixed inset-0 z-[90] bg-background flex flex-col justify-center items-center px-6"
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
      >
        <div className="w-full max-w-[1400px] flex flex-col md:flex-row justify-between items-start md:items-end h-full py-32">
          
          <div ref={linksRef} className="flex flex-col gap-4 md:gap-8">
            {navItems.map((item) => (
              <div key={item.name} className="overflow-hidden menu-link">
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-baseline gap-4 md:gap-8 group"
                >
                  <span className="text-sm md:text-xl font-bold uppercase tracking-widest text-text-secondary group-hover:text-accent transition-colors">
                    {item.number}
                  </span>
                  <span className="text-5xl sm:text-7xl md:text-[8vw] font-black uppercase tracking-tighter text-primary group-hover:text-accent transition-colors leading-[0.85]">
                    {item.name}
                  </span>
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-16 md:mt-0 flex flex-col gap-8 text-xs md:text-sm font-bold uppercase tracking-widest text-primary text-left md:text-right">
             <div className="menu-link opacity-0">
               <p className="text-text-secondary mb-2">Socials</p>
               <div className="flex flex-col gap-1">
                 <a href="https://www.linkedin.com/in/ghifari-azhar/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
                 <a href="https://github.com/jonalexanderhere" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
                 <a href="https://www.instagram.com/jonobaek" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Instagram</a>
               </div>
             </div>
             <div className="menu-link opacity-0">
               <p className="text-text-secondary mb-2">Inquiries</p>
               <a href="mailto:fahriazhar148@gmail.com" className="hover:text-accent transition-colors">fahriazhar148@gmail.com</a>
             </div>
          </div>

        </div>
      </div>
    </>
  );
}

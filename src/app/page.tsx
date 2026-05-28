"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Navbar } from "@/components/Navbar";
import { ArrowUpRight, Mail } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    // Parallax hero
    gsap.to(".hero-image-inner", {
      yPercent: 15,
      ease: "none",
      scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: true },
    });

    // Reveal text animation
    const textLines = gsap.utils.toArray<HTMLElement>('.reveal-text');
    textLines.forEach((line) => {
      gsap.fromTo(line,
        { 
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
          y: 40
        },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          y: 0,
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: line, start: "top 90%" },
        }
      );
    });

    // Reveal images animation
    const revealImages = gsap.utils.toArray<HTMLElement>('.reveal-image');
    revealImages.forEach((img) => {
      gsap.fromTo(img,
        { clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
        {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1.8,
          ease: "power4.inOut",
          scrollTrigger: { trigger: img, start: "top 85%" },
        }
      );
    });

    // Line expansions
    const lines = gsap.utils.toArray<HTMLElement>('.expand-line');
    lines.forEach((line) => {
      gsap.fromTo(line,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.8,
          ease: "expo.out",
          scrollTrigger: { trigger: line, start: "top 90%" },
        }
      );
    });

    // Magnetic button
    const magneticBtn = document.querySelector('.magnetic-btn') as HTMLElement;
    if (magneticBtn) {
      const magneticMove = (e: MouseEvent) => {
        const rect = magneticBtn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(magneticBtn, {
          x: x * 0.4,
          y: y * 0.4,
          duration: 0.8,
          ease: "power3.out"
        });
      };
      const magneticReset = () => {
        gsap.to(magneticBtn, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.3)"
        });
      };
      magneticBtn.addEventListener('mousemove', magneticMove);
      magneticBtn.addEventListener('mouseleave', magneticReset);
    }

    // Dynamic Skew Hover Effect for Competitions & Appreciations list items
    const hoverItems = gsap.utils.toArray<HTMLElement>('.custom-hover-item');
    hoverItems.forEach((item) => {
      const skewTween = gsap.to(item, {
        skewX: -3,
        x: 16,
        paddingLeft: "1.5rem",
        duration: 0.4,
        ease: "power4.out",
        paused: true
      });
      
      item.addEventListener('mouseenter', () => skewTween.play());
      item.addEventListener('mouseleave', () => skewTween.reverse());
    });

    // Sibling Opacity-Fade Effect for list elements (Top agency design pattern)
    const listsToAnimate = ['.comp-list', '.appreciations-list', '.participation-list'];
    listsToAnimate.forEach((selector) => {
      const listContainer = document.querySelector(selector);
      if (listContainer) {
        const items = listContainer.querySelectorAll('.custom-hover-item');
        items.forEach((item) => {
          item.addEventListener('mouseenter', () => {
            items.forEach((sibling) => {
              if (sibling !== item) {
                gsap.to(sibling, { opacity: 0.25, duration: 0.4, ease: "power2.out" });
              }
            });
          });
          item.addEventListener('mouseleave', () => {
            items.forEach((sibling) => {
              gsap.to(sibling, { opacity: 1, duration: 0.4, ease: "power2.out" });
            });
          });
        });
      }
    });

    // 3D Flip Reveal for Appreciations List
    const listItems = gsap.utils.toArray<HTMLElement>('.appreciations-list li');
    gsap.fromTo(listItems, 
      {
        rotationX: -60,
        opacity: 0,
        y: 40,
        transformOrigin: "top center"
      },
      {
        rotationX: 0,
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".appreciations-list",
          start: "top 80%",
        }
      }
    );

    // Horizontal Scroll Pinning for Certifications on Desktop (md and above)
    const certsTrack = document.querySelector('.certs-track') as HTMLElement;
    const certsSection = document.querySelector('.certs-section') as HTMLElement;
    
    if (certsTrack && certsSection) {
      const runHorizontalScroll = () => {
        if (window.innerWidth >= 768) {
          const scrollLength = certsTrack.scrollWidth - window.innerWidth + 200;
          
          gsap.to(certsTrack, {
            x: -scrollLength,
            ease: "none",
            scrollTrigger: {
              trigger: certsSection,
              pin: true,
              scrub: 1.2,
              start: "center center",
              end: () => `+=${scrollLength}`,
              invalidateOnRefresh: true,
            }
          });
        }
      };
      
      runHorizontalScroll();
      window.addEventListener("resize", () => {
        ScrollTrigger.refresh();
      });
    }

  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="flex min-h-screen flex-col items-center bg-background noise-overlay selection:bg-accent selection:text-white">
      <Navbar />

      {/* ═══════════════════ HERO SECTION ═══════════════════ */}
      <section className="hero-section w-full max-w-[1400px] px-6 pt-36 md:pt-48 pb-24 min-h-[90vh] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          
          <div className="lg:col-span-7 flex flex-col z-10 order-2 lg:order-1 pt-8 lg:pt-0">
            <div className="mb-2">
              <h1 className="heading-massive text-primary reveal-text">GHIFARI</h1>
            </div>
            <div className="lg:pl-16 mb-10">
              <h1 className="heading-massive text-primary reveal-text" style={{ animationDelay: "0.1s" }}>AZHAR.</h1>
            </div>
            
            <div className="lg:pl-16 reveal-text" style={{ animationDelay: "0.2s" }}>
              <p className="text-lg md:text-2xl font-medium leading-relaxed tracking-tight text-text-primary uppercase max-w-xl">
                Cybersecurity Researcher. <br />
                Technology Consultant. <br />
                Founder of PhoenixCySec.
              </p>
              
              <div className="mt-12 flex flex-wrap gap-8 text-xs font-bold uppercase tracking-widest">
                <a href="#projects" className="border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors flex items-center gap-2 group">
                  Selected Work <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
                <a href="#contact" className="border-b border-primary pb-1 hover:text-accent hover:border-accent transition-colors flex items-center gap-2 group">
                  Contact <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 order-1 lg:order-2 w-full max-w-md mx-auto lg:max-w-none reveal-image">
            <div className="relative group w-full flex justify-center">
              {/* Ultra-Premium Circular Social Profile Picture Container */}
              <div className="relative aspect-square w-full max-w-[340px] rounded-full p-[3px] bg-gradient-to-tr from-accent via-primary/30 to-accent/20 group-hover:from-accent group-hover:to-accent transition-all duration-700 ease-out shadow-xl">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-surface border border-border">
                  <div className="absolute inset-0 grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700 ease-out">
                    <Image 
                      src="/images/ghifari.jpeg"
                      alt="Ghifari Azhar"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════ ABOUT SECTION ═══════════════════ */}
      <section id="about" className="w-full max-w-[1400px] px-6 py-24 md:py-32">
        <div className="expand-line h-px bg-border w-full mb-12" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-text-secondary">01 / Index</h2>
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mt-4 text-primary">About</h3>
          </div>
          
          <div className="lg:col-span-8 lg:col-start-5">
            <div className="mb-12">
              <p className="text-2xl md:text-4xl lg:text-5xl font-medium leading-[1.3] tracking-tight text-primary reveal-text">
                I am a security researcher and consultant dedicated to uncovering vulnerabilities before they are exploited.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 pt-8 border-t border-border">
              <div className="reveal-text">
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-text-secondary">Background</h4>
                <p className="text-base md:text-lg text-text-primary leading-relaxed font-medium">
                  Perjalanan saya di dunia cybersecurity dimulai sejak kelas 9 SMP dan berkembang menjadi focus jangka panjang pada vulnerability research, responsible disclosure, dan offensive security. Saya membangun komunitas pendidikan IT yang bertujuan menjembatani kesenjangan skill digital.
                </p>
              </div>
              <div className="reveal-text">
                <h4 className="text-xs font-bold uppercase tracking-widest mb-6 text-text-secondary">Focus Areas</h4>
                <ul className="space-y-4 text-base md:text-lg text-text-primary font-medium">
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-accent rounded-full" /> Bug Hunting & Web Security</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-accent rounded-full" /> Threat Intelligence</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-accent rounded-full" /> Red Teaming & OSINT</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-accent rounded-full" /> Community Development</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ HALL OF FAME (MARQUEE) ═══════════════════ */}
      <section className="w-full py-24 border-y border-border bg-primary text-background overflow-hidden relative">
        <div className="absolute top-4 left-6 z-10">
           <h2 className="text-xs font-bold uppercase tracking-widest opacity-50">Global Recognition</h2>
        </div>
        <div className="flex items-center pt-8">
          <div className="animate-marquee">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 md:gap-16 px-4 md:px-8">
                <span className="text-6xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-background">NASA</span>
                <span className="text-accent text-5xl md:text-7xl font-light">/</span>
                <span className="text-6xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-background">BBC</span>
                <span className="text-accent text-5xl md:text-7xl font-light">/</span>
                <span className="text-6xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-background">EUROPA</span>
                <span className="text-accent text-5xl md:text-7xl font-light">/</span>
                <span className="text-6xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-background">NOKIA</span>
                <span className="text-accent text-5xl md:text-7xl font-light">/</span>
                <span className="text-6xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-background">WAGENINGEN</span>
                <span className="text-accent text-5xl md:text-7xl font-light">/</span>
                <span className="text-6xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-background">DHS</span>
                <span className="text-accent text-5xl md:text-7xl font-light">/</span>
                <span className="text-6xl md:text-8xl lg:text-[10rem] font-black uppercase tracking-tighter text-background">UNESCO</span>
                <span className="text-accent text-5xl md:text-7xl font-light">/</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ ACHIEVEMENTS ═══════════════════ */}
      <section id="achievements" className="w-full max-w-[1400px] px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-widest text-text-secondary">02 / Records</h2>
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mt-4 text-primary">Awards<br/>&amp; Edu</h3>
          </div>
          
          <div className="lg:col-span-8 lg:col-start-5">
            
            {/* 1. Competition Achievement (Stark Minimal Editorial List) */}
            <div className="mb-24">
              <div className="expand-line h-px bg-border mb-8" />
              <div className="flex justify-between items-center mb-10 reveal-text">
                <h4 className="text-xs font-mono tracking-widest uppercase text-text-secondary">01 \ COMPETITIONS</h4>
                <span className="text-xs font-mono tracking-widest uppercase text-text-secondary">Selected Records</span>
              </div>
              <ul className="comp-list flex flex-col border-t border-border/80">
                {[
                  { title: "Juara 3 LKS Provinsi Lampung — Bidang Cyber Security", category: "Cyber Security" },
                  { title: "Juara 5 Lampung CTF Vol.2", category: "Capture The Flag" },
                  { title: "Participant Wreck IT 6.0", category: "Security Competition" },
                  { title: "Siswa Terbaik Academy", category: "Academic Award" }
                ].map((item, i) => (
                  <li 
                    key={i} 
                    className="custom-hover-item flex flex-col sm:flex-row sm:items-center justify-between py-7 border-b border-border/30 group transition-all duration-300 select-none cursor-none"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="text-xs font-mono text-text-secondary/50 group-hover:text-accent transition-colors">0{i+1}</span>
                      <span className="text-xl md:text-3xl font-black tracking-tighter text-primary group-hover:text-accent transition-colors leading-none">{item.title}</span>
                    </div>
                    <span className="text-xs font-mono tracking-widest uppercase text-text-secondary mt-3 sm:mt-0 opacity-60 group-hover:opacity-100 transition-opacity">{item.category}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Hall of Fame (Clean Typographic Editorial Layout) */}
            <div className="mb-24">
              <div className="expand-line h-px bg-border mb-8" />
              <div className="flex justify-between items-center mb-10 reveal-text">
                <h4 className="text-xs font-mono tracking-widest uppercase text-text-secondary">02 \ HALL OF FAME</h4>
                <span className="text-xs font-mono tracking-widest uppercase text-text-secondary">Global Vulnerability Disclosures</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 reveal-text">
                {[
                  { name: "NASA", desc: "National Aeronautics and Space Administration" },
                  { name: "BBC", desc: "British Broadcasting Corporation" },
                  { name: "Europa", desc: "Europa IT Security Portal" },
                  { name: "Nokia", desc: "Nokia Security Advisory" },
                  { name: "Wageningen University", desc: "Wageningen University & Research" },
                  { name: "Department of Homeland Security", desc: "DHS Cybersecurity Agency" },
                  { name: "UNESCO", desc: "United Nations Security Advisory" }
                ].map((hof, i) => (
                  <div key={i} className="bg-surface p-6 border border-border flex flex-col justify-between hover:border-accent hover:-translate-y-1 transition-all duration-300 group">
                    <span className="text-xs font-mono opacity-40">0{i+1}</span>
                    <span className="text-xl font-bold uppercase tracking-tight text-primary mt-4 mb-2 group-hover:text-accent transition-colors">{hof.name}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary leading-relaxed">{hof.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Professional Certifications (Raw Editorial Design - 100% Non-AI look) */}
            <div className="certs-section mb-24 relative py-16 w-full overflow-hidden border-y border-border">
              <div className="mb-12">
                <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight text-primary reveal-text">Professional Certifications</h4>
                <p className="text-xs font-mono tracking-widest text-text-secondary mt-1 uppercase reveal-text">[ Horizontal Scroll Section ]</p>
              </div>
              
              <div className="certs-container-outer overflow-x-auto md:overflow-hidden w-full no-scrollbar">
                <div className="certs-track flex gap-12 md:gap-20 pb-4" style={{ width: "max-content" }}>
                  {[
                    { id: "CCPP", desc: "Certified C++ Practitioner Professional", issuer: "Programming Accreditation" },
                    { id: "CCEP", desc: "Certified Cybersecurity Educator Professional", issuer: "Educational Accreditation" },
                    { id: "CRTOM", desc: "Certified Red Team Operations Management", issuer: "Red Team Specialist" },
                    { id: "CTIGA", desc: "Certified Threat Intelligence & Governance Analyst", issuer: "Threat Intelligence" }
                  ].map((cert, i) => (
                    <div 
                      key={i} 
                      className="flex flex-col justify-between w-[280px] md:w-[400px] pr-12 md:pr-20 border-r border-border/20 last:border-none select-none relative"
                    >
                      <div className="flex justify-between items-center text-[10px] font-mono tracking-widest uppercase text-text-secondary">
                        <span>{cert.issuer}</span>
                        <span>[ 0{i+1} ]</span>
                      </div>
                      
                      <div className="my-10 md:my-14">
                        <span className="font-black text-4xl md:text-6xl tracking-tighter block text-primary mb-4 leading-none">{cert.id}</span>
                        <p className="text-xs md:text-sm font-semibold uppercase tracking-wider text-text-secondary leading-relaxed">{cert.desc}</p>
                      </div>
                      
                      <div className="text-[9px] font-mono tracking-wider uppercase text-text-secondary">
                        Global Accreditation Registry
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Certificate of Appreciation & Recognition (Bespoke 3D Sweep list) */}
            <div className="mb-24">
              <div className="expand-line h-px bg-border mb-8" />
              <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 reveal-text">
                <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight text-primary">Certificate of Appreciation &amp; Recognition</h4>
                <span className="text-xs font-bold uppercase tracking-widest text-text-secondary">Scroll for more ↓</span>
              </div>
              
              <div className="max-h-[500px] overflow-y-auto no-scrollbar border-y border-border pr-2 reveal-text relative">
                <ul className="appreciations-list flex flex-col" style={{ perspective: "1000px" }}>
                  {[
                    { title: "Sertifikat Apresiasi Universitas Airlangga (UNAIR)", entity: "Universitas Airlangga" },
                    { title: "Sertifikat Apresiasi Gubernur Lampung", entity: "Pemerintah Provinsi Lampung" },
                    { title: "Sertifikat Apresiasi Nama Hosting", entity: "Web Hosting Infrastructure Disclosure" },
                    { title: "Sertifikat Apresiasi Jakarta", entity: "DKI Jakarta Government Security Center" },
                    { title: "Sertifikat Apresiasi Oslo University", entity: "University of Oslo, Norway" },
                    { title: "Sertifikat Apresiasi San Diego University", entity: "San Diego University, USA" },
                    { title: "Sertifikat Apresiasi BMKG", entity: "Badan Meteorologi, Klimatologi, dan Geofisika" },
                    { title: "Sertifikat Apresiasi Kota Bogor", entity: "Pemerintah Kota Bogor" },
                    { title: "Sertifikat Apresiasi Komdigi", entity: "Kementerian Komunikasi dan Digital RI" },
                    { title: "Sertifikat Apresiasi Detik.com", entity: "PT Trans Digital Media" },
                    { title: "Sertifikat Apresiasi Kementerian PU", entity: "Kementerian Pekerjaan Umum RI" }
                  ].map((item, i) => (
                    <li 
                      key={i} 
                      className="custom-hover-item flex flex-col sm:flex-row sm:items-center justify-between py-5 border-b border-border/40 group hover:border-accent transition-all duration-300 select-none cursor-none"
                    >
                      <span className="text-base md:text-xl font-medium tracking-tight text-primary group-hover:text-accent transition-colors duration-300">{item.title}</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary mt-1 sm:mt-0 opacity-60 group-hover:opacity-100 group-hover:text-accent transition-colors duration-300">{item.entity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 5. Participation & Additional Recognition */}
            <div className="mb-24">
              <div className="expand-line h-px bg-border mb-8" />
              <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-6 text-primary reveal-text">Participation &amp; Additional Recognition</h4>
              <ul className="participation-list flex flex-col border-t border-border/80">
                {[
                  { title: "Letter of Appreciation NASA", subtitle: "National Aeronautics and Space Administration", category: "NASA Disclosure" },
                  { title: "Sertifikat Partisipasi UI/UX Design POINT PROJECT 2.0", subtitle: "Advanced UI/UX Workshop Design Competition", category: "UI/UX Design" }
                ].map((item, i) => (
                  <li key={i} className="custom-hover-item flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-border group hover:border-accent transition-all duration-300 reveal-text select-none cursor-none">
                    <div className="flex flex-col">
                      <span className="text-lg md:text-2xl font-medium tracking-tight text-primary group-hover:text-accent transition-colors">{item.title}</span>
                      <span className="text-xs text-text-secondary mt-1">{item.subtitle}</span>
                    </div>
                    <span className="text-xs font-mono tracking-widest uppercase text-text-secondary mt-2 sm:mt-0 opacity-60 group-hover:opacity-100 transition-opacity">{item.category}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════ PROJECTS (EDITORIAL GALLERY) ═══════════════════ */}
      <section id="projects" className="w-full px-6 py-24 md:py-32 bg-surface">
        <div className="max-w-[1400px] mx-auto">
          <div className="expand-line h-px bg-border w-full mb-12" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 md:mb-24">
            <div className="lg:col-span-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-text-secondary">03 / Output</h2>
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mt-4 text-primary">Selected<br/>Works</h3>
            </div>
            <div className="lg:col-span-6 lg:col-start-5 flex items-end">
               <p className="text-lg md:text-2xl font-medium leading-relaxed tracking-tight text-primary max-w-2xl reveal-text">
                 Building platforms and ecosystems that drive digital learning, security awareness, and technological advancement.
               </p>
            </div>
          </div>

          <div className="flex flex-col gap-24 md:gap-40">
            <div className="group reveal-text">
              <a href="https://netvoraacademy.vercel.app" target="_blank" rel="noopener noreferrer" className="block relative aspect-[16/9] lg:aspect-[21/9] w-full bg-surface border border-border mb-8 md:mb-12 reveal-image overflow-hidden">
                <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm duration-500">
                  <span className="bg-background text-primary px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    Visit Project <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <Image 
                  src="/images/netvora.png" 
                  alt="Netvora Academy" 
                  fill 
                  sizes="100vw" 
                  className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" 
                />
              </a>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start px-2 reveal-text">
                <div className="md:col-span-8">
                  <h4 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4 text-primary group-hover:text-accent transition-colors">Netvora Academy</h4>
                  <p className="text-lg md:text-xl text-text-secondary max-w-2xl font-medium leading-relaxed">Netvora adalah gabungan dari kata Network (Jaringan) dan Vora (Eksplorasi/Pemakan Ilmu). Platform LMS modern yang dirancang khusus untuk memfasilitasi pembelajaran IT yang terstruktur, praktis, dan mendalam.</p>
                </div>
                <div className="md:col-span-4 flex flex-wrap gap-2 md:justify-end">
                  {["LMS", "Education", "Platform"].map(tag => (
                    <span key={tag} className="border border-primary px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-background transition-colors cursor-default">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="group reveal-text">
              <a href="https://coffe-skill.vercel.app/" target="_blank" rel="noopener noreferrer" className="block relative aspect-[16/9] lg:aspect-[21/9] w-full bg-surface border border-border mb-8 md:mb-12 reveal-image overflow-hidden">
                <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm duration-500">
                  <span className="bg-background text-primary px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    Visit Project <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <Image 
                  src="/images/coffeskill.png" 
                  alt="Coffe Skill" 
                  fill 
                  sizes="100vw" 
                  className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out" 
                />
              </a>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start px-2 reveal-text">
                <div className="md:col-span-8">
                  <h4 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4 text-primary group-hover:text-accent transition-colors">Coffe Skill</h4>
                  <p className="text-lg md:text-xl text-text-secondary max-w-2xl font-medium leading-relaxed">Platform pembelajaran teknologi terdepan dari dataran tinggi Lampung Barat. Kuasai skill digital bersama mentor berpengalaman, dapatkan sertifikat yang diakui industri.</p>
                </div>
                <div className="md:col-span-4 flex flex-wrap gap-2 md:justify-end">
                  {["EdTech", "Community"].map(tag => (
                    <span key={tag} className="border border-primary px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-background transition-colors cursor-default">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FOOTER ═══════════════════ */}
      <footer id="contact" className="w-full pt-32 pb-16 bg-primary text-background overflow-hidden relative">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-32 relative z-10">
            <div>
              <p className="text-[10px] font-mono tracking-widest uppercase opacity-40 mb-4">[ Inquiries ]</p>
              <h2 className="heading-massive text-background hover:text-accent transition-colors duration-500 break-words leading-none">
                LET&apos;S <br/> TALK.
              </h2>
            </div>
            <div className="shrink-0 pt-8 lg:pt-0">
              <a 
                href="mailto:fahriazhar148@gmail.com" 
                className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight border-b-2 border-background hover:text-accent hover:border-accent transition-all duration-300 pb-2 flex items-center gap-4 group"
              >
                fahriazhar148@gmail.com
                <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 border-t border-background/20 pt-12 text-xs md:text-sm font-bold uppercase tracking-widest text-background/80 relative z-10">
            <div className="flex flex-col gap-2">
              <p className="text-background/50">Location</p>
              <p>Indonesia, ID</p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-background/50">Social</p>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/ghifari-azhar/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a>
                <a href="https://github.com/jonalexanderhere" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">GitHub</a>
                <a href="https://www.instagram.com/jonobaek" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Instagram</a>
              </div>
            </div>
            <div className="flex flex-col md:items-end gap-2 text-left md:text-right">
              <p className="text-background/50">&copy; {new Date().getFullYear()} Ghifari Azhar.</p>
              <p>All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

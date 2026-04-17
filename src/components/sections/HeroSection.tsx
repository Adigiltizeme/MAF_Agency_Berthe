"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MoveRight } from "lucide-react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 } });

      tl.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, delay: 0.5 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1 },
          "-=0.6"
        )
        .fromTo(
          ctaRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, ease: "back.out(1.7)" },
          "-=0.4"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-mali-black"
    >
      {/* Abstract Background - UI only as requested */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-mali opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mali-green/20 blur-[120px] rounded-full animate-pulse-slow" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl translate-y-[-10%]">
        <h1 
          ref={titleRef}
          className="font-montserrat text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none"
        >
          RÉVÉLER LES <br />
          <span className="text-gradient-gold-red">TALENTS AFRICAINS</span> <br />
          AU MONDE
        </h1>
        
        <p 
          ref={subtitleRef}
          className="font-inter text-lg md:text-2xl text-mali-white/80 mb-10 max-w-2xl mx-auto"
        >
          Cabinet d'agents FIFA spécialisé dans les talents d'Afrique de l'Ouest. 
          Du terrain de Bamako aux plus grands stades européens.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-gradient-to-r from-mali-gold to-mali-red rounded-full font-montserrat font-bold text-mali-white hover:scale-105 transition-transform flex items-center gap-2 group shadow-lg shadow-mali-red/20">
            Découvrir nos joueurs
            <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 border-2 border-mali-white/20 hover:border-mali-white/40 rounded-full font-montserrat font-bold text-mali-white transition-all glass">
            Nous contacter
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-6 h-10 border-2 border-mali-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-mali-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}

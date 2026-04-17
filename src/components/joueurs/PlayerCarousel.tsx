"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Trophy, Goal, Activity } from "lucide-react";
import { MOCK_PLAYERS, Player } from "@/lib/mockData";

export default function PlayerCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % MOCK_PLAYERS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + MOCK_PLAYERS.length) % MOCK_PLAYERS.length);

  const currentPlayer = MOCK_PLAYERS[currentIndex];

  return (
    <div className="py-24 bg-mali-black overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="font-montserrat text-4xl md:text-6xl font-black text-center mb-16 tracking-tight">
          NOS <span className="text-mali-gold">TALENTS</span> VEDETTES
        </h2>

        <div className="relative flex items-center justify-center min-h-[500px]">
          {/* Navigation */}
          <button 
            onClick={prev}
            className="absolute left-4 z-30 p-4 rounded-full glass hover:bg-mali-white/10 transition-all"
          >
            <ChevronLeft className="w-8 h-8 text-mali-gold" />
          </button>
          <button 
            onClick={next}
            className="absolute right-4 z-30 p-4 rounded-full glass hover:bg-mali-white/10 transition-all"
          >
            <ChevronRight className="w-8 h-8 text-mali-gold" />
          </button>

          {/* Carousel */}
          <div className="relative w-full max-w-4xl h-[500px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPlayer.id}
                initial={{ opacity: 0, x: 100, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -100, scale: 0.8 }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className="relative w-full h-full flex flex-col md:flex-row glass rounded-3xl overflow-hidden shadow-2xl border-mali-green/20"
              >
                {/* Player Image */}
                <div className="relative w-full md:w-1/2 h-full">
                  <img 
                    src={currentPlayer.image} 
                    alt={currentPlayer.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mali-black via-transparent to-transparent md:bg-gradient-to-r" />
                  <div className="absolute bottom-6 left-6">
                    <span className="px-3 py-1 bg-mali-green text-xs font-bold rounded-full uppercase tracking-widest">
                      {currentPlayer.position}
                    </span>
                  </div>
                </div>

                {/* Player Info */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="font-montserrat text-3xl md:text-5xl font-black mb-2 uppercase leading-none">
                    {currentPlayer.name}
                  </h3>
                  <p className="text-xl text-mali-gold font-bold mb-8 uppercase tracking-wide">
                    {currentPlayer.club}
                  </p>

                  <div className="grid grid-cols-3 gap-6 mb-10">
                    <div className="text-center">
                      <Goal className="w-6 h-6 mx-auto mb-2 text-mali-red" />
                      <div className="text-2xl font-bebas">{currentPlayer.stats.goals}</div>
                      <div className="text-[10px] uppercase text-mali-white/50 tracking-widest">Buts</div>
                    </div>
                    <div className="text-center">
                      <Activity className="w-6 h-6 mx-auto mb-2 text-mali-gold" />
                      <div className="text-2xl font-bebas">{currentPlayer.stats.assists}</div>
                      <div className="text-[10px] uppercase text-mali-white/50 tracking-widest">Passes</div>
                    </div>
                    <div className="text-center">
                      <Trophy className="w-6 h-6 mx-auto mb-2 text-mali-green" />
                      <div className="text-2xl font-bebas">{currentPlayer.stats.matches}</div>
                      <div className="text-[10px] uppercase text-mali-white/50 tracking-widest">Matchs</div>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-mali-white text-mali-black font-montserrat font-bold rounded-xl hover:bg-mali-gold transition-colors">
                    VOIR LE PROFIL COMPLET
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {MOCK_PLAYERS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all ${
                i === currentIndex ? "w-8 bg-mali-gold" : "w-2 bg-mali-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

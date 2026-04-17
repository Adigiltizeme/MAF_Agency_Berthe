"use client";

import PlayerRadar from "./PlayerRadar";
import { Player } from "@/lib/mockData";
import { Info, Calendar, History, TrendingUp } from "lucide-react";

export default function PlayerProfilePreview({ player }: { player: Player }) {
  return (
    <div className="container mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Bio & Stats */}
        <div className="space-y-8">
          <div>
            <span className="text-mali-green font-bebas tracking-widest text-lg mb-2 block">Focus Joueur</span>
            <h2 className="font-montserrat text-5xl md:text-7xl font-black uppercase mb-4">
              {player.name}
            </h2>
            <div className="flex gap-4 items-center">
              <div className="px-4 py-2 glass rounded-lg flex items-center gap-2">
                <Calendar className="w-4 h-4 text-mali-gold" />
                <span className="text-sm font-bold">{player.age} Ans</span>
              </div>
              <div className="px-4 py-2 glass rounded-lg flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-mali-green" />
                <span className="text-sm font-bold">{player.position}</span>
              </div>
            </div>
          </div>

          <p className="text-lg text-mali-white/60 leading-relaxed italic">
            "Potentiel brut d'Afrique de l'Ouest, forgé par la rigueur de l'Académie et prêt pour l'intensité du football moderne."
          </p>

          <div className="space-y-4">
            <h4 className="font-bebas text-2xl flex items-center gap-2">
              <History className="w-6 h-6 text-mali-gold" />
              Parcours Récent
            </h4>
            <div className="border-l-2 border-mali-green/30 ml-3 pl-6 space-y-6">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 w-4 h-4 bg-mali-green rounded-full border-4 border-mali-black" />
                <span className="text-xs text-mali-gold font-bold">2023 - PRESENT</span>
                <h5 className="font-bold">{player.club}</h5>
                <p className="text-sm opacity-50">Titulaire indiscutable, impact immédiat.</p>
              </div>
              <div className="relative opacity-50">
                <div className="absolute -left-[31px] top-1 w-4 h-4 bg-mali-white/20 rounded-full border-4 border-mali-black" />
                <span className="text-xs font-bold">2021 - 2023</span>
                <h5 className="font-bold">Académie de Formation (Mali)</h5>
                <p className="text-sm">Développement technique intensif.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Data Viz */}
        <div className="space-y-6">
          <PlayerRadar skills={player.skills} />
          <div className="glass p-6 rounded-3xl flex items-center gap-6">
            <div className="w-16 h-16 bg-mali-red/20 rounded-full flex items-center justify-center">
              <Info className="w-8 h-8 text-mali-red" />
            </div>
            <div>
              <h4 className="font-bold mb-1">Status Disponibilité</h4>
              <p className="text-sm text-mali-white/50">Profil sous gestion exclusive MAF. Contactez Berthe Boubacar pour les détails du transfert.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

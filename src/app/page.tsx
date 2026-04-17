import HeroSection from "@/components/sections/HeroSection";
import PlayerCarousel from "@/components/joueurs/PlayerCarousel";
import PlayerProfilePreview from "@/components/joueurs/PlayerProfilePreview";
import Footer from "@/components/layout/Footer";
import { MOCK_PLAYERS } from "@/lib/mockData";

export default function Home() {
  return (
    <main className="flex-grow pt-20"> {/* Padding for fixed nav */}
      <HeroSection />
      
      <section id="talents" className="py-2">
        <PlayerCarousel />
      </section>

      {/* Profile Detail Spotlight */}
      <section className="bg-mali-black border-y border-mali-white/5">
        <PlayerProfilePreview player={MOCK_PLAYERS[1]} /> {/* Spotlight on Kamory */}
      </section>

      {/* Strategy / About Section Preview */}
      <section className="py-32 bg-gradient-to-b from-mali-black to-mali-green/10">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="font-montserrat text-4xl md:text-5xl font-black mb-10">
            NOTRE <span className="text-mali-gold">MISSION</span>
          </h2>
          <p className="text-xl text-mali-white/70 leading-relaxed mb-12">
            "Faire sortir les joueurs au grand jour et leur donner la carrière qu'ils méritent." 
            Berthe Boubacar, CEO & FIFA Agent.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 glass rounded-2xl">
              <h3 className="text-mali-gold font-bebas text-3xl mb-4">Vision</h3>
              <p className="text-sm opacity-60">Plaquer l'excellence africaine sur l'échiquier mondial.</p>
            </div>
            <div className="p-8 glass rounded-2xl">
              <h3 className="text-mali-gold font-bebas text-3xl mb-4">Rigueur</h3>
              <p className="text-sm opacity-60">Un accompagnement professionnel de A à Z.</p>
            </div>
            <div className="p-8 glass rounded-2xl">
              <h3 className="text-mali-gold font-bebas text-3xl mb-4">Réseau</h3>
              <p className="text-sm opacity-60">Connexions directes avec les clubs Ligue 1, PL, Bundesliga.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

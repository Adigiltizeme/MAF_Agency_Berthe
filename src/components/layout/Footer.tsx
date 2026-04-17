import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-mali-black border-t border-mali-white/5 py-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-mali-gold rounded flex items-center justify-center">
                <span className="font-bebas text-xl text-mali-black">M</span>
              </div>
              <span className="font-montserrat font-black text-xl tracking-tighter">MAF.</span>
            </Link>
            <p className="text-mali-white/50 max-w-sm mb-6">
              L'excellence du football africain portée par une gestion professionnelle et une vision internationale.
            </p>
          </div>
          
          <div>
            <h4 className="font-bebas text-xl text-mali-gold mb-6 uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-tight text-mali-white/40">
              <li><Link href="#" className="hover:text-mali-white">L'Agence</Link></li>
              <li><Link href="#" className="hover:text-mali-white">Nos Joueurs</Link></li>
              <li><Link href="#" className="hover:text-mali-white">Académie</Link></li>
              <li><Link href="#" className="hover:text-mali-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bebas text-xl text-mali-gold mb-6 uppercase tracking-widest">Suivez-nous</h4>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-tight text-mali-white/40">
              <li><Link href="#" className="hover:text-mali-white">LinkedIn</Link></li>
              <li><Link href="#" className="hover:text-mali-white">Instagram</Link></li>
              <li><Link href="#" className="hover:text-mali-white">Twitter / X</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-mali-white/5 pt-10 flex flex-col md:row-reverse md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-mali-white/30 tracking-widest uppercase">
            © 2026 AFRIQUE MANAGEMENT FOOTBALL. TOUS DROITS RÉSERVÉS.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-mali-white/20">
            <Link href="#" className="hover:text-mali-white">Mentions Légales</Link>
            <Link href="#" className="hover:text-mali-white">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

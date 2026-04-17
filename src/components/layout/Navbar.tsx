"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ShieldAlert } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "L'Agence", href: "#" },
    { name: "Nos Joueurs", href: "#" },
    { name: "Académie", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "py-4 glass border-b-mali-white/10" : "py-8 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-mali-gold rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
            <span className="font-bebas text-2xl text-mali-black">M</span>
          </div>
          <span className="font-montserrat font-black text-2xl tracking-tighter">
            MAF<span className="text-mali-gold">.</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="font-montserrat text-sm font-bold uppercase tracking-widest text-mali-white/70 hover:text-mali-gold transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <button className="px-6 py-2 bg-mali-green hover:bg-mali-green/80 rounded-full font-montserrat font-bold text-xs uppercase transition-colors">
            Portfolio [EN]
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full glass p-6 flex flex-col gap-6 md:hidden animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="font-montserrat text-xl font-bold uppercase"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

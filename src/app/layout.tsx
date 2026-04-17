import type { Metadata } from "next";
import { Montserrat, Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "MAF - Afrique Management Football",
  description: "Révéler les talents africains au monde - Cabinet d'agents FIFA",
};

import Navbar from "@/components/layout/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} ${inter.variable} ${bebasNeue.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-mali-black text-mali-white font-inter">
        <Navbar />
        {children}
      </body>
    </html>
  );
}

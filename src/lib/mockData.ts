export interface Player {
  id: string;
  name: string;
  position: string;
  club: string;
  age: number;
  image: string;
  stats: {
    goals: number;
    assists: number;
    matches: number;
  };
  skills: {
    speed: number;
    technique: number;
    physical: number;
    mental: number;
    vision: number;
  };
}

export const MOCK_PLAYERS: Player[] = [
  {
    id: "1",
    name: "Amadou Danté",
    position: "Défenseur (Latéral Gauche)",
    club: "Sturm Graz (Autriche)",
    age: 23,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop", // Placeholder sports
    stats: { goals: 2, assists: 5, matches: 28 },
    skills: { speed: 88, technique: 75, physical: 82, mental: 80, vision: 70 }
  },
  {
    id: "2",
    name: "Kamory Doumbia",
    position: "Milieu Offensif",
    club: "Stade Brestois (Prêt)",
    age: 21,
    image: "https://images.unsplash.com/photo-1549441165-801267571380?q=80&w=800&auto=format&fit=crop",
    stats: { goals: 12, assists: 8, matches: 34 },
    skills: { speed: 82, technique: 90, physical: 70, mental: 85, vision: 88 }
  },
  {
    id: "3",
    name: "Lassine Sinayoko",
    position: "Attaquant",
    club: "AJ Auxerre",
    age: 24,
    image: "https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?q=80&w=800&auto=format&fit=crop",
    stats: { goals: 15, assists: 6, matches: 30 },
    skills: { speed: 85, technique: 78, physical: 80, mental: 82, vision: 72 }
  }
];

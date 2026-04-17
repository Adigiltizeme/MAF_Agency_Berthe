"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

interface SkillData {
  subject: string;
  A: number;
  fullMark: number;
}

interface PlayerRadarProps {
  skills: {
    speed: number;
    technique: number;
    physical: number;
    mental: number;
    vision: number;
  };
}

export default function PlayerRadar({ skills }: PlayerRadarProps) {
  const data: SkillData[] = [
    { subject: "Vitesse", A: skills.speed, fullMark: 100 },
    { subject: "Technique", A: skills.technique, fullMark: 100 },
    { subject: "Physique", A: skills.physical, fullMark: 100 },
    { subject: "Mental", A: skills.mental, fullMark: 100 },
    { subject: "Vision", A: skills.vision, fullMark: 100 },
  ];

  return (
    <div className="w-full h-[300px] md:h-[400px] glass rounded-3xl p-6">
      <h4 className="font-bebas text-2xl text-mali-gold mb-4 text-center">Profil de Compétences</h4>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 12, fontWeight: "bold" }} 
          />
          <Radar
            name="Skills"
            dataKey="A"
            stroke="#FCD116"
            fill="#FCD116"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export type DailyQuestion = {
  id: number;
  category: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  prompt: string;
  hint: string;
  unit: string;
  answer: number;
  decimals?: number;
  sourceLabel: string;
  sourceUrl: string;
  explanation: string;
};

export const dailyQuestions: DailyQuestion[] = [
  {
    id: 1, category: "PLANETARY PHYSICS", difficulty: "HARD",
    prompt: "How many Earth days does Venus take to rotate once on its axis?",
    hint: "Venus rotates backwards, and one rotation takes longer than its year.",
    unit: "Earth days", answer: 243.0187, decimals: 4,
    sourceLabel: "NASA — Venus fact sheet",
    sourceUrl: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html",
    explanation: "Venus has an exceptionally slow retrograde rotation. Its sidereal rotation period is about 243 Earth days."
  },
  {
    id: 2, category: "PLANETARY SCIENCE", difficulty: "HARD",
    prompt: "What is Saturn's mean density compared with water?",
    hint: "It is the only planet with a mean density below one gram per cubic centimetre.",
    unit: "g/cm³", answer: 0.687, decimals: 3,
    sourceLabel: "NASA — Saturn fact sheet",
    sourceUrl: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html",
    explanation: "Saturn's mean density is about 0.687 g/cm³, lower than the density of liquid water."
  },
  {
    id: 3, category: "MERCURY", difficulty: "MEDIUM",
    prompt: "Approximately how many Earth days pass during one sunrise-to-sunrise day on Mercury?",
    hint: "A solar day is twice the length of Mercury's orbital period.",
    unit: "Earth days", answer: 175.94, decimals: 2,
    sourceLabel: "NASA — Mercury facts",
    sourceUrl: "https://science.nasa.gov/mercury/facts/",
    explanation: "Mercury's solar day lasts about 176 Earth days because of its 3:2 spin-orbit resonance."
  },
  {
    id: 4, category: "JOVIAN WORLDS", difficulty: "MEDIUM",
    prompt: "How many hours does Jupiter take to complete one rotation?",
    hint: "Despite its enormous size, Jupiter has one of the shortest days in the Solar System.",
    unit: "hours", answer: 9.9, decimals: 1,
    sourceLabel: "NASA — Jupiter facts",
    sourceUrl: "https://science.nasa.gov/jupiter/facts/",
    explanation: "Jupiter completes a rotation in roughly 9.9 hours, making its day shorter than Earth's."
  },
  {
    id: 5, category: "PLANETARY GEOMETRY", difficulty: "HARD",
    prompt: "What is the approximate axial tilt of Uranus?",
    hint: "It is tilted so dramatically that it effectively rotates on its side.",
    unit: "degrees", answer: 97.77, decimals: 2,
    sourceLabel: "NASA — Uranus fact sheet",
    sourceUrl: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html",
    explanation: "Uranus has an axial tilt of about 98 degrees, producing extreme seasonal patterns."
  },
  {
    id: 6, category: "OUTER SOLAR SYSTEM", difficulty: "HARD",
    prompt: "How many Earth years does Neptune take to orbit the Sun once?",
    hint: "It has completed only a little more than one orbit since its discovery in 1846.",
    unit: "Earth years", answer: 164.8, decimals: 1,
    sourceLabel: "NASA — Neptune facts",
    sourceUrl: "https://science.nasa.gov/neptune/facts/",
    explanation: "Neptune takes about 165 Earth years to complete one orbit around the Sun."
  },
  {
    id: 7, category: "DWARF PLANETS", difficulty: "MEDIUM",
    prompt: "What is Pluto's approximate mean diameter?",
    hint: "It is less than one-fifth of Earth's diameter.",
    unit: "km", answer: 2377, decimals: 0,
    sourceLabel: "NASA — Pluto facts",
    sourceUrl: "https://science.nasa.gov/dwarf-planets/pluto/facts/",
    explanation: "Pluto's diameter is about 2,377 kilometres, making it smaller than Earth's Moon."
  }
];

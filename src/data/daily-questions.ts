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
    id: 1, category: "SPACE", difficulty: "MEDIUM",
    prompt: "What is the average distance from Earth to the Sun?",
    hint: "Think in millions of kilometres. This is one astronomical unit.",
    unit: "million km", answer: 149.5978707, decimals: 2,
    sourceLabel: "International Astronomical Union — Resolution B2",
    sourceUrl: "https://www.iau.org/static/resolutions/IAU2012_English.pdf",
    explanation: "The astronomical unit is defined as exactly 149,597,870,700 metres."
  },
  {
    id: 2, category: "SCIENCE", difficulty: "EASY",
    prompt: "How many bones are typically found in an adult human body?",
    hint: "The number is a little over 200.",
    unit: "bones", answer: 206,
    sourceLabel: "Cleveland Clinic — How many bones are in the human body?",
    sourceUrl: "https://my.clevelandclinic.org/health/articles/25176-how-many-bones-in-the-human-body",
    explanation: "Most adults have 206 bones, although natural variation exists."
  },
  {
    id: 3, category: "PHYSICS", difficulty: "HARD",
    prompt: "What is the speed of light in a vacuum?",
    hint: "A little under 300,000 kilometres every second.",
    unit: "km/s", answer: 299792.458, decimals: 3,
    sourceLabel: "NIST — Speed of light",
    sourceUrl: "https://www.nist.gov/si-redefinition/measurement-units",
    explanation: "The speed of light in vacuum is exactly 299,792,458 metres per second."
  },
  {
    id: 4, category: "SPACE", difficulty: "MEDIUM",
    prompt: "What is the Moon's mean radius?",
    hint: "A little under 1,750 kilometres.",
    unit: "km", answer: 1737.4, decimals: 1,
    sourceLabel: "NASA — Moon facts",
    sourceUrl: "https://science.nasa.gov/moon/facts/",
    explanation: "The Moon's mean radius is about 1,737.4 kilometres."
  },
  {
    id: 5, category: "GEOGRAPHY", difficulty: "MEDIUM",
    prompt: "How tall is Mount Everest above sea level?",
    hint: "The official height is just under 8,850 metres.",
    unit: "metres", answer: 8848.86, decimals: 2,
    sourceLabel: "Government of Nepal — Everest height announcement",
    sourceUrl: "https://mofa.gov.np/",
    explanation: "Nepal and China announced a jointly agreed height of 8,848.86 metres."
  },
  {
    id: 6, category: "SPACE", difficulty: "HARD",
    prompt: "How long does the Moon take to orbit Earth once relative to the stars?",
    hint: "A sidereal month is a little over 27 days.",
    unit: "days", answer: 27.321661, decimals: 3,
    sourceLabel: "NASA — Moon facts",
    sourceUrl: "https://science.nasa.gov/moon/facts/",
    explanation: "The sidereal orbital period is approximately 27.3 Earth days."
  },
  {
    id: 7, category: "EARTH", difficulty: "MEDIUM",
    prompt: "What is Earth's equatorial radius?",
    hint: "A little under 6,400 kilometres.",
    unit: "km", answer: 6378.137, decimals: 3,
    sourceLabel: "NASA — Earth fact sheet",
    sourceUrl: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html",
    explanation: "Earth's equatorial radius is approximately 6,378.137 kilometres."
  }
];

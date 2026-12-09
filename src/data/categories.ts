export const categories = [
  { id: "science", name: "Science", description: "Research, nature and the universe" },
  { id: "technology", name: "Technology", description: "The digital world and innovation" },
  { id: "sport", name: "Sport", description: "Records, performance and competition" },
  { id: "geography", name: "Geography", description: "Places, people and our planet" },
  { id: "history", name: "History", description: "Past events and long-term trends" },
  { id: "culture", name: "Culture", description: "Media, arts and everyday life" },
  { id: "economics", name: "Economics", description: "Markets, work and society" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

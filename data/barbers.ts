export type Barber = {
  slug: string;
  name: string;
  neighborhood: string;
  bio: string;
  recentWork: string[];
  sampleStrip?: string;
  services: { name: string; price: number }[];
  availability: { day: string; time: string }[];
};

export const barbers: Barber[] = [
  {
    slug: "malik-mensah",
    name: "Malik Mensah",
    neighborhood: "Altona",
    bio: "I specialize in clean fades and natural texture. At my chair in Altona, we’ll talk through your routine and find a cut that looks sharp as it grows out.",
    recentWork: ["Short curls with a high fade","Waves with a crisp line-up and shaped beard","Textured fringe with tapered sides"],
    services: [
      { name: "Haircut", price: 25 },
      { name: "Skin fade", price: 30 },
    ],
    availability: [
      { day: "Today", time: "16:00" },
      { day: "Tomorrow", time: "10:00" },
    ],
  },
  {
    slug: "jonas-weber",
    name: "Jonas Weber",
    neighborhood: "St. Pauli",
    bio: "I cut classic shapes and trim beards in St. Pauli. I like to work with the way your hair falls, then show you how to get the same finish at home.",
    sampleStrip: "/work/jonas.png",
    recentWork: [
      "Swept-back blond scissor cut",
      "Classic side part with a shaped full beard",
      "Short curls with a temple fade",
    ],
    services: [
      { name: "Beard trim", price: 28 },
      { name: "Haircut", price: 32 },
    ],
    availability: [
      { day: "Today", time: "17:30" },
      { day: "Today", time: "18:30" },
    ],
  },
  {
    slug: "samira-kaya",
    name: "Samira Kaya",
    neighborhood: "Sternschanze",
    bio: "At my women’s salon in Sternschanze, I specialize in precise bobs, layered curls and hand-painted balayage. We’ll choose a cut and colour that suit your hair texture and daily routine.",
    sampleStrip: "/work/samira.png",
    recentWork: [
      "Caramel balayage on long chestnut waves",
      "Rounded bob with defined curls",
      "Sleek chin-length bob with a fringe",
    ],
    services: [
      { name: "Women’s cut", price: 30 },
      { name: "Curl styling", price: 35 },
      { name: "Balayage", price: 95 },
    ],
    availability: [
      { day: "Tomorrow", time: "11:00" },
      { day: "Tomorrow", time: "14:00" },
    ],
  },
];

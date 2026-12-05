import type { Quiz, QuizQuestion } from "@/types";

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-light-zone",
    type: "multiple-choice",
    difficulty: "beginner",
    prompt: "Which ocean zone receives enough sunlight for photosynthesis?",
    options: [
      { id: "sunlight", text: "Sunlight zone (0–200 m)" },
      { id: "twilight", text: "Twilight zone (200–1,000 m)" },
      { id: "midnight", text: "Midnight zone (1,000–4,000 m)" },
      { id: "hadal", text: "Hadal zone (6,000–11,000 m)" },
    ],
    correctOptionId: "sunlight",
    explanation:
      "Sunlight penetrates the epipelagic zone strongly enough for photosynthesis. Below about 200 m, light is usually too weak to support photosynthesis at ecologically significant rates.",
  },
  {
    id: "q-turtle-reptile",
    type: "true-false",
    difficulty: "beginner",
    prompt: "True or false: green sea turtles are reptiles.",
    correctAnswer: true,
    explanation:
      "Green sea turtles are reptiles in the order Testudines. They breathe air, lay eggs on land and are ectothermic — dependent on external heat to regulate body temperature.",
  },
  {
    id: "q-identify-turtle",
    type: "identify",
    difficulty: "beginner",
    prompt: "Which of these is the green sea turtle (Chelonia mydas)?",
    creatureOptions: ["green-sea-turtle", "manta-ray", "common-octopus", "blue-whale"],
    correctCreatureId: "green-sea-turtle",
    explanation:
      "The green sea turtle is a shelled reptile with paddle-like front flippers. Manta rays are cartilaginous fish, octopuses are molluscs, and blue whales are mammals.",
  },
  {
    id: "q-pressure-step",
    type: "multiple-choice",
    difficulty: "beginner",
    prompt: "By about how much does seawater pressure increase for every 10 metres of depth?",
    options: [
      { id: "1atm", text: "1 atmosphere" },
      { id: "2atm", text: "2 atmospheres" },
      { id: "10atm", text: "10 atmospheres" },
      { id: "100atm", text: "100 atmospheres" },
    ],
    correctOptionId: "1atm",
    explanation:
      "Seawater pressure increases by roughly one atmosphere for every 10 metres. At 1,000 m, pressure is therefore around 100 times surface pressure.",
  },
  {
    id: "q-manta-fish",
    type: "true-false",
    difficulty: "beginner",
    prompt: "True or false: manta rays are fish, not mammals.",
    correctAnswer: true,
    explanation:
      "Manta rays are cartilaginous fish in the class Chondrichthyes, closely related to sharks and other rays. Dolphins and whales are the marine mammals.",
  },
  {
    id: "q-twilight-boundary",
    type: "multiple-choice",
    difficulty: "intermediate",
    prompt: "What depth range is commonly assigned to the twilight (mesopelagic) zone?",
    options: [
      { id: "a", text: "0–200 m" },
      { id: "b", text: "200–1,000 m" },
      { id: "c", text: "1,000–4,000 m" },
      { id: "d", text: "4,000–6,000 m" },
    ],
    correctOptionId: "b",
    explanation:
      "The mesopelagic or twilight zone is commonly defined as 200–1,000 m. Some light remains, but not enough for photosynthesis. Boundaries are conventions and vary among classifications.",
  },
  {
    id: "q-bioluminescence-purpose",
    type: "multiple-choice",
    difficulty: "intermediate",
    prompt: "Which of these is a documented function of bioluminescence in the ocean?",
    options: [
      { id: "a", text: "Attracting prey with a glowing lure" },
      { id: "b", text: "Helping hide a silhouette from below" },
      { id: "c", text: "Startling or distracting predators" },
      { id: "d", text: "All of the above" },
    ],
    correctOptionId: "d",
    explanation:
      "Bioluminescence is remarkably versatile. Anglerfish use lures, many midwater animals use counterillumination, and some squid and jellies release glowing clouds to distract predators.",
  },
  {
    id: "q-identify-vampire",
    type: "identify",
    difficulty: "intermediate",
    prompt: "Which animal is the vampire squid (Vampyroteuthis infernalis)?",
    creatureOptions: ["giant-squid", "vampire-squid", "atolla-jellyfish", "common-octopus"],
    correctCreatureId: "vampire-squid",
    explanation:
      "The vampire squid has a dark, cloak-like webbed mantle and short arms. Despite its name, it is a gentle scavenger that feeds largely on marine snow.",
  },
  {
    id: "q-lanternfish-migration",
    type: "true-false",
    difficulty: "intermediate",
    prompt: "True or false: many lanternfish migrate toward the surface at night to feed.",
    correctAnswer: true,
    explanation:
      "Lanternfish are classic vertical migrators. They ascend hundreds of metres under cover of darkness, feed on zooplankton, then return to deeper water before daylight.",
  },
  {
    id: "q-swordfish-warm",
    type: "multiple-choice",
    difficulty: "intermediate",
    prompt: "What makes swordfish especially effective hunters during deep, cold dives?",
    options: [
      { id: "a", text: "They can breathe underwater through gills and lungs" },
      { id: "b", text: "Specialised tissue warms their eyes and brain" },
      { id: "c", text: "Their bill works as an electrical sensor" },
      { id: "d", text: "They do not need oxygen at depth" },
    ],
    correctOptionId: "b",
    explanation:
      "Swordfish have a specialised heating system that warms the eyes and brain in cold water. This helps maintain vision and nervous-system performance during deep hunting dives.",
  },
  {
    id: "q-hadal-depth",
    type: "multiple-choice",
    difficulty: "advanced",
    prompt: "Which depth range defines the hadal zone in this experience?",
    options: [
      { id: "a", text: "1,000–4,000 m" },
      { id: "b", text: "4,000–6,000 m" },
      { id: "c", text: "6,000–11,000 m" },
      { id: "d", text: "Above the surface" },
    ],
    correctOptionId: "c",
    explanation:
      "The hadal zone is commonly defined as the ocean below about 6,000 m, found mostly within deep-sea trenches. This experience uses a range of 6,000–11,000 m; the deepest known point is approximately 10,935 m.",
  },
  {
    id: "q-pressure-deep",
    type: "multiple-choice",
    difficulty: "advanced",
    prompt: "At roughly 10,000 m, pressure is approximately how many atmospheres?",
    options: [
      { id: "a", text: "100 atmospheres" },
      { id: "b", text: "500 atmospheres" },
      { id: "c", text: "1,000 atmospheres" },
      { id: "d", text: "10 atmospheres" },
    ],
    correctOptionId: "c",
    explanation:
      "Using the approximate rule of one additional atmosphere per 10 m, 10,000 m corresponds to about 1,000 times surface pressure plus the original atmosphere.",
  },
  {
    id: "q-match-depth",
    type: "match",
    difficulty: "advanced",
    prompt: "Match each animal to the zone where it is primarily encountered in this experience.",
    pairs: [
      { creatureId: "lanternfish", zoneId: "twilight" },
      { creatureId: "anglerfish", zoneId: "midnight" },
      { creatureId: "abyssal-sea-cucumber", zoneId: "abyssal" },
      { creatureId: "mariana-snailfish", zoneId: "hadal" },
    ],
    explanation:
      "These animals are strongly associated with different depth bands in this experience. Their documented ranges can overlap zone boundaries; depth labels are ecological guides, not rigid walls.",
  },
  {
    id: "q-tmao",
    type: "true-false",
    difficulty: "advanced",
    prompt: "True or false: some hadal animals use TMAO to help stabilise proteins under pressure.",
    correctAnswer: true,
    explanation:
      "Trimethylamine N-oxide (TMAO) helps protect protein structure at high pressure. Its concentration tends to increase with depth in many fishes and other animals, though it is not the only pressure adaptation.",
  },
  {
    id: "q-xenophyophore",
    type: "multiple-choice",
    difficulty: "advanced",
    prompt: "What is a xenophyophore?",
    options: [
      { id: "a", text: "A colonial deep-sea fish" },
      { id: "b", text: "A single-celled deep-sea organism that builds a sediment test" },
      { id: "c", text: "A type of hydrothermal vent chimney" },
      { id: "d", text: "A species of bioluminescent jellyfish" },
    ],
    correctOptionId: "b",
    explanation:
      "Xenophyophores are giant single-celled foraminiferans. They build elaborate tests from sediment and organic particles and can provide habitat for other deep-sea organisms.",
  },
];

export const QUIZZES: Quiz[] = [
  {
    id: "beginner-sunlight",
    title: "Shallow Waters",
    subtitle: "Surface signals",
    level: "Beginner",
    description:
      "Start in the sunlit ocean and test the basics of depth, pressure and familiar marine life.",
    accent: "#78f4db",
    questionIds: [
      "q-light-zone",
      "q-turtle-reptile",
      "q-identify-turtle",
      "q-pressure-step",
      "q-manta-fish",
    ],
    xpPerCorrect: 20,
  },
  {
    id: "intermediate-twilight",
    title: "Into the Twilight",
    subtitle: "Light, lures and migration",
    level: "Intermediate",
    description:
      "Move beyond the photic zone into bioluminescence, vertical migration and deep-sea hunters.",
    accent: "#67d5e6",
    questionIds: [
      "q-twilight-boundary",
      "q-bioluminescence-purpose",
      "q-identify-vampire",
      "q-lanternfish-migration",
      "q-swordfish-warm",
    ],
    xpPerCorrect: 30,
  },
  {
    id: "advanced-hadal",
    title: "The Dark Deep",
    subtitle: "Pressure, trenches and survival",
    level: "Advanced",
    description:
      "A harder expedition into hadal pressure, extreme adaptations and the limits of ocean life.",
    accent: "#b9a6ff",
    questionIds: [
      "q-hadal-depth",
      "q-pressure-deep",
      "q-match-depth",
      "q-tmao",
      "q-xenophyophore",
    ],
    xpPerCorrect: 50,
  },
];

export const QUIZ_BY_ID = QUIZZES.reduce(
  (acc, quiz) => ({ ...acc, [quiz.id]: quiz }),
  {} as Record<string, Quiz>,
);

export const QUESTION_BY_ID = QUIZ_QUESTIONS.reduce(
  (acc, question) => ({ ...acc, [question.id]: question }),
  {} as Record<string, QuizQuestion>,
);

export const getQuizQuestions = (quizId: string): QuizQuestion[] => {
  const quiz = QUIZ_BY_ID[quizId];
  if (!quiz) return [];
  return quiz.questionIds
    .map((id) => QUESTION_BY_ID[id])
    .filter((question): question is QuizQuestion => Boolean(question));
};

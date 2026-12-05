import type { Achievement, AchievementContext } from "@/types";
import { CREATURE_BY_ID, CREATURES } from "./creatures";

const discoveredInZone = (context: AchievementContext, zoneId: string) =>
  context.discoveredCreatureIds.filter(
    (id) => CREATURE_BY_ID[id]?.zoneId === zoneId,
  ).length;

const completedQuizzes = (context: AchievementContext) =>
  Object.values(context.quizResults).filter(
    (result) => result.total > 0 && result.bestScore / result.total >= 0.8,
  ).length;

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-dive",
    name: "First Dive",
    description: "Enter the water and begin your expedition.",
    category: "exploration",
    icon: "compass",
    tier: "bronze",
    xp: 50,
    isUnlocked: (context) => context.totalDives >= 1,
    progress: (context) => ({
      current: Math.min(1, context.totalDives),
      target: 1,
    }),
  },
  {
    id: "reef-explorer",
    name: "Reef Explorer",
    description: "Record three sunlit-zone species.",
    category: "discovery",
    icon: "sun",
    tier: "bronze",
    xp: 100,
    isUnlocked: (context) =>
      context.visitedZoneIds.includes("sunlight") &&
      discoveredInZone(context, "sunlight") >= 3,
    progress: (context) => ({
      current: Math.min(discoveredInZone(context, "sunlight"), 3),
      target: 3,
    }),
  },
  {
    id: "twilight-traveler",
    name: "Twilight Traveller",
    description: "Descend into the twilight zone.",
    category: "exploration",
    icon: "moon",
    tier: "bronze",
    xp: 100,
    isUnlocked: (context) => context.visitedZoneIds.includes("twilight"),
    progress: (context) => ({
      current: context.visitedZoneIds.includes("twilight") ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: "into-the-darkness",
    name: "Into the Darkness",
    description: "Reach the midnight zone, below 1,000 metres.",
    category: "exploration",
    icon: "moon",
    tier: "silver",
    xp: 150,
    isUnlocked: (context) => context.visitedZoneIds.includes("midnight"),
    progress: (context) => ({
      current: context.visitedZoneIds.includes("midnight") ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: "abyss-explorer",
    name: "Abyss Explorer",
    description: "Descend to the abyssal zone, below 4,000 metres.",
    category: "exploration",
    icon: "wave",
    tier: "silver",
    xp: 200,
    isUnlocked: (context) => context.visitedZoneIds.includes("abyssal"),
    progress: (context) => ({
      current: context.visitedZoneIds.includes("abyssal") ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: "hadal-pioneer",
    name: "Hadal Pioneer",
    description: "Reach the hadal zone, below 6,000 metres.",
    category: "exploration",
    icon: "binoculars",
    tier: "gold",
    xp: 300,
    isUnlocked: (context) => context.visitedZoneIds.includes("hadal"),
    progress: (context) => ({
      current: context.visitedZoneIds.includes("hadal") ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: "species-collector",
    name: "Species Collector",
    description: "Record twelve marine species in your journal.",
    category: "discovery",
    icon: "fish",
    tier: "silver",
    xp: 250,
    isUnlocked: (context) => context.discoveredCount >= 12,
    progress: (context) => ({
      current: Math.min(context.discoveredCount, 12),
      target: 12,
    }),
  },
  {
    id: "marine-biologist",
    name: "Marine Biologist",
    description: "Score at least 80% in any expedition quiz.",
    category: "learning",
    icon: "microscope",
    tier: "silver",
    xp: 200,
    isUnlocked: (context) => completedQuizzes(context) >= 1,
    progress: (context) => ({
      current: Math.min(completedQuizzes(context), 1),
      target: 1,
    }),
  },
  {
    id: "fact-finder",
    name: "Field Naturalist",
    description: "Collect eight scientific references in your journal.",
    category: "learning",
    icon: "telescope",
    tier: "silver",
    xp: 180,
    isUnlocked: (context) => context.collectedFactIds.length >= 8,
    progress: (context) => ({
      current: Math.min(context.collectedFactIds.length, 8),
      target: 8,
    }),
  },
  {
    id: "ocean-expert",
    name: "Ocean Expert",
    description:
      "Visit every zone, record 20 species and score 80% or better in all three quizzes.",
    category: "learning",
    icon: "crown",
    tier: "gold",
    xp: 500,
    isUnlocked: (context) =>
      context.visitedZoneIds.length === 5 &&
      context.discoveredCount >= 20 &&
      completedQuizzes(context) >= 3,
    progress: (context) => {
      const pieces = [
        Math.min(context.visitedZoneIds.length / 5, 1),
        Math.min(context.discoveredCount / 20, 1),
        Math.min(completedQuizzes(context) / 3, 1),
      ];
      return { current: pieces.filter((value) => value >= 1).length, target: 3 };
    },
  },
];

export const ACHIEVEMENT_BY_ID = ACHIEVEMENTS.reduce(
  (acc, achievement) => ({ ...acc, [achievement.id]: achievement }),
  {} as Record<string, Achievement>,
);

export const TOTAL_SPECIES = CREATURES.length;

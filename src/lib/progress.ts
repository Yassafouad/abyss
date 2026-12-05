import type {
  Achievement,
  AchievementContext,
  QuizResult,
  ZoneId,
} from "@/types";
import { ACHIEVEMENTS } from "@/data/achievements";
import { CREATURES, getCreaturesByZone } from "@/data/creatures";
import { OCEAN_ZONES } from "@/data/oceanZones";
import { SCIENTIFIC_FACTS } from "@/data/scientificFacts";
import { QUIZZES } from "@/data/quizQuestions";

export interface ProgressInput {
  discoveredCreatureIds: string[];
  visitedZoneIds: ZoneId[];
  collectedFactIds: string[];
  unlockedAchievementIds: string[];
  quizResults: Record<string, QuizResult>;
  maxDepth: number;
  totalDives: number;
  xp: number;
}

export const buildAchievementContext = (input: ProgressInput): AchievementContext => ({
  discoveredCount: input.discoveredCreatureIds.length,
  discoveredCreatureIds: input.discoveredCreatureIds,
  visitedZoneIds: input.visitedZoneIds,
  completedQuizIds: Object.keys(input.quizResults),
  quizResults: input.quizResults,
  collectedFactIds: input.collectedFactIds,
  maxDepth: input.maxDepth,
  totalDives: input.totalDives,
});

export interface AchievementStatus {
  achievement: Achievement;
  unlocked: boolean;
  current: number;
  target: number;
  fraction: number;
}

export const getAchievementStatuses = (
  context: AchievementContext,
  unlockedIds: string[],
): AchievementStatus[] =>
  ACHIEVEMENTS.map((achievement) => {
    const progress = achievement.progress(context);
    return {
      achievement,
      unlocked:
        unlockedIds.includes(achievement.id) || achievement.isUnlocked(context),
      current: progress.current,
      target: progress.target,
      fraction:
        progress.target === 0
          ? 0
          : Math.min(1, progress.current / progress.target),
    };
  });

export interface ProgressSummary {
  discoveredCount: number;
  totalSpecies: number;
  visitedZoneCount: number;
  totalZones: number;
  completedQuizCount: number;
  totalQuizzes: number;
  collectedFactCount: number;
  totalFacts: number;
  creaturePercent: number;
  zonePercent: number;
  quizPercent: number;
  factPercent: number;
  overallPercent: number;
  achievementsUnlocked: number;
  totalAchievements: number;
}

export const getProgressSummary = (input: ProgressInput): ProgressSummary => {
  const discoveredCount = input.discoveredCreatureIds.length;
  const totalSpecies = CREATURES.length;
  const visitedZoneCount = input.visitedZoneIds.length;
  const totalZones = OCEAN_ZONES.length;
  const completedQuizCount = QUIZZES.filter(
    (quiz) => input.quizResults[quiz.id],
  ).length;
  const totalQuizzes = QUIZZES.length;
  const collectedFactCount = input.collectedFactIds.length;
  const totalFacts = SCIENTIFIC_FACTS.length;
  const context = buildAchievementContext(input);
  const achievementsUnlocked = ACHIEVEMENTS.filter(
    (achievement) =>
      input.unlockedAchievementIds.includes(achievement.id) ||
      achievement.isUnlocked(context),
  ).length;

  const creaturePercent = totalSpecies ? discoveredCount / totalSpecies : 0;
  const zonePercent = totalZones ? visitedZoneCount / totalZones : 0;
  const quizPercent = totalQuizzes ? completedQuizCount / totalQuizzes : 0;
  const factPercent = totalFacts ? collectedFactCount / totalFacts : 0;

  return {
    discoveredCount,
    totalSpecies,
    visitedZoneCount,
    totalZones,
    completedQuizCount,
    totalQuizzes,
    collectedFactCount,
    totalFacts,
    creaturePercent,
    zonePercent,
    quizPercent,
    factPercent,
    overallPercent: Math.round(
      (creaturePercent * 0.45 +
        zonePercent * 0.25 +
        quizPercent * 0.2 +
        factPercent * 0.1) *
        100,
    ),
    achievementsUnlocked,
    totalAchievements: ACHIEVEMENTS.length,
  };
};

export const getZoneCollection = (
  zoneId: ZoneId,
  discoveredIds: string[],
) => {
  const creatures = getCreaturesByZone(zoneId);
  const discovered = creatures.filter((creature) =>
    discoveredIds.includes(creature.id),
  );
  return {
    creatures,
    discovered,
    count: discovered.length,
    total: creatures.length,
    percent: creatures.length ? Math.round((discovered.length / creatures.length) * 100) : 0,
  };
};

export const getQuizStats = (quizId: string, results: Record<string, QuizResult>) => {
  const result = results[quizId];
  return {
    completed: Boolean(result),
    bestScore: result?.bestScore ?? 0,
    total: result?.total ?? 0,
    attempts: result?.attempts ?? 0,
    percent:
      result && result.total > 0
        ? Math.round((result.bestScore / result.total) * 100)
        : 0,
  };
};

import { describe, expect, it } from "vitest";
import { ACHIEVEMENTS } from "@/data/achievements";
import { CREATURES } from "@/data/creatures";
import { OCEAN_ZONES } from "@/data/oceanZones";
import { QUIZZES } from "@/data/quizQuestions";
import { SCIENTIFIC_FACTS } from "@/data/scientificFacts";
import {
  buildAchievementContext,
  getAchievementStatuses,
  getProgressSummary,
  getQuizStats,
  getZoneCollection,
  type ProgressInput,
} from "@/lib/progress";

const emptyInput: ProgressInput = {
  discoveredCreatureIds: [],
  visitedZoneIds: [],
  collectedFactIds: [],
  unlockedAchievementIds: [],
  quizResults: {},
  maxDepth: 0,
  totalDives: 0,
  xp: 0,
};

const completeInput: ProgressInput = {
  discoveredCreatureIds: CREATURES.map((creature) => creature.id),
  visitedZoneIds: OCEAN_ZONES.map((zone) => zone.id),
  collectedFactIds: SCIENTIFIC_FACTS.map((fact) => fact.id),
  unlockedAchievementIds: [],
  quizResults: Object.fromEntries(
    QUIZZES.map((quiz) => [
      quiz.id,
      {
        bestScore: quiz.questionIds.length,
        total: quiz.questionIds.length,
        attempts: 1,
        lastCompletedAt: "2026-01-01T00:00:00.000Z",
      },
    ]),
  ),
  maxDepth: 10_935,
  totalDives: 1,
  xp: 4_000,
};

describe("progress summary", () => {
  it("returns an empty but valid progress state", () => {
    const summary = getProgressSummary(emptyInput);
    expect(summary.discoveredCount).toBe(0);
    expect(summary.totalSpecies).toBe(CREATURES.length);
    expect(summary.visitedZoneCount).toBe(0);
    expect(summary.completedQuizCount).toBe(0);
    expect(summary.collectedFactCount).toBe(0);
    expect(summary.overallPercent).toBe(0);
    expect(summary.achievementsUnlocked).toBe(0);
  });

  it("reaches 100 percent and unlocks every achievement when all content is complete", () => {
    const summary = getProgressSummary(completeInput);
    expect(summary.overallPercent).toBe(100);
    expect(summary.discoveredCount).toBe(CREATURES.length);
    expect(summary.visitedZoneCount).toBe(OCEAN_ZONES.length);
    expect(summary.completedQuizCount).toBe(QUIZZES.length);
    expect(summary.collectedFactCount).toBe(SCIENTIFIC_FACTS.length);
    expect(summary.achievementsUnlocked).toBe(ACHIEVEMENTS.length);

    const context = buildAchievementContext(completeInput);
    const statuses = getAchievementStatuses(context, []);
    expect(statuses).toHaveLength(ACHIEVEMENTS.length);
    expect(statuses.every((status) => status.unlocked)).toBe(true);
    expect(statuses.every((status) => status.fraction === 1)).toBe(true);
  });

  it("retains stored achievements even when derived context is incomplete", () => {
    const context = buildAchievementContext(emptyInput);
    const statuses = getAchievementStatuses(context, ["ocean-expert"]);
    const expert = statuses.find(
      (status) => status.achievement.id === "ocean-expert",
    );
    expect(expert?.unlocked).toBe(true);
    expect(statuses.filter((status) => status.unlocked)).toHaveLength(1);
  });

  it("computes weighted overall progress rather than a raw item count", () => {
    const summary = getProgressSummary({
      ...emptyInput,
      discoveredCreatureIds: CREATURES.map((creature) => creature.id),
    });
    expect(summary.overallPercent).toBe(45);
    expect(summary.achievementsUnlocked).toBeGreaterThan(0);
  });
});

describe("zone and quiz collections", () => {
  it("reports complete zone collections", () => {
    const collection = getZoneCollection(
      "sunlight",
      CREATURES.map((creature) => creature.id),
    );
    expect(collection.total).toBeGreaterThan(0);
    expect(collection.count).toBe(collection.total);
    expect(collection.percent).toBe(100);
  });

  it("handles unattempted and completed quizzes", () => {
    expect(getQuizStats("beginner-sunlight", {})).toEqual({
      completed: false,
      bestScore: 0,
      total: 0,
      attempts: 0,
      percent: 0,
    });

    const completed = getQuizStats("beginner-sunlight", completeInput.quizResults);
    expect(completed.completed).toBe(true);
    expect(completed.percent).toBe(100);
    expect(completed.attempts).toBe(1);
  });
});

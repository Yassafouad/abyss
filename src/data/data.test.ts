import { describe, expect, it } from "vitest";
import { ACHIEVEMENTS } from "@/data/achievements";
import { CREATURES, CREATURE_BY_ID } from "@/data/creatures";
import { OCEAN_ZONES } from "@/data/oceanZones";
import {
  QUIZZES,
  QUIZ_QUESTIONS,
  QUESTION_BY_ID,
  getQuizQuestions,
} from "@/data/quizQuestions";
import { SCIENTIFIC_FACTS } from "@/data/scientificFacts";

describe("dataset integrity", () => {
  it("has unique IDs across every content collection", () => {
    const collections = [
      CREATURES.map((creature) => creature.id),
      OCEAN_ZONES.map((zone) => zone.id),
      QUIZZES.map((quiz) => quiz.id),
      QUIZ_QUESTIONS.map((question) => question.id),
      SCIENTIFIC_FACTS.map((fact) => fact.id),
      ACHIEVEMENTS.map((achievement) => achievement.id),
    ];

    for (const ids of collections) {
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("keeps species references and source links valid", () => {
    expect(CREATURES).toHaveLength(24);
    for (const creature of CREATURES) {
      expect(creature.slug).toBeTruthy();
      expect(creature.scientificName).toBeTruthy();
      expect(creature.depthRange.min).toBeLessThanOrEqual(creature.depthRange.max);
      expect(creature.sources.length).toBeGreaterThan(0);
      for (const source of creature.sources) {
        expect(source.url).toMatch(/^https:\/\//);
      }
      for (const relatedId of creature.related) {
        expect(CREATURE_BY_ID[relatedId], `${creature.id} → ${relatedId}`).toBeDefined();
      }
    }
  });

  it("maps every quiz question to valid species and answer keys", () => {
    expect(QUIZ_QUESTIONS).toHaveLength(15);
    expect(QUIZZES).toHaveLength(3);

    for (const quiz of QUIZZES) {
      const questions = getQuizQuestions(quiz.id);
      expect(questions).toHaveLength(5);
      expect(questions.every((question) => QUESTION_BY_ID[question.id])).toBe(true);
    }

    for (const question of QUIZ_QUESTIONS) {
      expect(question.prompt.length).toBeGreaterThan(10);
      expect(question.explanation.length).toBeGreaterThan(20);

      if (question.type === "multiple-choice") {
        expect(question.options.some((option) => option.id === question.correctOptionId)).toBe(true);
      }
      if (question.type === "identify") {
        expect(question.creatureOptions).toContain(question.correctCreatureId);
        for (const id of question.creatureOptions) {
          expect(CREATURE_BY_ID[id], `${question.id} → ${id}`).toBeDefined();
        }
      }
      if (question.type === "match") {
        expect(question.pairs.length).toBeGreaterThan(0);
        for (const pair of question.pairs) {
          expect(CREATURE_BY_ID[pair.creatureId], `${question.id} → ${pair.creatureId}`).toBeDefined();
          expect(OCEAN_ZONES.some((zone) => zone.id === pair.zoneId)).toBe(true);
        }
      }
    }
  });

  it("keeps each fact tied to a real source and, when zoned, a real zone", () => {
    expect(SCIENTIFIC_FACTS).toHaveLength(15);
    for (const fact of SCIENTIFIC_FACTS) {
      expect(fact.source.url).toMatch(/^https:\/\//);
      if (fact.zoneId) {
        expect(OCEAN_ZONES.some((zone) => zone.id === fact.zoneId)).toBe(true);
      }
    }
  });

  it("has meaningful achievement targets", () => {
    expect(ACHIEVEMENTS).toHaveLength(10);
    for (const achievement of ACHIEVEMENTS) {
      expect(achievement.isUnlocked).toBeTypeOf("function");
      expect(achievement.progress).toBeTypeOf("function");
      expect(achievement.xp).toBeGreaterThan(0);
    }
  });
});

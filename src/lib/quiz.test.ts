import { describe, expect, it } from "vitest";
import { QUESTION_BY_ID } from "@/data/quizQuestions";
import type { QuizAnswer, ZoneId } from "@/types";
import {
  createEmptyMatchAnswer,
  isAnswerComplete,
  isAnswerCorrect,
} from "@/lib/quiz";

const question = (id: string) => {
  const value = QUESTION_BY_ID[id];
  if (!value) throw new Error(`Missing test fixture question: ${id}`);
  return value;
};

describe("quiz grading", () => {
  it("grades multiple-choice answers", () => {
    const item = question("q-light-zone");
    expect(isAnswerCorrect(item, "sunlight")).toBe(true);
    expect(isAnswerCorrect(item, "twilight")).toBe(false);
    expect(isAnswerCorrect(item, undefined)).toBe(false);
  });

  it("grades true/false answers including false", () => {
    const item = question("q-turtle-reptile");
    expect(isAnswerCorrect(item, true)).toBe(true);
    expect(isAnswerCorrect(item, false)).toBe(false);

    const falseAnswer = { ...item, id: "in-memory-false", correctAnswer: false };
    expect(isAnswerCorrect(falseAnswer, false)).toBe(true);
    expect(isAnswerCorrect(falseAnswer, true)).toBe(false);
  });

  it("grades species identification answers", () => {
    const item = question("q-identify-turtle");
    expect(isAnswerCorrect(item, "green-sea-turtle")).toBe(true);
    expect(isAnswerCorrect(item, "manta-ray")).toBe(false);
  });

  it("requires every match pair to be correct", () => {
    const item = question("q-match-depth");
    if (item.type !== "match") throw new Error("Expected a match question");
    const correct: Record<string, ZoneId> = Object.fromEntries(
      item.pairs.map((pair) => [pair.creatureId, pair.zoneId]),
    );
    const wrong: Record<string, ZoneId> = { ...correct, lanternfish: "hadal" };

    expect(isAnswerCorrect(item, correct)).toBe(true);
    expect(isAnswerCorrect(item, wrong)).toBe(false);
    expect(isAnswerCorrect(item, "twilight")).toBe(false);
    expect(isAnswerCorrect(item, undefined)).toBe(false);
  });
});

describe("quiz answer completeness", () => {
  it("rejects empty match answers but accepts complete ones", () => {
    const item = question("q-match-depth");
    if (item.type !== "match") throw new Error("Expected a match question");
    const empty = createEmptyMatchAnswer(item);
    expect(Object.keys(empty)).toHaveLength(4);
    expect(isAnswerComplete(item, empty as QuizAnswer)).toBe(false);

    const complete = Object.fromEntries(
      item.pairs.map((pair) => [pair.creatureId, pair.zoneId]),
    ) as QuizAnswer;
    expect(isAnswerComplete(item, complete)).toBe(true);
  });

  it("treats single-choice answers as complete once provided", () => {
    const item = question("q-light-zone");
    expect(isAnswerComplete(item, undefined)).toBe(false);
    expect(isAnswerComplete(item, "sunlight")).toBe(true);
  });

  it("treats false as a complete true/false answer", () => {
    const item = question("q-turtle-reptile");
    expect(isAnswerComplete(item, false)).toBe(true);
  });
});

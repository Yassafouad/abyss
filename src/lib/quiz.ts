import type { QuizAnswer, QuizQuestion } from "@/types";

export const isAnswerCorrect = (
  question: QuizQuestion,
  answer: QuizAnswer | undefined,
): boolean => {
  if (answer === undefined) return false;

  switch (question.type) {
    case "multiple-choice":
      return answer === question.correctOptionId;
    case "true-false":
      return answer === question.correctAnswer;
    case "identify":
      return answer === question.correctCreatureId;
    case "match": {
      if (typeof answer !== "object" || answer === null || typeof answer === "boolean") {
        return false;
      }
      return question.pairs.every(
        (pair) => (answer as Record<string, string>)[pair.creatureId] === pair.zoneId,
      );
    }
    default:
      return false;
  }
};

export const createEmptyMatchAnswer = (question: QuizQuestion): Record<string, string> => {
  if (question.type !== "match") return {};
  return Object.fromEntries(question.pairs.map((pair) => [pair.creatureId, ""]));
};

export const isAnswerComplete = (
  question: QuizQuestion,
  answer: QuizAnswer | undefined,
): boolean => {
  if (answer === undefined) return false;
  if (question.type === "match") {
    if (typeof answer !== "object" || answer === null || typeof answer === "boolean") {
      return false;
    }
    return question.pairs.every((pair) => Boolean((answer as Record<string, string>)[pair.creatureId]));
  }
  return true;
};

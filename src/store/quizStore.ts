"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { QuizAnswer, QuizResult } from "@/types";
import { QUIZ_BY_ID, getQuizQuestions } from "@/data/quizQuestions";
import { isAnswerCorrect } from "@/lib/quiz";
import { useDiscoveryStore } from "./discoveryStore";

interface QuizSession {
  quizId: string | null;
  index: number;
  answers: Record<string, QuizAnswer>;
  revealed: boolean;
  score: number;
  finished: boolean;
  xpEarned: number;
}

interface QuizState {
  results: Record<string, QuizResult>;
  session: QuizSession;
  startQuiz: (quizId: string) => void;
  answerCurrent: (answer: QuizAnswer) => void;
  nextQuestion: () => void;
  resetSession: () => void;
  resetQuizResults: () => void;
}

const emptySession: QuizSession = {
  quizId: null,
  index: 0,
  answers: {},
  revealed: false,
  score: 0,
  finished: false,
  xpEarned: 0,
};

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      results: {},
      session: { ...emptySession },
      startQuiz: (quizId) => {
        if (!QUIZ_BY_ID[quizId]) return;
        set({
          session: {
            ...emptySession,
            quizId,
          },
        });
      },
      answerCurrent: (answer) => {
        const { session } = get();
        if (!session.quizId || session.revealed || session.finished) return;
        const questions = getQuizQuestions(session.quizId);
        const question = questions[session.index];
        if (!question) return;
        const correct = isAnswerCorrect(question, answer);
        set({
          session: {
            ...session,
            answers: { ...session.answers, [question.id]: answer },
            revealed: true,
            score: session.score + (correct ? 1 : 0),
          },
        });
      },
      nextQuestion: () => {
        const { session, results } = get();
        if (!session.quizId || !session.revealed) return;
        const quiz = QUIZ_BY_ID[session.quizId];
        if (!quiz) return;
        const questions = getQuizQuestions(session.quizId);
        const isLast = session.index >= questions.length - 1;

        if (!isLast) {
          set({ session: { ...session, index: session.index + 1, revealed: false } });
          return;
        }

        const previous = results[session.quizId];
        const newBest = Math.max(session.score, previous?.bestScore ?? 0);
        const previousBest = previous?.bestScore ?? 0;
        const improvement = Math.max(0, newBest - previousBest);
        const perfectBonus =
          newBest === questions.length && previousBest < questions.length ? 50 : 0;
        const xpEarned = improvement * quiz.xpPerCorrect + perfectBonus;
        const updated: QuizResult = {
          bestScore: newBest,
          total: questions.length,
          attempts: (previous?.attempts ?? 0) + 1,
          lastCompletedAt: new Date().toISOString(),
        };

        set({
          results: { ...results, [session.quizId]: updated },
          session: {
            ...session,
            finished: true,
            xpEarned,
            score: session.score,
          },
        });

        if (xpEarned > 0) {
          useDiscoveryStore.getState().addXp(xpEarned);
        }
      },
      resetSession: () => set({ session: { ...emptySession } }),
      resetQuizResults: () =>
        set({ results: {}, session: { ...emptySession } }),
    }),
    {
      name: "abyss-quiz-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ results: state.results }),
    },
  ),
);

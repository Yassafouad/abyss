"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import type { Quiz, QuizAnswer, QuizQuestion, QuizResult } from "@/types";
import { isAnswerCorrect } from "@/lib/quiz";
import { answerSummary } from "@/components/quizzes/QuizQuestionCard";

export function QuizResults({
  quiz,
  questions,
  answers,
  score,
  xpEarned,
  result,
  onRetry,
  onExit,
}: {
  quiz: Quiz;
  questions: QuizQuestion[];
  answers: Record<string, QuizAnswer>;
  score: number;
  xpEarned: number;
  result: QuizResult | undefined;
  onRetry: () => void;
  onExit: () => void;
}) {
  const total = questions.length;
  const percent = total ? Math.round((score / total) * 100) : 0;
  const perfect = total > 0 && score === total;
  const bestScore = result?.bestScore ?? score;
  const improvement = Math.max(0, bestScore - (result?.total === total ? score : 0));

  const headline = perfect
    ? "Every answer held."
    : percent >= 80
      ? "Strong field notes."
      : percent >= 50
        ? "A useful first pass."
        : "The deep rewards a second look.";

  return (
    <div className="mx-auto w-[min(100%-2rem,1100px)] pb-24 pt-28 sm:pt-36">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="eyebrow">Challenge complete · {quiz.title}</p>
          <h1 className="display-title mt-4 text-[clamp(2.9rem,6vw,5.4rem)] text-foam">
            {perfect ? "Perfect" : "Results"}
            <span className="italic text-aqua/70">.</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-mist/40 transition-colors hover:text-foam"
        >
          <ArrowLeft size={11} />
          All challenges
        </button>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#04131b]/75 p-6 sm:p-8">
          <span
            className="absolute right-0 top-0 h-48 w-48 opacity-30 blur-3xl"
            style={{
              background: `radial-gradient(circle, ${quiz.accent}, transparent 70%)`,
            }}
            aria-hidden="true"
          />
          <div className="relative flex items-center justify-between gap-5">
            <div>
              <p className="micro-label">Your score</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="data-value text-6xl leading-none text-foam sm:text-7xl">
                  {score}
                </span>
                <span className="font-mono text-sm text-mist/35">/ {total}</span>
              </p>
            </div>
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(${quiz.accent} ${percent * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
              }}
              aria-hidden="true"
            >
              <span className="flex h-[86px] w-[86px] items-center justify-center rounded-full bg-[#04131b]">
                <span className="data-value text-lg text-foam">{percent}%</span>
              </span>
            </div>
          </div>

          <h2 className="relative mt-8 font-display text-3xl font-light leading-tight text-foam">
            {headline}
          </h2>
          <p className="relative mt-2 text-xs leading-relaxed text-mist/55">
            {perfect
              ? "You matched every answer and earned the one-time perfect-score bonus."
              : "Each question has an explanation below. Use it as a field note, then retry when you are ready."}
          </p>

          <div className="relative mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07]">
            <div className="bg-[#061722] px-4 py-3.5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-mist/30">
                Personal best
              </p>
              <p className="data-value mt-1.5 text-sm text-foam/85">
                {bestScore} / {total}
              </p>
            </div>
            <div className="bg-[#061722] px-4 py-3.5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-mist/30">
                Attempt
              </p>
              <p className="data-value mt-1.5 text-sm text-foam/85">
                {result?.attempts ?? 1}
              </p>
            </div>
          </div>

          <div className="relative mt-4 flex items-center justify-between gap-4 rounded-xl border border-aqua/20 bg-aqua/[0.04] px-4 py-3">
            <span className="inline-flex items-center gap-2 text-[11px] text-mist/60">
              <Sparkles size={13} className="text-aqua/80" />
              {xpEarned > 0 ? "XP earned this attempt" : "No new XP this time"}
            </span>
            <span className="data-value text-sm text-aqua">
              {xpEarned > 0 ? `+${xpEarned}` : "—"}
            </span>
          </div>
          {xpEarned === 0 ? (
            <p className="relative mt-2 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-mist/25">
              XP is awarded only when you improve your best score, so repeated
              attempts do not inflate your rank.
            </p>
          ) : null}
          {!perfect && improvement === 0 ? (
            <p className="relative mt-2 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-mist/25">
              Your recorded best remains {bestScore} / {total}.
            </p>
          ) : null}

          <div className="relative mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={onRetry} className="btn-primary">
              <RotateCcw size={12} />
              Try again
            </button>
            <button type="button" onClick={onExit} className="btn-quiet">
              All challenges
              <ArrowRight size={11} />
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-white/[0.08] bg-[#04131b]/60 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Answer review</p>
              <h2 className="mt-2 font-display text-2xl font-light text-foam">
                What the questions were testing.
              </h2>
            </div>
            <Trophy size={18} className="shrink-0 text-mist/25" />
          </div>

          <ol className="mt-5 space-y-3">
            {questions.map((question, index) => {
              const correct = isAnswerCorrect(question, answers[question.id]);
              return (
                <li
                  key={question.id}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-4"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={
                        correct
                          ? "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-aqua/15 text-aqua"
                          : "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-400/10 text-rose-200/80"
                      }
                    >
                      {correct ? <Check size={11} /> : <X size={11} />}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium leading-relaxed text-foam/80">
                        {String(index + 1).padStart(2, "0")} · {question.prompt}
                      </p>
                      {!correct ? (
                        <p className="mt-2 text-[10px] leading-relaxed text-aqua/65">
                          Correct: {answerSummary(question)}
                        </p>
                      ) : null}
                      <p className="mt-2 text-[10px] leading-relaxed text-mist/40">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <p className="mt-5 border-t border-white/[0.07] pt-4 font-mono text-[9.5px] leading-relaxed tracking-[0.08em] text-mist/25">
            Explanations are concise summaries. Depth boundaries and taxonomic
            details can vary among authorities; consult the cited sources for
            primary literature.
          </p>
        </section>
      </div>
    </div>
  );
}

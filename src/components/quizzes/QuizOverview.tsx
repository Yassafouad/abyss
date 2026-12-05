"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Compass,
  Lightbulb,
  RotateCcw,
  Trophy,
} from "lucide-react";
import type { QuizResult } from "@/types";
import { QUIZZES, getQuizQuestions } from "@/data/quizQuestions";
import { useQuizStore } from "@/store/quizStore";
import { cn } from "@/lib/format";

const LEVEL_ACCENTS: Record<string, string> = {
  Beginner: "#78f4db",
  Intermediate: "#67d5e6",
  Advanced: "#b9a6ff",
};

function QuizCard({
  quiz,
  result,
  onStart,
}: {
  quiz: (typeof QUIZZES)[number];
  result?: QuizResult;
  onStart: (quizId: string) => void;
}) {
  const questions = getQuizQuestions(quiz.id);
  const percent = result
    ? Math.round((result.bestScore / Math.max(1, result.total)) * 100)
    : 0;
  const completed = Boolean(result);
  const accent = LEVEL_ACCENTS[quiz.level] ?? quiz.accent;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04131b]/75 p-5 transition-colors hover:border-white/[0.16] sm:p-6">
      <span
        className="absolute right-0 top-0 h-36 w-36 opacity-25 blur-3xl"
        style={{
          background: `radial-gradient(circle, ${accent}, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-4">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-full border"
          style={{
            borderColor: `${accent}44`,
            backgroundColor: `${accent}12`,
            color: accent,
          }}
        >
          {quiz.level === "Advanced" ? (
            <Compass size={17} strokeWidth={1.3} />
          ) : (
            <Trophy size={17} strokeWidth={1.3} />
          )}
        </span>
        <span className="rounded-full border border-white/10 bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mist/45">
          {quiz.level}
        </span>
      </div>

      <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.19em] text-mist/35">
        {quiz.subtitle}
      </p>
      <h2 className="mt-2 font-display text-3xl font-light leading-tight text-foam">
        {quiz.title}
      </h2>
      <p className="mt-3 text-xs leading-relaxed text-mist/55">
        {quiz.description}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07]">
        <div className="bg-[#061722] px-3.5 py-3">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-mist/30">
            Questions
          </p>
          <p className="data-value mt-1.5 text-sm text-foam/85">
            {questions.length}
          </p>
        </div>
        <div className="bg-[#061722] px-3.5 py-3">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-mist/30">
            XP / correct
          </p>
          <p className="data-value mt-1.5 text-sm text-foam/85">
            {quiz.xpPerCorrect}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-mist/35">
            {completed ? "Personal best" : "Not yet attempted"}
          </p>
          {completed ? (
            <p className="data-value text-[10px] text-aqua/80">
              {result?.bestScore} / {result?.total}
            </p>
          ) : (
            <span className="h-1 w-1 rounded-full bg-mist/30" />
          )}
        </div>
        <div className="mt-2 h-px overflow-hidden bg-white/[0.09]">
          <div
            className="h-full transition-[width] duration-500"
            style={{
              width: `${completed ? percent : 0}%`,
              backgroundColor: accent,
            }}
          />
        </div>
        {completed ? (
          <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-mist/25">
            {percent}% · {result?.attempts}{" "}
            {result?.attempts === 1 ? "attempt" : "attempts"}
          </p>
        ) : (
          <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-mist/25">
            Explanations after every answer
          </p>
        )}
      </div>

      <div className="mt-auto flex items-center gap-3 pt-6">
        <button
          type="button"
          onClick={() => onStart(quiz.id)}
          className="btn-primary flex-1 !py-2.5"
        >
          {completed ? (
            <>
              <RotateCcw size={12} />
              Beat your best
            </>
          ) : (
            <>
              Start challenge
              <ArrowRight size={12} />
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function QuizOverview({ onStart }: { onStart: (quizId: string) => void }) {
  const results = useQuizStore((state) => state.results);
  const completedCount = QUIZZES.filter((quiz) => results[quiz.id]).length;

  return (
    <>
      <section className="grid gap-8 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="eyebrow">Field challenges</p>
          <h2 className="display-title mt-4 text-[clamp(2.4rem,4.6vw,4rem)] text-foam">
            Test what you
            <br />
            <span className="italic text-mist/55">carry back.</span>
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-mist/60">
            Fifteen questions across three expeditions. Every answer reveals an
            explanation, so a wrong answer still takes you somewhere useful.
          </p>
          <p className="mt-4 max-w-lg text-[11px] leading-relaxed text-mist/40">
            Questions cover established ocean-zone conventions, pressure
            physics, bioluminescence, migration and known adaptations. They are
            written for this experience and reference the sources in the field
            guide and science pages.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <p className="micro-label">Expeditions completed</p>
            <p className="mt-4 font-display text-5xl font-light text-foam">
              {completedCount}
              <span className="ml-1 font-sans text-sm text-mist/35">
                / {QUIZZES.length}
              </span>
            </p>
            <div className="mt-4 h-px overflow-hidden bg-white/[0.09]">
              <div
                className="h-full bg-aqua transition-[width] duration-500"
                style={{ width: `${(completedCount / QUIZZES.length) * 100}%` }}
              />
            </div>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
            <p className="micro-label">How XP works</p>
            <p className="mt-3 text-[11px] leading-relaxed text-mist/55">
              XP is awarded for improving your personal best, with a one-time
              bonus for a perfect score.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-aqua/60">
              <Lightbulb size={10} />
              No repeat farming
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-14 sm:py-20">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Choose a challenge</p>
            <h2 className="display-title mt-3 text-[clamp(2.3rem,4.2vw,3.8rem)] text-foam">
              Three levels. One ocean.
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-mist/30">
            <span className="inline-flex items-center gap-1.5">
              <Check size={9} /> Instant explanation
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check size={9} /> Local progress
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check size={9} /> Retry anytime
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {QUIZZES.map((quiz) => (
            <QuizCard
              key={quiz.id}
              quiz={quiz}
              result={results[quiz.id]}
              onStart={onStart}
            />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-aqua/15 bg-aqua/[0.03] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <p className="font-display text-2xl font-light text-foam">
              Want the background first?
            </p>
            <p className="mt-1 text-[11px] text-mist/45">
              Read the sourced briefs behind the questions in the field guide and
              ocean science section.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/science" className="btn-quiet">
              Ocean science
            </Link>
            <Link href="/encyclopedia" className="btn-quiet">
              Field guide
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

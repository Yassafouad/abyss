"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  FlaskConical,
  Trophy,
} from "lucide-react";
import { getQuizQuestions, QUIZ_BY_ID } from "@/data/quizQuestions";
import { useQuizStore } from "@/store/quizStore";
import { useProgress } from "@/hooks/useProgress";
import { PageHeader } from "@/components/layout/PageHeader";
import { QuizOverview } from "@/components/quizzes/QuizOverview";
import { QuizQuestionCard } from "@/components/quizzes/QuizQuestionCard";
import { QuizResults } from "@/components/quizzes/QuizResults";

export function QuizArena() {
  const session = useQuizStore((state) => state.session);
  const results = useQuizStore((state) => state.results);
  const startQuiz = useQuizStore((state) => state.startQuiz);
  const answerCurrent = useQuizStore((state) => state.answerCurrent);
  const nextQuestion = useQuizStore((state) => state.nextQuestion);
  const resetSession = useQuizStore((state) => state.resetSession);
  const { summary, xp } = useProgress();

  const activeQuiz = session.quizId ? QUIZ_BY_ID[session.quizId] : undefined;

  if (activeQuiz) {
    const questions = getQuizQuestions(activeQuiz.id);

    if (session.finished) {
      return (
        <QuizResults
          quiz={activeQuiz}
          questions={questions}
          answers={session.answers}
          score={session.score}
          xpEarned={session.xpEarned}
          result={results[activeQuiz.id]}
          onRetry={() => startQuiz(activeQuiz.id)}
          onExit={resetSession}
        />
      );
    }

    const question = questions[session.index];
    if (!question) {
      return (
        <div className="mx-auto w-[min(100%-2rem,760px)] pb-24 pt-32">
          <p className="eyebrow">Challenge unavailable</p>
          <h1 className="display-title mt-4 text-4xl text-foam">
            This session could not be restored.
          </h1>
          <button type="button" onClick={resetSession} className="btn-primary mt-6">
            Return to challenges
            <ArrowLeft size={12} />
          </button>
        </div>
      );
    }

    const isLast = session.index >= questions.length - 1;
    const result = results[activeQuiz.id];
    const percent = Math.round(
      (session.score / Math.max(1, questions.length)) * 100,
    );

    return (
      <div className="mx-auto w-[min(100%-2rem,1180px)] pb-24 pt-28 sm:pt-36">
        <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.19em] text-aqua/65">
                {activeQuiz.level} challenge
              </span>
              <span className="h-1 w-1 rounded-full bg-mist/25" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mist/30">
                {activeQuiz.subtitle}
              </span>
            </div>
            <h1 className="display-title mt-3 text-[clamp(2.4rem,5vw,4rem)] text-foam">
              {activeQuiz.title}
              <span className="italic text-aqua/60">.</span>
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="text-right">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-mist/30">
                Running score
              </p>
              <p className="data-value mt-1 text-sm text-foam/80">
                {session.score} / {questions.length}
              </p>
            </div>
            <button
              type="button"
              onClick={resetSession}
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-mist/35 transition-colors hover:text-foam"
            >
              <ArrowLeft size={10} />
              Leave
            </button>
          </div>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_270px] lg:items-start">
          <QuizQuestionCard
            key={`${activeQuiz.id}-${question.id}`}
            question={question}
            answer={session.answers[question.id]}
            index={session.index}
            total={questions.length}
            revealed={session.revealed}
            onAnswer={answerCurrent}
            onNext={nextQuestion}
            isLast={isLast}
          />

          <aside className="space-y-4 lg:sticky lg:top-[100px]">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="micro-label">Progress</p>
                <span className="data-value text-[10px] text-aqua/70">
                  {percent}%
                </span>
              </div>
              <div className="mt-3 h-px overflow-hidden bg-white/[0.09]">
                <div
                  className="h-full transition-[width] duration-500"
                  style={{
                    width: `${((session.index + (session.revealed ? 1 : 0)) / questions.length) * 100}%`,
                    backgroundColor: activeQuiz.accent,
                  }}
                />
              </div>
              <p className="mt-3 text-[10px] leading-relaxed text-mist/40">
                {session.revealed
                  ? "Explanation revealed. Read it before moving on."
                  : "Answer at your own pace. You can leave and return to this attempt."}
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
              <p className="micro-label">This expedition</p>
              <ul className="mt-3 space-y-3 text-[10px] leading-relaxed text-mist/45">
                <li className="flex items-center justify-between gap-3">
                  <span>Questions</span>
                  <span className="data-value text-foam/65">{questions.length}</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>XP per correct</span>
                  <span className="data-value text-foam/65">
                    {activeQuiz.xpPerCorrect}
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <span>Personal best</span>
                  <span className="data-value text-foam/65">
                    {result ? `${result.bestScore} / ${result.total}` : "—"}
                  </span>
                </li>
              </ul>
              <p className="mt-4 border-t border-white/[0.07] pt-3 font-mono text-[9.5px] leading-relaxed tracking-[0.07em] text-mist/25">
                XP is awarded for improving your personal best. Perfect scores
                receive a one-time bonus.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
              <p className="micro-label">Use the field guide</p>
              <p className="mt-2 text-[10px] leading-relaxed text-mist/40">
                Every species entry cites its taxonomy, conservation status and
                depth range. The science page explains the physical models.
              </p>
              <div className="mt-4 flex flex-col items-start gap-2">
                <Link
                  href="/encyclopedia"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-aqua/60 transition-colors hover:text-aqua"
                >
                  <BookOpen size={10} />
                  Open field guide
                  <ArrowUpRight size={9} />
                </Link>
                <Link
                  href="/science"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mist/40 transition-colors hover:text-foam"
                >
                  <FlaskConical size={10} />
                  Read the science
                  <ArrowUpRight size={9} />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-mist/25">
            <Compass size={9} />
            Field challenge · local progress
          </p>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-mist/25">
            {session.revealed ? "Reviewing" : "In progress"} · {xp} XP total
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        eyebrow="Field challenges · 3 expeditions"
        title="How well do you"
        italic="know the deep?"
        description="Three short quizzes on ocean zones, pressure, bioluminescence, migration and adaptation. Every answer opens into an explanation — and your progress stays on this device."
        aside={
          <div className="glass-soft w-full rounded-2xl p-5 lg:w-[300px]">
            <p className="micro-label">Challenge record</p>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="data-value text-4xl text-foam">
                {summary.completedQuizCount}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist/35">
                / {summary.totalQuizzes} completed
              </span>
            </p>
            <div className="mt-3 h-px overflow-hidden bg-white/[0.09]">
              <div
                className="h-full bg-aqua"
                style={{
                  width: `${(summary.completedQuizCount / summary.totalQuizzes) * 100}%`,
                }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-mist/35">
                Expedition XP
              </span>
              <span className="data-value inline-flex items-center gap-1.5 text-[10px] text-aqua/80">
                <Trophy size={10} />
                {xp}
              </span>
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.15em] text-mist/35">
          <span>15 questions</span>
          <span>Instant explanations</span>
          <span>Local progress only</span>
        </div>
      </PageHeader>

      <div className="mx-auto w-[min(100%-2rem,1380px)] pb-24">
        <QuizOverview onStart={startQuiz} />
      </div>
    </>
  );
}

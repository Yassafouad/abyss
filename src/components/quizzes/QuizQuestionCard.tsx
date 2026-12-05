"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CircleHelp,
  X,
  XCircle,
} from "lucide-react";
import type { QuizAnswer, QuizQuestion, ZoneId } from "@/types";
import { CREATURE_BY_ID } from "@/data/creatures";
import { OCEAN_ZONES, ZONE_BY_ID } from "@/data/oceanZones";
import {
  createEmptyMatchAnswer,
  isAnswerComplete,
  isAnswerCorrect,
} from "@/lib/quiz";
import { CreatureGlyph } from "@/components/creatures/CreatureGlyph";
import { cn } from "@/lib/format";

const TYPE_LABEL: Record<QuizQuestion["type"], string> = {
  "multiple-choice": "Multiple choice",
  "true-false": "True or false",
  identify: "Identify the species",
  match: "Match the zone",
};

export function answerSummary(question: QuizQuestion): string {
  switch (question.type) {
    case "multiple-choice": {
      const option = question.options.find(
        (item) => item.id === question.correctOptionId,
      );
      return option?.text ?? "—";
    }
    case "true-false":
      return question.correctAnswer ? "True" : "False";
    case "identify": {
      const creature = CREATURE_BY_ID[question.correctCreatureId];
      return creature?.commonName ?? "—";
    }
    case "match":
      return question.pairs
        .map((pair) => {
          const creature = CREATURE_BY_ID[pair.creatureId];
          const zone = ZONE_BY_ID[pair.zoneId];
          return `${creature?.commonName ?? pair.creatureId} → ${zone?.name ?? pair.zoneId}`;
        })
        .join(" · ");
    default:
      return "—";
  }
}

function ChoiceButton({
  children,
  shortcut,
  selected,
  correctOption,
  wrong,
  disabled,
  onClick,
  className,
}: {
  children: React.ReactNode;
  shortcut?: string;
  selected: boolean;
  correctOption: boolean;
  wrong: boolean;
  disabled: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "group relative flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-colors",
        "disabled:cursor-default",
        selected && !correctOption && !wrong
          ? "border-aqua/45 bg-aqua/[0.07]"
          : "border-white/[0.09] bg-white/[0.018]",
        !disabled && "hover:border-white/20 hover:bg-white/[0.04]",
        correctOption && "border-aqua/50 bg-aqua/[0.09]",
        wrong && "border-rose-300/40 bg-rose-400/[0.06]",
        className,
      )}
    >
      {shortcut ? (
        <span
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[8px] uppercase",
            selected || correctOption
              ? "border-aqua/35 bg-aqua/10 text-aqua"
              : "border-white/10 text-mist/35",
            wrong && "border-rose-300/30 bg-rose-400/[0.08] text-rose-100/80",
          )}
        >
          {correctOption ? <Check size={11} /> : wrong ? <X size={11} /> : shortcut}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 text-xs leading-relaxed text-mist/70">
        {children}
      </span>
      {correctOption ? (
        <CheckCircle2 size={15} className="shrink-0 text-aqua" aria-hidden="true" />
      ) : wrong ? (
        <XCircle size={15} className="shrink-0 text-rose-300" aria-hidden="true" />
      ) : null}
    </button>
  );
}

export function QuizQuestionCard({
  question,
  answer,
  index,
  total,
  revealed,
  onAnswer,
  onNext,
  isLast,
}: {
  question: QuizQuestion;
  answer: QuizAnswer | undefined;
  index: number;
  total: number;
  revealed: boolean;
  onAnswer: (answer: QuizAnswer) => void;
  onNext: () => void;
  isLast: boolean;
}) {
  const [selection, setSelection] = useState<string | boolean | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>(() =>
    question.type === "match" ? createEmptyMatchAnswer(question) : {},
  );

  const draft: QuizAnswer | undefined =
    question.type === "match"
      ? (matches as QuizAnswer)
      : selection === null
        ? undefined
        : selection;
  const complete = isAnswerComplete(question, draft);
  const submitted = revealed ? answer : draft;
  const correct = revealed ? isAnswerCorrect(question, answer) : false;
  const matchValues = (
    revealed && submitted && typeof submitted === "object"
      ? submitted
      : matches
  ) as Record<string, string>;

  const choose = (value: string | boolean) => {
    if (revealed) return;
    setSelection(value);
  };

  const chooseZone = (creatureId: string, zoneId: string) => {
    if (revealed) return;
    setMatches((current) => ({ ...current, [creatureId]: zoneId }));
  };

  const submit = () => {
    if (revealed || draft === undefined) return;
    onAnswer(draft);
  };

  const selectedValue = (value: string | boolean) =>
    submitted === value || selection === value;

  return (
    <section
      className="glass overflow-hidden rounded-2xl"
      aria-labelledby={`question-${question.id}`}
    >
      <div className="border-b border-white/[0.07] px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-aqua/25 bg-aqua/[0.06] font-mono text-[8px] text-aqua/80">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-[7px] uppercase tracking-[0.17em] text-mist/35">
              {TYPE_LABEL[question.type]} · {question.difficulty}
            </span>
          </div>
          <span className="font-mono text-[7px] uppercase tracking-[0.15em] text-mist/30">
            {index + 1} / {total}
          </span>
        </div>
        <div className="mt-4 flex gap-1" aria-hidden="true">
          {Array.from({ length: total }).map((_, step) => (
            <span
              key={step}
              className={cn(
                "h-0.5 flex-1 rounded-full",
                step < index
                  ? "bg-aqua/55"
                  : step === index
                    ? "bg-aqua"
                    : "bg-white/10",
              )}
            />
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <h2
          id={`question-${question.id}`}
          className="font-display text-[clamp(1.65rem,3.1vw,2.35rem)] font-light leading-snug text-foam"
        >
          {question.prompt}
        </h2>

        <div className="mt-6">
          {question.type === "multiple-choice" ? (
            <div className="space-y-2.5">
              {question.options.map((option, optionIndex) => {
                const isCorrectOption =
                  revealed && option.id === question.correctOptionId;
                const isWrong =
                  revealed &&
                  submitted === option.id &&
                  option.id !== question.correctOptionId;
                return (
                  <ChoiceButton
                    key={option.id}
                    shortcut={String.fromCharCode(65 + optionIndex)}
                    selected={selectedValue(option.id)}
                    correctOption={isCorrectOption}
                    wrong={isWrong}
                    disabled={revealed}
                    onClick={() => choose(option.id)}
                  >
                    {option.text}
                  </ChoiceButton>
                );
              })}
            </div>
          ) : null}

          {question.type === "true-false" ? (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {[
                { value: true, label: "True", caption: "The statement is correct." },
                { value: false, label: "False", caption: "The statement is incorrect." },
              ].map((option) => {
                const isCorrectOption =
                  revealed && option.value === question.correctAnswer;
                const isWrong =
                  revealed &&
                  submitted === option.value &&
                  option.value !== question.correctAnswer;
                return (
                  <ChoiceButton
                    key={option.label}
                    shortcut={option.value ? "T" : "F"}
                    selected={selectedValue(option.value)}
                    correctOption={isCorrectOption}
                    wrong={isWrong}
                    disabled={revealed}
                    onClick={() => choose(option.value)}
                  >
                    <span className="block font-display text-xl font-light text-foam/90">
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-mist/40">
                      {option.caption}
                    </span>
                  </ChoiceButton>
                );
              })}
            </div>
          ) : null}

          {question.type === "identify" ? (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {question.creatureOptions.map((creatureId) => {
                const creature = CREATURE_BY_ID[creatureId];
                if (!creature) return null;
                const isCorrectOption =
                  revealed && creatureId === question.correctCreatureId;
                const isWrong =
                  revealed &&
                  submitted === creatureId &&
                  creatureId !== question.correctCreatureId;
                return (
                  <button
                    key={creatureId}
                    type="button"
                    aria-pressed={selectedValue(creatureId)}
                    disabled={revealed}
                    onClick={() => choose(creatureId)}
                    className={cn(
                      "group overflow-hidden rounded-xl border text-left transition-colors disabled:cursor-default",
                      selectedValue(creatureId)
                        ? "border-aqua/45 bg-aqua/[0.06]"
                        : "border-white/[0.09] bg-white/[0.018]",
                      !revealed && "hover:border-white/20 hover:bg-white/[0.04]",
                      isCorrectOption && "border-aqua/50 bg-aqua/[0.09]",
                      isWrong && "border-rose-300/40 bg-rose-400/[0.06]",
                    )}
                  >
                    <span
                      className="flex h-28 items-center justify-center border-b border-white/[0.06]"
                      style={{
                        background: `radial-gradient(ellipse at 50% 85%, ${creature.accent}18, transparent 70%)`,
                      }}
                    >
                      <CreatureGlyph
                        model={creature.model}
                        accent={creature.accent}
                        className="h-full w-full max-w-[190px] p-2"
                      />
                    </span>
                    <span className="flex items-center justify-between gap-2 p-3">
                      <span>
                        <span className="block font-display text-lg font-light text-foam/90">
                          {creature.commonName}
                        </span>
                        <span className="mt-0.5 block font-display text-[11px] italic text-mist/40">
                          {creature.scientificName}
                        </span>
                      </span>
                      {isCorrectOption ? (
                        <CheckCircle2 size={15} className="shrink-0 text-aqua" />
                      ) : isWrong ? (
                        <XCircle size={15} className="shrink-0 text-rose-300" />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {question.type === "match" ? (
            <div className="space-y-2.5">
              {question.pairs.map((pair) => {
                const creature = CREATURE_BY_ID[pair.creatureId];
                if (!creature) return null;
                const value = matchValues[pair.creatureId] ?? "";
                const rowCorrect = revealed && value === pair.zoneId;
                return (
                  <div
                    key={pair.creatureId}
                    className={cn(
                      "flex flex-col gap-3 rounded-xl border p-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between",
                      revealed
                        ? rowCorrect
                          ? "border-aqua/35 bg-aqua/[0.055]"
                          : "border-rose-300/25 bg-rose-400/[0.035]"
                        : "border-white/[0.09] bg-white/[0.018]",
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      {revealed ? (
                        rowCorrect ? (
                          <Check size={13} className="shrink-0 text-aqua" />
                        ) : (
                          <X size={13} className="shrink-0 text-rose-300" />
                        )
                      ) : (
                        <CircleHelp
                          size={13}
                          className="shrink-0 text-mist/30"
                        />
                      )}
                      <div>
                        <p className="text-xs text-foam/80">
                          {creature.commonName}
                        </p>
                        <p className="mt-0.5 font-display text-[11px] italic text-mist/35">
                          {creature.scientificName}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 sm:justify-end">
                      <label className="sr-only" htmlFor={`match-${question.id}-${pair.creatureId}`}>
                        Zone for {creature.commonName}
                      </label>
                      <select
                        id={`match-${question.id}-${pair.creatureId}`}
                        value={value}
                        disabled={revealed}
                        onChange={(event) =>
                          chooseZone(pair.creatureId, event.target.value)
                        }
                        className="h-9 w-full min-w-[180px] rounded-lg border border-white/10 bg-[#061822] px-3 text-[10px] text-mist/70 outline-none transition-colors focus:border-aqua/40 disabled:opacity-70 sm:w-auto"
                      >
                        <option value="">Select a zone…</option>
                        {OCEAN_ZONES.map((zone) => (
                          <option key={zone.id} value={zone.id}>
                            {zone.name}
                          </option>
                        ))}
                      </select>
                      {revealed && !rowCorrect ? (
                        <span className="hidden font-mono text-[7px] uppercase tracking-[0.12em] text-aqua/60 md:inline">
                          {ZONE_BY_ID[pair.zoneId].name}
                        </span>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>

        {revealed ? (
          <div
            className={cn(
              "mt-6 rounded-xl border p-4 sm:p-5",
              correct
                ? "border-aqua/25 bg-aqua/[0.045]"
                : "border-amber-300/20 bg-amber-300/[0.035]",
            )}
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center gap-2">
              {correct ? (
                <CheckCircle2 size={14} className="text-aqua" />
              ) : (
                <CircleHelp size={14} className="text-amber-200/80" />
              )}
              <p
                className={cn(
                  "font-mono text-[7.5px] uppercase tracking-[0.17em]",
                  correct ? "text-aqua/80" : "text-amber-100/70",
                )}
              >
                {correct ? "Correct" : "Not quite"}
              </p>
            </div>
            {!correct ? (
              <p className="mt-3 text-[11px] leading-relaxed text-mist/60">
                <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-mist/35">
                  Correct answer
                </span>
                <span className="mt-1 block text-foam/80">
                  {answerSummary(question)}
                </span>
              </p>
            ) : null}
            <p className="mt-3 text-xs leading-relaxed text-mist/60">
              {question.explanation}
            </p>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
          <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-mist/25">
            {question.type === "match"
              ? "Assign every animal before checking"
              : "Choose one answer"}
          </p>
          {revealed ? (
            <button type="button" onClick={onNext} className="btn-primary">
              {isLast ? "See results" : "Next question"}
              <ArrowRight size={12} />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={!complete}
              className={cn(
                "btn-primary disabled:cursor-not-allowed disabled:opacity-35",
              )}
            >
              Check answer
              <Check size={12} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

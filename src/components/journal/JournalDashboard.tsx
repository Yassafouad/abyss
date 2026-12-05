"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Download,
  Gauge,
  MapPin,
  RotateCcw,
  Sparkles,
  Trophy,
  Waves,
} from "lucide-react";
import { CREATURES, CREATURE_BY_ID } from "@/data/creatures";
import { OCEAN_ZONES, ZONE_BY_ID } from "@/data/oceanZones";
import { QUIZZES } from "@/data/quizQuestions";
import { useProgress } from "@/hooks/useProgress";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { useQuizStore } from "@/store/quizStore";
import { useExplorationStore } from "@/store/explorationStore";
import { useUIStore } from "@/store/uiStore";
import { getExplorerLevel } from "@/lib/levels";
import { getQuizStats, getZoneCollection } from "@/lib/progress";
import { formatDate, formatDepth, formatNumber } from "@/lib/format";
import { PageHeader } from "@/components/layout/PageHeader";
import { CreatureGlyph } from "@/components/creatures/CreatureGlyph";
import { AchievementGallery } from "@/components/journal/AchievementGallery";
import { ReferenceLibrary } from "@/components/journal/ReferenceLibrary";

function SightingRow({ creatureId }: { creatureId: string }) {
  const creature = CREATURE_BY_ID[creatureId];
  if (!creature) return null;
  const zone = ZONE_BY_ID[creature.zoneId];
  return (
    <Link
      href={`/encyclopedia/${creature.slug}`}
      className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.015] p-2.5 transition-colors hover:border-aqua/25 hover:bg-white/[0.035]"
    >
      <span
        className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/[0.05]"
        style={{
          background: `radial-gradient(ellipse at 50% 85%, ${creature.accent}17, transparent 70%)`,
        }}
      >
        <CreatureGlyph
          model={creature.model}
          accent={creature.accent}
          className="h-full w-full p-1"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 font-mono text-[6.5px] uppercase tracking-[0.13em] text-mist/30">
          <span
            className="h-1 w-1 rounded-full"
            style={{ backgroundColor: zone.accent }}
          />
          {zone.name} · {creature.depthRange.display}
        </span>
        <span className="mt-1 block truncate font-display text-xl font-light text-foam/90">
          {creature.commonName}
        </span>
        <span className="mt-0.5 block truncate font-display text-[11px] italic text-mist/35">
          {creature.scientificName}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1">
        <span className="data-value text-[8px] text-aqua/55">
          +{creature.discoveryPoints}
        </span>
        <ArrowUpRight
          size={11}
          className="text-mist/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-aqua"
        />
      </span>
    </Link>
  );
}

export function JournalDashboard() {
  const {
    summary,
    achievementStatuses,
    discoveredCreatureIds,
    visitedZoneIds,
    quizResults,
    xp,
    maxDepth,
    totalDives,
  } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const level = getExplorerLevel(xp);
  const discoveredSpecies = CREATURES.filter((creature) =>
    discoveredCreatureIds.includes(creature.id),
  );

  const exportJournal = () => {
    const payload = {
      app: "ABYSS — Into the Unknown",
      exportedAt: new Date().toISOString(),
      storage: "local browser journal",
      xp,
      rank: level,
      progress: summary,
      maxDepthM: maxDepth,
      totalDives,
      discoveredSpecies: discoveredCreatureIds.map((id) => {
        const creature = CREATURE_BY_ID[id];
        return creature
          ? {
              id: creature.id,
              commonName: creature.commonName,
              scientificName: creature.scientificName,
              zone: creature.zoneId,
            }
          : { id };
      }),
      visitedZones: visitedZoneIds,
      quizResults,
      achievements: achievementStatuses
        .filter((status) => status.unlocked)
        .map((status) => status.achievement.name),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "abyss-field-journal.json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
  };

  const resetAll = () => {
    useDiscoveryStore.getState().resetProgress();
    useQuizStore.getState().resetQuizResults();
    useExplorationStore.getState().resetExploration();
    setConfirmReset(false);
    useUIStore.getState().pushNotification({
      title: "Field journal reset",
      message: "Species, facts, quiz records, achievements and XP have been cleared.",
      kind: "info",
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Discovery journal · Local record"
        title="Your field"
        italic="journal."
        description="A private record of what you have found and learned. Everything here is stored in this browser — no account, no cloud, no tracking."
        aside={
          <div className="glass-soft w-full rounded-2xl p-5 lg:w-[300px]">
            <div className="flex items-center justify-between gap-3">
              <p className="micro-label">Expedition rank</p>
              <span className="data-value text-[8px] text-mist/35">
                LVL {level.level}
              </span>
            </div>
            <p className="mt-3 font-display text-3xl font-light text-foam">
              {level.title}
            </p>
            <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.14em] text-mist/35">
              {xp} XP earned
            </p>
            <div className="mt-4 h-px overflow-hidden bg-white/[0.09]">
              <div
                className="h-full bg-aqua transition-[width] duration-700"
                style={{ width: `${level.progress * 100}%` }}
              />
            </div>
            <p className="mt-2 font-mono text-[6.5px] uppercase tracking-[0.12em] text-mist/25">
              {level.nextLevelXp
                ? `${level.xpToNext} XP to next rank`
                : "Maximum expedition rank"}
            </p>
          </div>
        }
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[7.5px] uppercase tracking-[0.15em] text-mist/35">
          <span>{summary.overallPercent}% overall</span>
          <span>{summary.discoveredCount} species recorded</span>
          <span>{summary.achievementsUnlocked} achievements earned</span>
        </div>
      </PageHeader>

      <div className="mx-auto w-[min(100%-2rem,1380px)] pb-24">
        <section
          aria-labelledby="overview-heading"
          className="grid gap-4 py-12 lg:grid-cols-[1.1fr_1.9fr] sm:py-16"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#04131b]/75 p-6">
            <span
              className="absolute right-0 top-0 h-44 w-44 opacity-25 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(92,242,214,0.5), transparent 70%)",
              }}
              aria-hidden="true"
            />
            <p className="eyebrow">Overall completion</p>
            <div className="relative mt-5 flex items-end justify-between gap-4">
              <p className="data-value text-[4.5rem] leading-none text-foam">
                {summary.overallPercent}
                <span className="ml-1 font-mono text-sm text-mist/30">%</span>
              </p>
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(#7fe7dc ${summary.overallPercent * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
                }}
                aria-hidden="true"
              >
                <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#04131b] text-aqua/60">
                  <Sparkles size={17} />
                </span>
              </div>
            </div>
            <h2
              id="overview-heading"
              className="relative mt-5 max-w-sm font-display text-2xl font-light leading-snug text-foam/90"
            >
              {summary.overallPercent === 0
                ? "The first line of your journal is still blank."
                : summary.overallPercent === 100
                  ? "Every section of the expedition is accounted for."
                  : "The record grows with every descent."}
            </h2>
            <p className="relative mt-2 text-[11px] leading-relaxed text-mist/40">
              Weighted across species records, zones visited, quizzes completed
              and collected references.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
            {[
              {
                label: "Species recorded",
                value: `${summary.discoveredCount}`,
                suffix: `/ ${summary.totalSpecies}`,
                icon: BookOpen,
                detail: `${Math.round(summary.creaturePercent * 100)}% of the field guide`,
              },
              {
                label: "Zones visited",
                value: `${summary.visitedZoneCount}`,
                suffix: `/ ${summary.totalZones}`,
                icon: MapPin,
                detail: "Surface to hadal trench",
              },
              {
                label: "Quizzes completed",
                value: `${summary.completedQuizCount}`,
                suffix: `/ ${summary.totalQuizzes}`,
                icon: Trophy,
                detail: "Personal bests are kept",
              },
              {
                label: "References kept",
                value: `${summary.collectedFactCount}`,
                suffix: `/ ${summary.totalFacts}`,
                icon: BookOpen,
                detail: "Curated scientific notes",
              },
              {
                label: "Deepest dive",
                value: `${formatDepth(maxDepth)}`,
                suffix: "m",
                icon: Gauge,
                detail: "Maximum depth in this browser",
              },
              {
                label: "Dives logged",
                value: `${formatNumber(totalDives)}`,
                suffix: totalDives === 1 ? "dive" : "dives",
                icon: Waves,
                detail: "Every descent counts",
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <article
                  key={stat.label}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-mist/30">
                      {stat.label}
                    </p>
                    <Icon size={11} className="text-mist/20" />
                  </div>
                  <p className="mt-3 flex items-baseline gap-1.5">
                    <span className="data-value text-2xl text-foam">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[8px] text-mist/30">
                      {stat.suffix}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[9px] leading-relaxed text-mist/30">
                    {stat.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="zones-heading"
          className="border-t border-white/[0.08] py-12 sm:py-16"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Water column</p>
              <h2
                id="zones-heading"
                className="display-title mt-3 text-[clamp(2.2rem,4vw,3.5rem)] text-foam"
              >
                Five zones. One descent.
              </h2>
            </div>
            <p className="max-w-md text-[11px] leading-relaxed text-mist/40">
              Zone visits are recorded when you begin a dive or cross a boundary
              in the 3D explorer. Species counts show records whose primary zone
              is listed here.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {OCEAN_ZONES.map((zone) => {
              const collection = getZoneCollection(zone.id, discoveredCreatureIds);
              const visited = visitedZoneIds.includes(zone.id);
              return (
                <article
                  key={zone.id}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#04131b]/65 p-4"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-px"
                    style={{ backgroundColor: `${zone.accent}66` }}
                  />
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-mist/30">
                      0{zone.index}
                    </p>
                    {visited ? (
                      <span className="inline-flex items-center gap-1 font-mono text-[6px] uppercase tracking-[0.12em] text-aqua/55">
                        <Check size={8} />
                        Visited
                      </span>
                    ) : (
                      <span className="font-mono text-[6px] uppercase tracking-[0.12em] text-mist/20">
                        Unvisited
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-light text-foam/90">
                    {zone.name.replace(" Zone", "")}
                  </h3>
                  <p className="mt-1 font-mono text-[7px] text-mist/30">
                    {zone.range}
                  </p>
                  <div className="mt-5 flex items-end justify-between gap-2">
                    <p className="data-value text-lg text-foam/80">
                      {collection.count}
                      <span className="ml-1 text-[8px] text-mist/30">
                        / {collection.total}
                      </span>
                    </p>
                    <span className="data-value text-[8px] text-mist/30">
                      {collection.percent}%
                    </span>
                  </div>
                  <div className="mt-2 h-px overflow-hidden bg-white/[0.08]">
                    <div
                      className="h-full transition-[width] duration-500"
                      style={{
                        width: `${collection.percent}%`,
                        backgroundColor: zone.accent,
                      }}
                    />
                  </div>
                  <Link
                    href={`/explorer?zone=${zone.id}`}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-[6.5px] uppercase tracking-[0.12em] text-mist/30 transition-colors hover:text-aqua"
                  >
                    Explore zone
                    <ArrowDown size={9} />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="species-heading"
          className="border-t border-white/[0.08] py-12 sm:py-16"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Recorded encounters</p>
              <h2
                id="species-heading"
                className="display-title mt-3 text-[clamp(2.2rem,4vw,3.5rem)] text-foam"
              >
                The life you have logged.
              </h2>
            </div>
            <Link
              href="/encyclopedia"
              className="group inline-flex items-center gap-2 self-start font-mono text-[7.5px] uppercase tracking-[0.14em] text-mist/40 transition-colors hover:text-foam"
            >
              Open full field guide
              <ArrowUpRight
                size={10}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {discoveredSpecies.length > 0 ? (
            <div className="mt-7 grid gap-2.5 lg:grid-cols-2">
              {discoveredSpecies.map((creature) => (
                <SightingRow key={creature.id} creatureId={creature.id} />
              ))}
            </div>
          ) : (
            <div className="mt-7 flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-6 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-mist/30">
                <Compass size={17} />
              </span>
              <p className="mt-4 font-display text-2xl font-light text-foam">
                No sightings recorded yet.
              </p>
              <p className="mt-2 max-w-sm text-[11px] leading-relaxed text-mist/40">
                Select marine life in the explorer, or use the record button on a
                field-guide entry, to begin your collection.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link href="/explorer" className="btn-primary !py-2.5">
                  Open explorer
                  <ArrowDown size={12} />
                </Link>
                <Link href="/encyclopedia" className="btn-quiet">
                  Browse species
                </Link>
              </div>
            </div>
          )}
        </section>

        <section
          aria-labelledby="quizzes-heading"
          className="border-t border-white/[0.08] py-12 sm:py-16"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Learning record</p>
              <h2
                id="quizzes-heading"
                className="display-title mt-3 text-[clamp(2.2rem,4vw,3.5rem)] text-foam"
              >
                What the questions showed.
              </h2>
            </div>
            <Link
              href="/quizzes"
              className="group inline-flex items-center gap-2 self-start font-mono text-[7.5px] uppercase tracking-[0.14em] text-mist/40 transition-colors hover:text-foam"
            >
              Take a challenge
              <ArrowUpRight
                size={10}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="mt-7 grid gap-3 lg:grid-cols-3">
            {QUIZZES.map((quiz) => {
              const quizResult = quizResults[quiz.id];
              const stats = getQuizStats(quiz.id, quizResults);
              return (
                <article
                  key={quiz.id}
                  className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.015] p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-mist/30">
                      {quiz.level}
                    </span>
                    <span className="data-value text-[8px] text-mist/30">
                      {stats.completed ? `${stats.attempts} attempted` : "—"}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-light text-foam/90">
                    {quiz.title}
                  </h3>
                  <p className="mt-1 text-[10px] leading-relaxed text-mist/35">
                    {quiz.subtitle}
                  </p>
                  <div className="mt-5 flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[6.5px] uppercase tracking-[0.13em] text-mist/25">
                      Personal best
                    </span>
                    <span className="data-value text-sm text-foam/75">
                      {stats.completed ? `${stats.percent}%` : "Not attempted"}
                    </span>
                  </div>
                  <div className="mt-2 h-px overflow-hidden bg-white/[0.08]">
                    <div
                      className="h-full"
                      style={{
                        width: `${stats.percent}%`,
                        backgroundColor: quiz.accent,
                      }}
                    />
                  </div>
                  {stats.completed && quizResult ? (
                    <p className="mt-2 font-mono text-[6px] uppercase tracking-[0.11em] text-mist/20">
                      Last completed {formatDate(quizResult.lastCompletedAt)}
                    </p>
                  ) : (
                    <p className="mt-2 font-mono text-[6px] uppercase tracking-[0.11em] text-mist/20">
                      Five questions · explanations included
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <div className="border-t border-white/[0.08] py-12 sm:py-16">
          <ReferenceLibrary />
        </div>

        <div className="border-t border-white/[0.08] py-12 sm:py-16">
          <AchievementGallery statuses={achievementStatuses} />
        </div>

        <section className="border-t border-white/[0.08] pt-8">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.015] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-mist/35">
                Local data
              </p>
              <p className="mt-2 max-w-lg text-[11px] leading-relaxed text-mist/40">
                Your journal lives only in this browser. Export a JSON copy before
                clearing site data or moving to another device.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button type="button" onClick={exportJournal} className="btn-quiet">
                <Download size={12} />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset((current) => !current)}
                className="btn-quiet !border-rose-300/20 !text-rose-100/60 hover:!border-rose-300/40 hover:!text-rose-100/90"
                aria-expanded={confirmReset}
              >
                <RotateCcw size={12} />
                Reset progress
              </button>
            </div>
          </div>

          {confirmReset ? (
            <div
              className="mt-3 flex flex-col justify-between gap-4 rounded-2xl border border-rose-300/25 bg-rose-400/[0.035] p-5 sm:flex-row sm:items-center"
              role="alert"
            >
              <div>
                <p className="text-sm text-rose-50/85">
                  Reset the entire field journal?
                </p>
                <p className="mt-1 max-w-xl text-[10px] leading-relaxed text-mist/40">
                  This removes every species record, visited zone, collected
                  reference, quiz result, achievement and XP point from this
                  browser. It cannot be undone unless you exported a copy.
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="btn-quiet"
                >
                  Keep journal
                </button>
                <button
                  type="button"
                  onClick={resetAll}
                  className="rounded-full border border-rose-300/40 bg-rose-400/10 px-4 py-2.5 font-mono text-[7px] uppercase tracking-[0.14em] text-rose-50/80 transition-colors hover:bg-rose-400/15"
                >
                  Reset everything
                </button>
              </div>
            </div>
          ) : null}

          <p className="mt-6 max-w-3xl font-mono text-[6.5px] leading-relaxed tracking-[0.08em] text-mist/20">
            Environmental readings in the explorer are mathematical models, not
            live measurements. Procedural illustrations are interpretive, not
            photographs. Progress is not linked to an account and is not
            transmitted to a server.
          </p>
        </section>
      </div>
    </>
  );
}

"use client";

import {
  Award,
  Binoculars,
  Compass,
  Crown,
  Fish,
  GraduationCap,
  Microscope,
  Moon,
  Sun,
  Telescope,
  Waves,
  type LucideIcon,
} from "lucide-react";
import type { Achievement } from "@/types";
import type { AchievementStatus } from "@/lib/progress";
import { cn } from "@/lib/format";

const ICONS: Record<Achievement["icon"], LucideIcon> = {
  compass: Compass,
  sun: Sun,
  moon: Moon,
  wave: Waves,
  binoculars: Binoculars,
  telescope: Telescope,
  microscope: Microscope,
  fish: Fish,
  graduation: GraduationCap,
  crown: Crown,
};

const TIER_STYLES: Record<
  Achievement["tier"],
  { label: string; color: string; className: string }
> = {
  bronze: {
    label: "Bronze",
    color: "#f0b785",
    className: "border-amber-200/20 bg-amber-200/[0.045] text-amber-100/70",
  },
  silver: {
    label: "Silver",
    color: "#c9dae0",
    className: "border-slate-200/20 bg-slate-200/[0.045] text-slate-100/70",
  },
  gold: {
    label: "Gold",
    color: "#f7d77a",
    className: "border-yellow-200/25 bg-yellow-200/[0.05] text-yellow-100/75",
  },
};

export function AchievementGallery({
  statuses,
}: {
  statuses: AchievementStatus[];
}) {
  const unlocked = statuses.filter((status) => status.unlocked).length;

  return (
    <section aria-labelledby="achievements-heading">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Field honours</p>
          <h2
            id="achievements-heading"
            className="display-title mt-3 text-[clamp(2.2rem,4vw,3.5rem)] text-foam"
          >
            {unlocked} of {statuses.length} earned.
          </h2>
        </div>
        <p className="max-w-sm text-[11px] leading-relaxed text-mist/40">
          Achievements are awarded automatically as you dive, record species and
          improve your quiz scores. Each one carries XP.
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {statuses.map((status) => {
          const { achievement, unlocked: isUnlocked, current, target, fraction } =
            status;
          const Icon = ICONS[achievement.icon] ?? Award;
          const tier = TIER_STYLES[achievement.tier];
          return (
            <article
              key={achievement.id}
              className={cn(
                "relative overflow-hidden rounded-2xl border p-4 transition-colors sm:p-5",
                isUnlocked
                  ? "border-white/[0.12] bg-white/[0.035]"
                  : "border-white/[0.06] bg-white/[0.012]",
              )}
            >
              {isUnlocked ? (
                <span
                  className="absolute right-0 top-0 h-24 w-24 opacity-25 blur-2xl"
                  style={{
                    background: `radial-gradient(circle, ${tier.color}, transparent 70%)`,
                  }}
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex items-start justify-between gap-3">
                <span
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border",
                    isUnlocked ? tier.className : "border-white/[0.07] text-mist/25",
                  )}
                >
                  <Icon size={16} strokeWidth={1.4} />
                </span>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em]",
                      isUnlocked ? tier.className : "border-white/[0.07] text-mist/20",
                    )}
                  >
                    {tier.label}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-mist/25">
                    +{achievement.xp} XP
                  </span>
                </div>
              </div>

              <h3
                className={cn(
                  "relative mt-4 font-display text-2xl font-light leading-tight",
                  isUnlocked ? "text-foam" : "text-mist/50",
                )}
              >
                {achievement.name}
              </h3>
              <p className="relative mt-1.5 text-[10px] leading-relaxed text-mist/40">
                {achievement.description}
              </p>

              <div className="relative mt-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.13em] text-mist/30">
                    {isUnlocked ? "Unlocked" : `${current} / ${target}`}
                  </span>
                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.13em] text-aqua/60">
                      <Award size={8} />
                      Earned
                    </span>
                  ) : (
                    <span className="data-value text-[10.5px] text-mist/30">
                      {Math.round(fraction * 100)}%
                    </span>
                  )}
                </div>
                <div className="mt-2 h-px overflow-hidden bg-white/[0.08]">
                  <div
                    className="h-full transition-[width] duration-500"
                    style={{
                      width: `${Math.max(2, fraction * 100)}%`,
                      backgroundColor: isUnlocked ? tier.color : "rgba(155,184,187,0.3)",
                    }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

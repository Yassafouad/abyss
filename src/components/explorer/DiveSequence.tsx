"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Compass, FastForward, Info, Waves } from "lucide-react";
import type { OceanZone } from "@/types";
import { getCreaturesByZone } from "@/data/creatures";
import { formatDepth } from "@/lib/format";

const INTRO_EASE = [0.22, 1, 0.36, 1] as const;

export function DiveSequence({
  mode,
  zone,
  depth,
  targetDepth,
  reducedMotion,
  onStart,
  onSkip,
}: {
  mode: "intro" | "descending" | "exploring";
  zone: OceanZone;
  depth: number;
  targetDepth: number;
  reducedMotion: boolean;
  onStart: () => void;
  onSkip: () => void;
}) {
  const species = getCreaturesByZone(zone.id);
  const progress =
    targetDepth > 0 ? Math.max(0, Math.min(1, depth / targetDepth)) : 0;

  return (
    <AnimatePresence>
      {mode === "intro" ? (
        <motion.div
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="pointer-events-auto fixed inset-0 z-30 flex items-center overflow-y-auto"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(2,7,11,0.86) 0%, rgba(2,7,11,0.62) 42%, rgba(2,7,11,0.16) 78%, transparent 100%), linear-gradient(180deg, rgba(2,7,11,0.5), transparent 30%, rgba(2,7,11,0.7) 100%)",
            }}
            aria-hidden="true"
          />
          <div className="pointer-events-auto relative mx-auto w-[min(100%-2rem,1380px)] pb-16 pt-28">
            <div className="max-w-[620px]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-aqua/25 bg-aqua/[0.05] px-3 py-1.5">
                  <span className="h-1 w-1 animate-pulse-soft rounded-full bg-aqua" />
                  <span className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-aqua/80">
                    Dive briefing · Zone {zone.index} of 5
                  </span>
                </span>
                <span className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-mist/30">
                  {zone.range}
                </span>
              </div>

              <p className="mt-8 font-mono text-[8px] uppercase tracking-[0.22em] text-mist/35">
                {zone.scientificName}
              </p>
              <h1 className="display-title mt-3 text-[clamp(3.5rem,7.5vw,7.4rem)] text-foam">
                {zone.name.replace(" Zone", "")}
                <span className="italic text-aqua/70">.</span>
              </h1>
              <p className="mt-5 max-w-lg font-display text-xl font-light italic leading-snug text-mist/65">
                {zone.tagline}
              </p>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-mist/55">
                {zone.description}
              </p>

              <div className="mt-7 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/[0.09] bg-white/[0.07]">
                {[
                  { label: "Entry depth", value: `${formatDepth(zone.entryDepth)} m` },
                  { label: "Species here", value: `${species.length}` },
                  { label: "Temperature", value: zone.modeled.temperatureC.split(" ")[0] },
                ].map((stat) => (
                  <div key={stat.label} className="bg-black/25 px-3.5 py-3 backdrop-blur-md">
                    <p className="font-mono text-[6px] uppercase tracking-[0.15em] text-mist/30">
                      {stat.label}
                    </p>
                    <p className="data-value mt-1 text-[11px] text-foam/80">{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button type="button" onClick={onStart} className="btn-primary group">
                  <Compass size={14} strokeWidth={1.5} />
                  Begin descent
                  <ArrowDown
                    size={13}
                    className="transition-transform group-hover:translate-y-0.5"
                  />
                </button>
                <button
                  type="button"
                  onClick={onSkip}
                  className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-mist/40 transition-colors hover:text-foam"
                >
                  <FastForward size={11} />
                  Skip the descent
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[7px] uppercase tracking-[0.14em] text-mist/25">
                <span className="inline-flex items-center gap-1.5">
                  <Info size={9} />
                  Drag to look around
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Waves size={9} />
                  Procedural scene · stylised
                </span>
                <span>Audio optional</span>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}

      {mode === "descending" ? (
        <motion.div
          key="descending"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-auto fixed inset-0 z-30 flex flex-col items-center justify-center overflow-hidden bg-[#01060a]/82 backdrop-blur-[2px]"
          aria-live="polite"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <span className="absolute left-1/2 top-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aqua/[0.07]" />
            <span className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aqua/[0.09]" />
            <span className="absolute left-1/2 top-1/2 h-[42vmin] w-[42vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-aqua/[0.12]" />
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-aqua/20 to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: INTRO_EASE }}
            className="relative flex flex-col items-center px-6 text-center"
          >
            <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-aqua/60">
              Descending · {zone.name}
            </p>
            <p className="data-value mt-5 text-[clamp(4.5rem,14vw,10rem)] leading-none text-foam">
              {formatDepth(depth)}
              <span className="ml-2 font-mono text-sm tracking-[0.15em] text-mist/35">m</span>
            </p>
            <p className="mt-3 font-display text-xl font-light italic text-mist/50">
              {zone.tagline}
            </p>
            <div className="mt-8 h-px w-56 overflow-hidden bg-white/10">
              <div
                className="h-full bg-aqua transition-[width] duration-150 ease-linear"
                style={{ width: `${Math.max(2, progress * 100)}%` }}
              />
            </div>
            <button
              type="button"
              onClick={onSkip}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-4 py-2 font-mono text-[7.5px] uppercase tracking-[0.16em] text-mist/60 transition-colors hover:border-white/30 hover:text-foam"
            >
              <FastForward size={11} />
              Skip to {formatDepth(targetDepth)} m
            </button>
            <p className="mt-5 font-mono text-[6.5px] uppercase tracking-[0.14em] text-mist/20">
              {reducedMotion ? "Reduced motion · shortened transition" : "Camera descending through the water column"}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

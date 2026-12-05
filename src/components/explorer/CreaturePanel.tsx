"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { CREATURE_BY_ID, getRelatedCreatures } from "@/data/creatures";
import { ZONE_BY_ID } from "@/data/oceanZones";
import { useExplorationStore } from "@/store/explorationStore";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { clearSighting } from "@/lib/sightings";
import { playInterface } from "@/lib/audio";
import { CreatureGlyph } from "@/components/creatures/CreatureGlyph";
import { ConservationBadge } from "@/components/creatures/CreatureCard";
import { formatNumber } from "@/lib/format";
import { pressureAtDepth, temperatureAtDepth } from "@/lib/science";

export function CreaturePanel() {
  const selectedId = useExplorationStore((state) => state.selectedCreatureId);
  const discoveredIds = useDiscoveryStore((state) => state.discoveredCreatureIds);
  const closeRef = useRef<HTMLButtonElement>(null);
  const creature = selectedId ? CREATURE_BY_ID[selectedId] : undefined;

  useEffect(() => {
    if (!selectedId) return;
    const timeout = window.setTimeout(() => closeRef.current?.focus(), 120);
    return () => window.clearTimeout(timeout);
  }, [selectedId]);

  const close = () => {
    playInterface();
    clearSighting();
  };

  return (
    <AnimatePresence>
      {creature ? (
        <motion.aside
          key={creature.id}
          aria-label={`Field record for ${creature.commonName}`}
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="glass fixed inset-x-3 bottom-3 top-[78px] z-40 flex flex-col overflow-hidden rounded-2xl sm:inset-x-auto sm:bottom-24 sm:right-4 sm:top-24 sm:w-[390px]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3">
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: creature.accent }}
              />
              <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-mist/40">
                Field record · {ZONE_BY_ID[creature.zoneId].name}
              </span>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="icon-button !h-8 !w-8"
              aria-label="Close field record"
            >
              <X size={13} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain scrollbar-none">
            <div
              className="relative flex h-44 items-center justify-center overflow-hidden px-8"
              style={{
                background: `radial-gradient(ellipse at 50% 88%, ${creature.accent}20, transparent 62%), linear-gradient(170deg, #071c27, #030b12)`,
              }}
            >
              <CreatureGlyph
                model={creature.model}
                accent={creature.accent}
                className="h-full w-full max-w-[280px]"
                label={`Stylised illustration of ${creature.commonName}`}
              />
              <span className="absolute left-4 top-4 font-mono text-[6.5px] uppercase tracking-[0.15em] text-mist/30">
                Procedural reconstruction · not a photograph
              </span>
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-aqua/30 bg-aqua/[0.08] px-2.5 py-1 font-mono text-[6.5px] uppercase tracking-[0.13em] text-aqua/80">
                <Check size={8} /> +{creature.discoveryPoints} XP
              </span>
            </div>

            <div className="px-5 pb-5 pt-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-3xl font-light leading-tight text-foam">
                    {creature.commonName}
                  </h2>
                  <p className="mt-1 font-display text-sm italic text-mist/50">
                    {creature.scientificName}
                  </p>
                </div>
                <ConservationBadge
                  status={creature.conservation.status}
                  verified={creature.conservation.verified}
                />
              </div>

              <p className="mt-4 text-[11.5px] leading-relaxed text-mist/65">
                {creature.summary}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.07]">
                {[
                  { label: "Depth", value: creature.depthRange.display },
                  { label: "Size", value: creature.size },
                  { label: "Diet", value: creature.diet },
                  { label: "Light here", value: ZONE_BY_ID[creature.zoneId].modeled.light },
                ].map((item) => (
                  <div key={item.label} className="bg-[#04131b] px-3 py-3">
                    <p className="font-mono text-[6.5px] uppercase tracking-[0.16em] text-mist/30">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-foam/70">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.07] bg-black/15 px-3.5 py-3">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[6.5px] uppercase tracking-[0.16em] text-mist/30">
                    Modelled conditions at depth
                  </p>
                  <span className="font-mono text-[6px] uppercase tracking-[0.13em] text-mist/20">
                    Calculated
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-5">
                  <p className="data-value text-[11px] text-foam/70">
                    {formatNumber(pressureAtDepth(creature.depthRange.max), 0)} atm
                  </p>
                  <p className="data-value text-[11px] text-foam/70">
                    {formatNumber(temperatureAtDepth(creature.depthRange.max), 1)} °C
                  </p>
                  <p className="font-mono text-[6.5px] uppercase tracking-[0.1em] text-mist/25">
                    at {creature.depthRange.max.toLocaleString("en-US")} m
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="micro-label">Field notes</p>
                <ol className="mt-3 space-y-3">
                  {creature.facts.slice(0, 3).map((fact, index) => (
                    <li key={fact} className="flex gap-3">
                      <span className="mt-0.5 font-mono text-[7px] text-mist/25">
                        0{index + 1}
                      </span>
                      <p className="text-[11px] leading-relaxed text-mist/60">{fact}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-white/[0.07] pt-4">
                {[
                  ["Phylum", creature.taxonomy.phylum],
                  ["Class", creature.taxonomy.class],
                  ["Order", creature.taxonomy.order ?? "—"],
                  ["Family", creature.taxonomy.family ?? "—"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="font-mono text-[6px] uppercase tracking-[0.15em] text-mist/25">
                      {label}
                    </p>
                    <p className="mt-0.5 text-[9.5px] text-foam/55">{value}</p>
                  </div>
                ))}
              </div>

              {creature.conservation.note ? (
                <p className="mt-4 text-[9.5px] leading-relaxed text-mist/35">
                  Conservation: {creature.conservation.note}
                </p>
              ) : null}

              <div className="mt-5">
                <p className="micro-label">Sources</p>
                <ul className="mt-2 space-y-1.5">
                  {creature.sources.slice(0, 3).map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-start gap-1.5 text-[9.5px] leading-relaxed text-mist/40 transition-colors hover:text-aqua/80"
                      >
                        <ArrowUpRight size={9} className="mt-0.5 shrink-0" />
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {getRelatedCreatures(creature).length > 0 ? (
                <div className="mt-5">
                  <p className="micro-label">Related species</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {getRelatedCreatures(creature).map((related) => (
                      <Link
                        key={related.id}
                        href={`/encyclopedia/${related.slug}`}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] text-mist/45 transition-colors hover:border-white/25 hover:text-foam"
                      >
                        {related.commonName}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              <p className="mt-5 font-mono text-[6.5px] leading-relaxed tracking-[0.06em] text-mist/25">
                {discoveredIds.includes(creature.id)
                  ? "Sighting logged to your local field journal."
                  : "Recorded from this encounter."}{" "}
                Model and illustration are stylised reconstructions based on
                published descriptions.
              </p>
            </div>
          </div>

          <div className="border-t border-white/[0.08] p-3">
            <Link
              href={`/encyclopedia/${creature.slug}`}
              className="btn-primary w-full"
              onClick={close}
            >
              Open full field entry
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

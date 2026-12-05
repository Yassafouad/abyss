"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronUp, Compass, Minus } from "lucide-react";
import { useExplorationStore } from "@/store/explorationStore";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { getCreaturesByZone } from "@/data/creatures";
import { ZONE_BY_ID } from "@/data/oceanZones";
import { recordSighting } from "@/lib/sightings";
import { cn } from "@/lib/format";

export function NearbyLife() {
  const [open, setOpen] = useState(true);
  const zone = ZONE_BY_ID[useExplorationStore((state) => state.zoneId)];
  const selectedId = useExplorationStore((state) => state.selectedCreatureId);
  const discoveredIds = useDiscoveryStore((state) => state.discoveredCreatureIds);
  const creatures = getCreaturesByZone(zone.id);
  const recorded = creatures.filter((creature) =>
    discoveredIds.includes(creature.id),
  ).length;

  return (
    <section
      aria-label="Nearby marine life"
      className="glass pointer-events-auto w-[min(100%,300px)] overflow-hidden rounded-2xl"
    >
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left"
        aria-expanded={open}
        aria-controls="nearby-life-list"
      >
        <span className="flex items-center gap-2.5">
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full border"
            style={{ borderColor: `${zone.accent}44`, color: zone.accent }}
          >
            <Compass size={11} strokeWidth={1.5} />
          </span>
          <span>
            <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-mist/35">
              Nearby life
            </span>
            <span className="mt-0.5 block font-display text-lg font-light leading-none text-foam">
              {recorded} <span className="text-mist/35">/ {creatures.length} recorded</span>
            </span>
          </span>
        </span>
        <ChevronUp
          size={13}
          className={cn("text-mist/40 transition-transform", !open && "rotate-180")}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="nearby-life-list"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.07]"
          >
            <div className="p-2">
              {creatures.map((creature) => {
                const isRecorded = discoveredIds.includes(creature.id);
                const isSelected = selectedId === creature.id;
                return (
                  <button
                    key={creature.id}
                    type="button"
                    onClick={() => recordSighting(creature.id)}
                    className={cn(
                      "group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors",
                      isSelected ? "bg-white/[0.07]" : "hover:bg-white/[0.04]",
                    )}
                    aria-pressed={isSelected}
                  >
                    <span
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                      style={{
                        borderColor: isRecorded ? `${creature.accent}66` : "rgba(255,255,255,0.1)",
                        backgroundColor: isRecorded ? `${creature.accent}12` : "transparent",
                        color: creature.accent,
                      }}
                    >
                      {isRecorded ? <Check size={9} /> : <Minus size={8} opacity={0.4} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block truncate text-[11px] leading-tight transition-colors",
                          isSelected ? "text-foam" : "text-mist/65 group-hover:text-foam",
                        )}
                      >
                        {creature.commonName}
                      </span>
                      <span className="mt-0.5 block truncate font-display text-[10px] italic text-mist/30">
                        {creature.scientificName}
                      </span>
                    </span>
                    <span className="font-mono text-[6.5px] tracking-[0.04em] text-mist/25">
                      {creature.depthRange.display.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="border-t border-white/[0.06] px-3.5 py-2.5">
              <p className="font-mono text-[6.5px] uppercase tracking-[0.13em] text-mist/30">
                Select to log · click 3D animals too
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

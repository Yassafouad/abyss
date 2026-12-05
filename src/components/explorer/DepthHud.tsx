"use client";

import { Info } from "lucide-react";
import { useExplorationStore } from "@/store/explorationStore";
import { ZONE_BY_ID, getZoneProgress } from "@/data/oceanZones";
import { pressureAtDepth, temperatureAtDepth, lightAtDepth, visibilityAtDepth } from "@/lib/science";
import { formatDepth, formatNumber } from "@/lib/format";

export function DepthHud({ onOpenBriefing }: { onOpenBriefing: () => void }) {
  const depth = useExplorationStore((state) => state.depth);
  const zone = ZONE_BY_ID[useExplorationStore((state) => state.zoneId)];
  const progress = getZoneProgress(depth, zone);
  const pressure = pressureAtDepth(depth);
  const temperature = temperatureAtDepth(depth);
  const light = lightAtDepth(depth);
  const visibility = visibilityAtDepth(depth);
  const lightLabel =
    light >= 1
      ? `${formatNumber(light, 1)}%`
      : light >= 0.01
        ? `${formatNumber(light, 2)}%`
        : "<0.01%";

  return (
    <section
      aria-label="Depth and modelled environmental readings"
      className="glass pointer-events-auto w-[min(100%,320px)] overflow-hidden rounded-2xl"
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="micro-label">Current depth</p>
            <p className="mt-2 flex items-baseline gap-1.5">
              <span className="data-value text-[2.65rem] leading-none text-foam sm:text-5xl">
                {formatDepth(depth)}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist/50">
                metres
              </span>
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[7px] uppercase tracking-[0.18em] text-mist/35">
              Zone {zone.index} / 5
            </p>
            <p className="mt-1.5 font-display text-lg font-light leading-none text-foam/90">
              {zone.name.replace(" Zone", "")}
            </p>
            <p className="mt-1 font-mono text-[7.5px] tracking-[0.08em] text-mist/40">
              {zone.range}
            </p>
          </div>
        </div>

        <div className="mt-4 h-px overflow-hidden bg-white/[0.08]">
          <div
            className="h-full transition-[width] duration-300 ease-out"
            style={{
              width: `${Math.max(2, progress * 100)}%`,
              backgroundColor: zone.accent,
            }}
          />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div>
            <p className="font-mono text-[6.5px] uppercase tracking-[0.17em] text-mist/35">
              Pressure
            </p>
            <p className="data-value mt-1.5 text-[11px] text-foam/85">
              {formatNumber(pressure, 0)}
              <span className="ml-1 text-[7px] text-mist/35">atm</span>
            </p>
          </div>
          <div>
            <p className="font-mono text-[6.5px] uppercase tracking-[0.17em] text-mist/35">
              Temperature
            </p>
            <p className="data-value mt-1.5 text-[11px] text-foam/85">
              {formatNumber(temperature, 1)}
              <span className="ml-1 text-[7px] text-mist/35">°C</span>
            </p>
          </div>
          <div>
            <p className="font-mono text-[6.5px] uppercase tracking-[0.17em] text-mist/35">
              Sunlight
            </p>
            <p className="data-value mt-1.5 text-[11px] text-foam/85">
              {lightLabel}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] bg-black/15 px-4 py-2.5 sm:px-5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[6.5px] uppercase tracking-[0.16em] text-mist/30">
          <span className="h-1 w-1 rounded-full bg-aqua/70" />
          Modelled · visibility ≈ {formatNumber(visibility, visibility < 1 ? 1 : 0)} m
        </span>
        <button
          type="button"
          onClick={onOpenBriefing}
          className="inline-flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.15em] text-mist/50 transition-colors hover:text-aqua"
        >
          <Info size={10} />
          Zone brief
        </button>
      </div>
    </section>
  );
}

"use client";

import { ArrowUp } from "lucide-react";
import { OCEAN_ZONES, ZONE_BY_ID } from "@/data/oceanZones";
import { useExplorationStore } from "@/store/explorationStore";
import { playInterface } from "@/lib/audio";
import { cn } from "@/lib/format";

function useZoneJump() {
  const setDepth = useExplorationStore((state) => state.setDepth);
  return (depth: number) => {
    setDepth(depth);
    playInterface();
  };
}

export function DepthRail({ obscured = false }: { obscured?: boolean }) {
  const zoneId = useExplorationStore((state) => state.zoneId);
  const jump = useZoneJump();

  return (
    <aside
      aria-label="Jump to a depth zone"
      className={cn(
        "pointer-events-auto fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block",
        obscured && "xl:hidden",
      )}
    >
      <div className="glass w-[196px] rounded-2xl p-2">
        <p className="micro-label px-2 pb-2 pt-2">Depth zones</p>
        <div className="space-y-1">
          {OCEAN_ZONES.map((zone) => {
            const active = zone.id === zoneId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => jump(zone.entryDepth)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-xl border px-2.5 py-2.5 text-left transition-colors",
                  active
                    ? "border-white/15 bg-white/[0.055]"
                    : "border-transparent hover:border-white/10 hover:bg-white/[0.03]",
                )}
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[8px]"
                  style={{
                    borderColor: active ? `${zone.accent}66` : "rgba(255,255,255,0.09)",
                    color: active ? zone.accent : "rgba(155,184,187,0.45)",
                    backgroundColor: active ? `${zone.accent}14` : "transparent",
                  }}
                >
                  0{zone.index}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block font-display text-[15px] font-light leading-tight",
                      active ? "text-foam" : "text-mist/55",
                    )}
                  >
                    {zone.name.replace(" Zone", "")}
                  </span>
                  <span className="mt-0.5 block font-mono text-[7px] tracking-[0.06em] text-mist/30">
                    {zone.range}
                  </span>
                </span>
                {active ? (
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: zone.accent,
                      boxShadow: `0 0 10px ${zone.accent}`,
                    }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
        <div className="mt-1 border-t border-white/[0.07] pt-1">
          <button
            type="button"
            onClick={() => jump(0)}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 font-mono text-[7px] uppercase tracking-[0.15em] text-mist/35 transition-colors hover:text-foam"
          >
            <ArrowUp size={10} />
            Return to surface
          </button>
        </div>
      </div>
    </aside>
  );
}

export function ZoneStrip() {
  const zoneId = useExplorationStore((state) => state.zoneId);
  const jump = useZoneJump();

  return (
    <div className="pointer-events-auto -mx-1 overflow-x-auto px-1 pb-1 scrollbar-none xl:hidden">
      <div className="flex min-w-max items-center gap-1.5">
        {OCEAN_ZONES.map((zone) => {
          const active = zone.id === zoneId;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => jump(zone.entryDepth)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-1.5 transition-colors",
                active
                  ? "border-white/20 bg-white/[0.08] text-foam"
                  : "border-white/[0.08] bg-ink/45 text-mist/40 backdrop-blur-md hover:text-foam",
              )}
            >
              <span
                className="h-1 w-1 rounded-full"
                style={{ backgroundColor: active ? zone.accent : "rgba(155,184,187,0.3)" }}
              />
              <span className="font-mono text-[7px] uppercase tracking-[0.13em]">
                {ZONE_BY_ID[zone.id].name.replace(" Zone", "")}
              </span>
              <span className="font-mono text-[6.5px] tabular-nums text-mist/30">
                {zone.range}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

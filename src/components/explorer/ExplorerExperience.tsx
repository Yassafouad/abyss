"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ZoneId } from "@/types";
import { DEEPEST_OCEAN_DEPTH_M, ZONE_BY_ID } from "@/data/oceanZones";
import { useExplorationStore } from "@/store/explorationStore";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { usePreferencesStore } from "@/store/preferencesStore";
import { useUIStore } from "@/store/uiStore";
import { diveStepForZone } from "@/lib/science";
import { clamp } from "@/lib/format";
import { playInterface } from "@/lib/audio";
import { OceanCanvas } from "@/components/explorer/OceanCanvas";
import { ExplorerChrome } from "@/components/explorer/ExplorerChrome";
import { DepthHud } from "@/components/explorer/DepthHud";
import { DepthRail, ZoneStrip } from "@/components/explorer/DepthRail";
import { DiveControls } from "@/components/explorer/DiveControls";
import { NearbyLife } from "@/components/explorer/NearbyLife";
import { CreaturePanel } from "@/components/explorer/CreaturePanel";
import { ZoneBriefing } from "@/components/explorer/ZoneBriefing";
import { ZoneCurtain } from "@/components/explorer/ZoneCurtain";
import { DiveSequence } from "@/components/explorer/DiveSequence";

function isZoneId(value: string): value is ZoneId {
  return ["sunlight", "twilight", "midnight", "abyssal", "hadal"].includes(value);
}

export function ExplorerExperience() {
  const depth = useExplorationStore((state) => state.depth);
  const zoneId = useExplorationStore((state) => state.zoneId);
  const mode = useExplorationStore((state) => state.explorationMode);
  const selectedId = useExplorationStore((state) => state.selectedCreatureId);
  const setDepth = useExplorationStore((state) => state.setDepth);
  const startExploration = useExplorationStore((state) => state.startExploration);
  const completeDive = useExplorationStore((state) => state.completeDive);
  const recordDive = useDiscoveryStore((state) => state.recordDive);
  const reducedMotion = usePreferencesStore((state) => state.reducedMotion);

  const [directZoneId, setDirectZoneId] = useState<ZoneId | null>(null);
  const [briefingOpen, setBriefingOpen] = useState(false);
  const [targetDepth, setTargetDepth] = useState(0);
  const [introReady, setIntroReady] = useState(false);
  const diveRef = useRef({
    from: 0,
    to: 0,
    startedAt: 0,
    recorded: false,
    active: false,
  });
  const zone = ZONE_BY_ID[zoneId];
  const introZone = directZoneId ? ZONE_BY_ID[directZoneId] : zone;

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("zone");
    if (param && isZoneId(param)) setDirectZoneId(param);
    setIntroReady(true);
  }, []);

  useEffect(() => {
    if (!directZoneId || !introReady) return;
    if (useExplorationStore.getState().explorationMode !== "exploring") return;
    setDepth(ZONE_BY_ID[directZoneId].entryDepth);
  }, [directZoneId, introReady, setDepth]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const finishDive = useCallback(() => {
    const target = diveRef.current.to;
    setDepth(target);
    completeDive();
    if (!diveRef.current.recorded) {
      diveRef.current.recorded = true;
      recordDive();
      const targetZone = ZONE_BY_ID[useExplorationStore.getState().zoneId];
      useUIStore.getState().pushNotification({
        title: `Dive logged · ${targetZone.name}`,
        message: `+10 XP · Explore nearby life to record species`,
        kind: "info",
        accent: targetZone.accent,
      });
    }
    diveRef.current.active = false;
  }, [completeDive, recordDive, setDepth]);

  useEffect(() => {
    if (mode !== "descending") return;
    if (!diveRef.current.active) {
      const fallbackTarget = introZone.entryDepth;
      diveRef.current = {
        from: useExplorationStore.getState().depth,
        to: fallbackTarget,
        startedAt: performance.now(),
        recorded: false,
        active: true,
      };
      setTargetDepth(fallbackTarget);
    }
    const duration = reducedMotion ? 320 : 2_700;
    const startedAt = diveRef.current.startedAt;
    const from = diveRef.current.from;
    const to = diveRef.current.to;
    let frame = 0;
    let cancelled = false;

    const tick = (now: number) => {
      if (cancelled) return;
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      setDepth(from + (to - from) * eased);
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        finishDive();
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
    // The dive target is captured in a ref; the effect intentionally starts once
    // when the mode becomes "descending".
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, reducedMotion]);

  const beginDive = (skip: boolean) => {
    playInterface();
    const target = introZone.entryDepth;
    useDiscoveryStore.getState().visitZone(introZone.id);
    const from = useExplorationStore.getState().depth;
    setTargetDepth(target);
    diveRef.current = {
      from,
      to: target,
      startedAt: performance.now(),
      recorded: false,
      active: !skip,
    };

    if (skip) {
      setDepth(target);
      completeDive();
      if (!diveRef.current.recorded) {
        diveRef.current.recorded = true;
        recordDive();
      }
      return;
    }
    startExploration();
  };

  const skipDescent = () => {
    if (mode === "intro") {
      beginDive(true);
      return;
    }
    if (mode === "descending") {
      setTargetDepth(diveRef.current.to || introZone.entryDepth);
      finishDive();
    }
  };

  const stepDepth = useCallback((direction: -1 | 1) => {
    const store = useExplorationStore.getState();
    if (store.explorationMode !== "exploring") return;
    const activeZone = ZONE_BY_ID[store.zoneId];
    const step = diveStepForZone(activeZone.maxDepth);
    store.setDepth(
      clamp(store.depth + direction * step, 0, DEEPEST_OCEAN_DEPTH_M),
    );
    playInterface();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }
      if (useExplorationStore.getState().explorationMode !== "exploring") return;
      event.preventDefault();
      stepDepth(event.key === "ArrowDown" ? 1 : -1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepDepth]);

  const step = diveStepForZone(zone.maxDepth);
  const canAscend = depth > 0;
  const canDescend = depth < DEEPEST_OCEAN_DEPTH_M;

  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-ink">
      <div className="absolute inset-0 z-0">
        <OceanCanvas mode="explorer" />
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, transparent 30%, rgba(2,7,11,0.32) 100%)",
        }}
        aria-hidden="true"
      />

      <ExplorerChrome />

      <div className="pointer-events-none absolute left-3 top-[80px] z-30 flex w-[min(100%-1.5rem,320px)] flex-col gap-2 sm:left-5 sm:top-[84px]">
        <DepthHud onOpenBriefing={() => setBriefingOpen(true)} />
        <ZoneStrip />
      </div>

      <DepthRail obscured={Boolean(selectedId)} />

      <div className="pointer-events-none absolute bottom-[128px] left-3 right-3 z-30 sm:bottom-[104px] sm:left-5 sm:right-auto lg:bottom-6">
        <NearbyLife />
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-30 flex justify-center px-3 safe-bottom sm:bottom-5">
        <DiveControls
          step={step}
          canAscend={canAscend}
          canDescend={canDescend}
          disabled={mode !== "exploring"}
          onAscend={() => stepDepth(-1)}
          onDescend={() => stepDepth(1)}
        />
      </div>

      <div className="pointer-events-none absolute bottom-5 right-5 z-10 hidden text-right xl:block">
        <p className="font-mono text-[6.5px] uppercase tracking-[0.16em] text-mist/25">
          Procedural scene · not to scale
        </p>
        <p className="mt-1 font-mono text-[6.5px] uppercase tracking-[0.16em] text-mist/20">
          Depth model 0–10,935 m
        </p>
      </div>

      <ZoneCurtain zone={zone} mode={mode} />
      <CreaturePanel />
      <ZoneBriefing open={briefingOpen} onClose={() => setBriefingOpen(false)} />

      {introReady ? (
        <DiveSequence
          mode={mode}
          zone={introZone}
          depth={depth}
          targetDepth={targetDepth || introZone.entryDepth}
          reducedMotion={reducedMotion}
          onStart={() => beginDive(false)}
          onSkip={skipDescent}
        />
      ) : null}

      <div className="sr-only" aria-live="polite">
        {mode === "exploring"
          ? `Exploring the ${zone.name} at ${Math.round(depth)} metres.`
          : mode === "descending"
            ? "Descending."
            : "Dive briefing."}
      </div>
    </main>
  );
}

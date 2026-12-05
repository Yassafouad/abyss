"use client";

import { create } from "zustand";
import type { ZoneId } from "@/types";
import { DEEPEST_OCEAN_DEPTH_M, getZoneByDepth } from "@/data/oceanZones";
import { useDiscoveryStore } from "./discoveryStore";

interface ExplorationState {
  depth: number;
  zoneId: ZoneId;
  selectedCreatureId: string | null;
  setDepth: (depth: number) => void;
  setSelectedCreature: (id: string | null) => void;
  resetExploration: () => void;
}

/** Depth reached on the dive page; feeds zone visits and the deepest-dive record. */
export const useExplorationStore = create<ExplorationState>((set, get) => ({
  depth: 0,
  zoneId: "sunlight",
  selectedCreatureId: null,
  setDepth: (depth) => {
    const clamped = Math.max(0, Math.min(DEEPEST_OCEAN_DEPTH_M, depth));
    const nextZone = getZoneByDepth(clamped);
    const previousZone = get().zoneId;

    set({ depth: clamped, zoneId: nextZone.id });

    if (nextZone.id !== previousZone) {
      useDiscoveryStore.getState().visitZone(nextZone.id);
    }

    if (clamped > useDiscoveryStore.getState().maxDepth + 4) {
      useDiscoveryStore.getState().recordMaxDepth(clamped);
    }
  },
  setSelectedCreature: (id) => set({ selectedCreatureId: id }),
  resetExploration: () => set({ depth: 0, zoneId: "sunlight", selectedCreatureId: null }),
}));

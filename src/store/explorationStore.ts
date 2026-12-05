"use client";

import { create } from "zustand";
import type {
  CameraMode,
  ExplorationMode,
  ZoneId,
} from "@/types";
import { DEEPEST_OCEAN_DEPTH_M, getZoneByDepth } from "@/data/oceanZones";
import { useDiscoveryStore } from "./discoveryStore";

interface ExplorationState {
  depth: number;
  zoneId: ZoneId;
  selectedCreatureId: string | null;
  cameraMode: CameraMode;
  explorationMode: ExplorationMode;
  tourActive: boolean;
  setDepth: (depth: number) => void;
  setSelectedCreature: (id: string | null) => void;
  setCameraMode: (mode: CameraMode) => void;
  startExploration: () => void;
  completeDive: () => void;
  setTourActive: (active: boolean) => void;
  resetExploration: () => void;
}

const initialDepth = 0;

export const useExplorationStore = create<ExplorationState>((set, get) => ({
  depth: initialDepth,
  zoneId: "sunlight",
  selectedCreatureId: null,
  cameraMode: "free",
  explorationMode: "intro",
  tourActive: false,
  setDepth: (depth) => {
    const clamped = Math.max(0, Math.min(DEEPEST_OCEAN_DEPTH_M, depth));
    const nextZone = getZoneByDepth(clamped);
    const previousZone = get().zoneId;

    set({
      depth: clamped,
      zoneId: nextZone.id,
    });

    if (nextZone.id !== previousZone) {
      useDiscoveryStore.getState().visitZone(nextZone.id);
    }

    if (clamped > useDiscoveryStore.getState().maxDepth + 4) {
      useDiscoveryStore.getState().recordMaxDepth(clamped);
    }
  },
  setSelectedCreature: (id) => set({ selectedCreatureId: id }),
  setCameraMode: (mode) => set({ cameraMode: mode }),
  startExploration: () => set({ explorationMode: "descending" }),
  completeDive: () => set({ explorationMode: "exploring" }),
  setTourActive: (active) => set({ tourActive: active }),
  resetExploration: () =>
    set({
      depth: initialDepth,
      zoneId: "sunlight",
      selectedCreatureId: null,
      cameraMode: "free",
      explorationMode: "intro",
      tourActive: false,
    }),
}));

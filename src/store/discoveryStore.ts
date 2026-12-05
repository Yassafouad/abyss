"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { ZoneId } from "@/types";
import { CREATURE_BY_ID } from "@/data/creatures";
import { ACHIEVEMENT_BY_ID } from "@/data/achievements";
import { FACT_BY_ID, ZONE_FACT_IDS } from "@/data/scientificFacts";

interface DiscoveryState {
  discoveredCreatureIds: string[];
  visitedZoneIds: ZoneId[];
  collectedFactIds: string[];
  unlockedAchievementIds: string[];
  maxDepth: number;
  totalDives: number;
  xp: number;
  discoverCreature: (id: string) => boolean;
  visitZone: (zoneId: ZoneId) => boolean;
  collectFact: (factId: string) => boolean;
  unlockAchievements: (ids: string[]) => void;
  recordMaxDepth: (depth: number) => void;
  recordDive: () => void;
  addXp: (amount: number) => void;
  resetProgress: () => void;
}

const initialState = {
  discoveredCreatureIds: [] as string[],
  visitedZoneIds: [] as ZoneId[],
  collectedFactIds: [] as string[],
  unlockedAchievementIds: [] as string[],
  maxDepth: 0,
  totalDives: 0,
  xp: 0,
};

export const useDiscoveryStore = create<DiscoveryState>()(
  persist(
    (set, get) => ({
      ...initialState,
      discoverCreature: (id) => {
        const creature = CREATURE_BY_ID[id];
        if (!creature) return false;
        if (get().discoveredCreatureIds.includes(id)) return false;
        set((state) => ({
          discoveredCreatureIds: [...state.discoveredCreatureIds, id],
          xp: state.xp + creature.discoveryPoints,
        }));
        return true;
      },
      visitZone: (zoneId) => {
        const alreadyVisited = get().visitedZoneIds.includes(zoneId);
        const factId = ZONE_FACT_IDS.find((id) => id.endsWith(zoneId));
        const alreadyCollected = factId
          ? get().collectedFactIds.includes(factId)
          : false;

        if (alreadyVisited && alreadyCollected) return false;

        set((state) => ({
          visitedZoneIds: alreadyVisited
            ? state.visitedZoneIds
            : [...state.visitedZoneIds, zoneId],
          collectedFactIds:
            factId && !alreadyCollected
              ? [...state.collectedFactIds, factId]
              : state.collectedFactIds,
          xp: state.xp + (alreadyVisited ? 0 : 50) + (factId && !alreadyCollected ? 10 : 0),
        }));
        return !alreadyVisited;
      },
      collectFact: (factId) => {
        if (!FACT_BY_ID[factId]) return false;
        if (get().collectedFactIds.includes(factId)) return false;
        set((state) => ({
          collectedFactIds: [...state.collectedFactIds, factId],
          xp: state.xp + 10,
        }));
        return true;
      },
      unlockAchievements: (ids) => {
        const newIds = ids.filter(
          (id) => ACHIEVEMENT_BY_ID[id] && !get().unlockedAchievementIds.includes(id),
        );
        if (newIds.length === 0) return;
        const xp = newIds.reduce(
          (total, id) => total + (ACHIEVEMENT_BY_ID[id]?.xp ?? 0),
          0,
        );
        set((state) => ({
          unlockedAchievementIds: [...state.unlockedAchievementIds, ...newIds],
          xp: state.xp + xp,
        }));
      },
      recordMaxDepth: (depth) => {
        if (depth <= get().maxDepth) return;
        set({ maxDepth: Math.round(depth) });
      },
      recordDive: () => {
        set((state) => ({ totalDives: state.totalDives + 1, xp: state.xp + 10 }));
      },
      addXp: (amount) => {
        if (amount <= 0) return;
        set((state) => ({ xp: state.xp + Math.round(amount) }));
      },
      resetProgress: () => set({ ...initialState }),
    }),
    {
      name: "abyss-discovery-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        discoveredCreatureIds: state.discoveredCreatureIds,
        visitedZoneIds: state.visitedZoneIds,
        collectedFactIds: state.collectedFactIds,
        unlockedAchievementIds: state.unlockedAchievementIds,
        maxDepth: state.maxDepth,
        totalDives: state.totalDives,
        xp: state.xp,
      }),
    },
  ),
);

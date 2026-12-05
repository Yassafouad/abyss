"use client";

import { useMemo } from "react";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { useQuizStore } from "@/store/quizStore";
import {
  buildAchievementContext,
  getAchievementStatuses,
  getProgressSummary,
  type ProgressInput,
} from "@/lib/progress";

export function useProgress() {
  const discoveredCreatureIds = useDiscoveryStore(
    (state) => state.discoveredCreatureIds,
  );
  const visitedZoneIds = useDiscoveryStore((state) => state.visitedZoneIds);
  const collectedFactIds = useDiscoveryStore((state) => state.collectedFactIds);
  const unlockedAchievementIds = useDiscoveryStore(
    (state) => state.unlockedAchievementIds,
  );
  const maxDepth = useDiscoveryStore((state) => state.maxDepth);
  const totalDives = useDiscoveryStore((state) => state.totalDives);
  const xp = useDiscoveryStore((state) => state.xp);
  const quizResults = useQuizStore((state) => state.results);

  return useMemo(() => {
    const input: ProgressInput = {
      discoveredCreatureIds,
      visitedZoneIds,
      collectedFactIds,
      unlockedAchievementIds,
      quizResults,
      maxDepth,
      totalDives,
      xp,
    };
    const context = buildAchievementContext(input);
    return {
      ...input,
      summary: getProgressSummary(input),
      achievementStatuses: getAchievementStatuses(
        context,
        unlockedAchievementIds,
      ),
      context,
    };
  }, [
    collectedFactIds,
    discoveredCreatureIds,
    maxDepth,
    quizResults,
    totalDives,
    unlockedAchievementIds,
    visitedZoneIds,
    xp,
  ]);
}

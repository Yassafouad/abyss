"use client";

import { useEffect, useRef } from "react";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { useQuizStore } from "@/store/quizStore";
import { useUIStore } from "@/store/uiStore";
import { ACHIEVEMENTS } from "@/data/achievements";
import { buildAchievementContext, type ProgressInput } from "@/lib/progress";
import { playAchievement } from "@/lib/audio";
import type { AppNotification } from "@/types";

export function AchievementWatcher() {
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
  const notified = useRef(new Set<string>());

  useEffect(() => {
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
    const newlyUnlocked = ACHIEVEMENTS.filter(
      (achievement) =>
        !unlockedAchievementIds.includes(achievement.id) &&
        !notified.current.has(achievement.id) &&
        achievement.isUnlocked(context),
    );

    if (newlyUnlocked.length === 0) return;

    useDiscoveryStore
      .getState()
      .unlockAchievements(newlyUnlocked.map((achievement) => achievement.id));

    const push = useUIStore.getState().pushNotification;
    newlyUnlocked.forEach((achievement) => {
      notified.current.add(achievement.id);
      const notification: Omit<AppNotification, "id"> = {
        title: achievement.name,
        message: `Achievement unlocked · +${achievement.xp} XP`,
        kind: "achievement",
        accent: "#7fe7dc",
      };
      push(notification);
    });
    playAchievement();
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

  return null;
}

"use client";

import { useEffect, useState } from "react";
import { usePreferencesStore } from "@/store/preferencesStore";

export type SceneTier = "low" | "medium" | "high";

export interface SceneSettings {
  tier: SceneTier;
  dpr: [number, number];
  marineSnow: number;
  glowParticles: number;
  fishCount: number;
  coralDetail: "low" | "high";
  antialias: boolean;
}

const SETTINGS: Record<SceneTier, SceneSettings> = {
  low: {
    tier: "low",
    dpr: [1, 1.1],
    marineSnow: 260,
    glowParticles: 80,
    fishCount: 18,
    coralDetail: "low",
    antialias: false,
  },
  medium: {
    tier: "medium",
    dpr: [1, 1.45],
    marineSnow: 620,
    glowParticles: 180,
    fishCount: 34,
    coralDetail: "low",
    antialias: true,
  },
  high: {
    tier: "high",
    dpr: [1, 1.75],
    marineSnow: 1_000,
    glowParticles: 300,
    fishCount: 52,
    coralDetail: "high",
    antialias: true,
  },
};

export function useSceneQuality(): SceneSettings {
  const preference = usePreferencesStore((state) => state.quality);
  const [tier, setTier] = useState<SceneTier>("medium");

  useEffect(() => {
    const detect = () => {
      if (preference === "low") {
        setTier("low");
        return;
      }
      if (preference === "high") {
        setTier("high");
        return;
      }
      const mobile =
        window.matchMedia("(max-width: 767px)").matches ||
        /Mobi|Android/i.test(navigator.userAgent);
      const cores = navigator.hardwareConcurrency ?? 4;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
      if (mobile || cores <= 4 || memory <= 4) {
        setTier("low");
      } else if (cores >= 8) {
        setTier("high");
      } else {
        setTier("medium");
      }
    };
    detect();
    window.addEventListener("resize", detect);
    return () => window.removeEventListener("resize", detect);
  }, [preference]);

  return SETTINGS[tier];
}

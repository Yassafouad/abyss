"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type Quality = "auto" | "low" | "high";

interface PreferencesState {
  soundEnabled: boolean;
  ambientVolume: number;
  interfaceVolume: number;
  reducedMotion: boolean;
  quality: Quality;
  setSoundEnabled: (enabled: boolean) => void;
  setAmbientVolume: (volume: number) => void;
  setInterfaceVolume: (volume: number) => void;
  setReducedMotion: (reduced: boolean) => void;
  setQuality: (quality: Quality) => void;
  resetPreferences: () => void;
}

const defaults = {
  soundEnabled: false,
  ambientVolume: 0.4,
  interfaceVolume: 0.55,
  reducedMotion: false,
  quality: "auto" as Quality,
};

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      ...defaults,
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
      setAmbientVolume: (ambientVolume) =>
        set({ ambientVolume: Math.max(0, Math.min(1, ambientVolume)) }),
      setInterfaceVolume: (interfaceVolume) =>
        set({ interfaceVolume: Math.max(0, Math.min(1, interfaceVolume)) }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setQuality: (quality) => set({ quality }),
      resetPreferences: () => set({ ...defaults }),
    }),
    {
      name: "abyss-preferences-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

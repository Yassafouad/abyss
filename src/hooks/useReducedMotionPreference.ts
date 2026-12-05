"use client";

import { usePreferencesStore } from "@/store/preferencesStore";

export function useReducedMotionPreference(): boolean {
  return usePreferencesStore((state) => state.reducedMotion);
}

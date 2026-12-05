"use client";

import { useEffect } from "react";
import { useDiscoveryStore } from "@/store/discoveryStore";
import { useQuizStore } from "@/store/quizStore";
import { usePreferencesStore } from "@/store/preferencesStore";
import { useExplorationStore } from "@/store/explorationStore";
import { useUIStore } from "@/store/uiStore";
import { abyssAudio } from "@/lib/audio";
import { AchievementWatcher } from "@/components/providers/AchievementWatcher";
import { NotificationHost } from "@/components/providers/NotificationHost";
import { PreferencesDialog } from "@/components/overlays/PreferencesDialog";

function AudioLifecycle() {
  const soundEnabled = usePreferencesStore((state) => state.soundEnabled);
  const ambientVolume = usePreferencesStore((state) => state.ambientVolume);
  const interfaceVolume = usePreferencesStore((state) => state.interfaceVolume);

  useEffect(() => {
    abyssAudio.configure({
      enabled: soundEnabled,
      ambientVolume,
      interfaceVolume,
    });
  }, [ambientVolume, interfaceVolume, soundEnabled]);

  useEffect(() => {
    if (!soundEnabled) return;
    const startAfterGesture = () => {
      void abyssAudio.ensureStarted();
    };
    if (!abyssAudio.isRunning) {
      window.addEventListener("pointerdown", startAfterGesture, { once: true });
      window.addEventListener("keydown", startAfterGesture, { once: true });
    }
    return () => {
      window.removeEventListener("pointerdown", startAfterGesture);
      window.removeEventListener("keydown", startAfterGesture);
    };
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      abyssAudio.dispose();
    };
  }, []);

  return null;
}

function StoreHydrator() {
  useEffect(() => {
    let active = true;

    const hydrate = async () => {
      await Promise.all([
        Promise.resolve(useDiscoveryStore.persist.rehydrate()),
        Promise.resolve(useQuizStore.persist.rehydrate()),
        Promise.resolve(usePreferencesStore.persist.rehydrate()),
      ]);
      if (!active) return;

      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (media.matches) {
        usePreferencesStore.getState().setReducedMotion(true);
      }
    };

    void hydrate();

    return () => {
      active = false;
    };
  }, []);

  return null;
}

function KeyboardShortcuts() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key !== "Escape") return;
      useExplorationStore.getState().setSelectedCreature(null);
      useUIStore.getState().setPreferencesOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StoreHydrator />
      <AudioLifecycle />
      <KeyboardShortcuts />
      {children}
      <AchievementWatcher />
      <NotificationHost />
      <PreferencesDialog />
    </>
  );
}

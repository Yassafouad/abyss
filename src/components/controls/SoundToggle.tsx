"use client";

import { Volume2, VolumeX } from "lucide-react";
import { usePreferencesStore } from "@/store/preferencesStore";
import { abyssAudio, playInterface } from "@/lib/audio";
import { cn } from "@/lib/format";

export function SoundToggle({ className }: { className?: string }) {
  const soundEnabled = usePreferencesStore((state) => state.soundEnabled);
  const ambientVolume = usePreferencesStore((state) => state.ambientVolume);
  const interfaceVolume = usePreferencesStore((state) => state.interfaceVolume);
  const setSoundEnabled = usePreferencesStore((state) => state.setSoundEnabled);

  const toggle = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    abyssAudio.configure({
      enabled: next,
      ambientVolume,
      interfaceVolume,
    });
    if (next) {
      void abyssAudio.ensureStarted().then(() => playInterface());
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn("icon-button relative", className)}
      aria-pressed={soundEnabled}
      aria-label={soundEnabled ? "Mute ocean audio" : "Enable ocean audio"}
      title={soundEnabled ? "Mute ocean audio" : "Enable ocean audio"}
    >
      {soundEnabled ? (
        <Volume2 size={16} strokeWidth={1.5} />
      ) : (
        <VolumeX size={16} strokeWidth={1.5} />
      )}
      {soundEnabled ? (
        <span className="absolute right-1.5 top-1.5 h-1 w-1 rounded-full bg-aqua shadow-[0_0_8px_rgba(127,231,220,0.8)]" />
      ) : null}
    </button>
  );
}

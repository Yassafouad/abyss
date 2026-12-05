"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, RotateCcw, X } from "lucide-react";
import { usePreferencesStore } from "@/store/preferencesStore";
import { useUIStore } from "@/store/uiStore";
import { abyssAudio } from "@/lib/audio";

const QUALITIES = [
  { value: "auto", label: "Auto" },
  { value: "low", label: "Light" },
  { value: "high", label: "Full" },
] as const;

export function PreferencesDialog() {
  const open = useUIStore((state) => state.preferencesOpen);
  const setOpen = useUIStore((state) => state.setPreferencesOpen);
  const soundEnabled = usePreferencesStore((state) => state.soundEnabled);
  const ambientVolume = usePreferencesStore((state) => state.ambientVolume);
  const interfaceVolume = usePreferencesStore((state) => state.interfaceVolume);
  const reducedMotion = usePreferencesStore((state) => state.reducedMotion);
  const quality = usePreferencesStore((state) => state.quality);
  const setSoundEnabled = usePreferencesStore((state) => state.setSoundEnabled);
  const setAmbientVolume = usePreferencesStore((state) => state.setAmbientVolume);
  const setInterfaceVolume = usePreferencesStore((state) => state.setInterfaceVolume);
  const setReducedMotion = usePreferencesStore((state) => state.setReducedMotion);
  const setQuality = usePreferencesStore((state) => state.setQuality);
  const resetPreferences = usePreferencesStore((state) => state.resetPreferences);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => closeButtonRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const syncAudio = (nextEnabled: boolean) => {
    setSoundEnabled(nextEnabled);
    abyssAudio.configure({
      enabled: nextEnabled,
      ambientVolume,
      interfaceVolume,
    });
    if (nextEnabled) {
      void abyssAudio.ensureStarted().then(() => abyssAudio.playInterface());
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setOpen(false);
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preferences-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow">Expedition settings</p>
                <h2
                  id="preferences-title"
                  className="mt-2 font-display text-3xl font-light text-foam sm:text-4xl"
                >
                  Tune your environment.
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                className="icon-button shrink-0"
                aria-label="Close settings"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-7 space-y-6">
              <section className="rounded-2xl border border-white/[0.07] bg-black/15 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-foam">Ocean audio</h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-mist/55">
                      Original procedural ambience. Audio starts after a user gesture.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={soundEnabled}
                    onClick={() => syncAudio(!soundEnabled)}
                    className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors ${
                      soundEnabled
                        ? "border-aqua/50 bg-aqua/20"
                        : "border-white/15 bg-white/[0.04]"
                    }`}
                    aria-label="Enable ocean audio"
                  >
                    <span
                      className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full transition-all ${
                        soundEnabled
                          ? "left-[22px] bg-aqua"
                          : "left-1 bg-mist/50"
                      }`}
                    />
                  </button>
                </div>

                <div className={`mt-5 space-y-4 transition-opacity ${soundEnabled ? "opacity-100" : "opacity-45"}`}>
                  <label className="block">
                    <span className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.17em] text-mist/60">
                      <span>Ambient bed</span>
                      <span className="data-value text-foam/70">{Math.round(ambientVolume * 100)}%</span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={ambientVolume}
                      disabled={!soundEnabled}
                      onChange={(event) => {
                        const value = Number(event.target.value);
                        setAmbientVolume(value);
                        abyssAudio.configure({ ambientVolume: value });
                      }}
                      className="range-abyss mt-3"
                      aria-label="Ambient sound volume"
                    />
                  </label>
                  <label className="block">
                    <span className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.17em] text-mist/60">
                      <span>Interface</span>
                      <span className="data-value text-foam/70">{Math.round(interfaceVolume * 100)}%</span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={interfaceVolume}
                      disabled={!soundEnabled}
                      onChange={(event) => {
                        const value = Number(event.target.value);
                        setInterfaceVolume(value);
                        abyssAudio.configure({ interfaceVolume: value });
                      }}
                      className="range-abyss mt-3"
                      aria-label="Interface sound volume"
                    />
                  </label>
                </div>
              </section>

              <section className="rounded-2xl border border-white/[0.07] bg-black/15 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-foam">Reduced motion</h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-mist/55">
                      Shortens camera moves, ambient animation and interface transitions.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reducedMotion}
                    onClick={() => setReducedMotion(!reducedMotion)}
                    className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors ${
                      reducedMotion
                        ? "border-aqua/50 bg-aqua/20"
                        : "border-white/15 bg-white/[0.04]"
                    }`}
                    aria-label="Reduce motion"
                  >
                    <span
                      className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full transition-all ${
                        reducedMotion ? "left-[22px] bg-aqua" : "left-1 bg-mist/50"
                      }`}
                    />
                  </button>
                </div>
              </section>

              <section className="rounded-2xl border border-white/[0.07] bg-black/15 p-4">
                <h3 className="text-sm font-medium text-foam">Render quality</h3>
                <p className="mt-1 text-[11px] leading-relaxed text-mist/55">
                  Auto adapts particle density and resolution to the device.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Render quality">
                  {QUALITIES.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={quality === option.value}
                      onClick={() => setQuality(option.value)}
                      className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 font-mono text-[9px] uppercase tracking-[0.15em] transition-colors ${
                        quality === option.value
                          ? "border-aqua/45 bg-aqua/10 text-foam"
                          : "border-white/[0.08] bg-white/[0.02] text-mist/50 hover:text-foam"
                      }`}
                    >
                      {quality === option.value ? <Check size={11} /> : null}
                      {option.label}
                    </button>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  resetPreferences();
                  abyssAudio.configure({
                    enabled: false,
                    ambientVolume: 0.4,
                    interfaceVolume: 0.55,
                  });
                }}
                className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-mist/45 transition-colors hover:text-foam"
              >
                <RotateCcw size={11} />
                Restore defaults
              </button>
              <button type="button" onClick={() => setOpen(false)} className="btn-primary">
                Return to expedition
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

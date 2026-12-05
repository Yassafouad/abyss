"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ExplorationMode, OceanZone } from "@/types";

export function ZoneCurtain({
  zone,
  mode,
}: {
  zone: OceanZone;
  mode: ExplorationMode;
}) {
  const [visible, setVisible] = useState(false);
  const previousZone = useRef(zone.id);
  const [curtainZone, setCurtainZone] = useState(zone);

  useEffect(() => {
    if (previousZone.current === zone.id) return;
    previousZone.current = zone.id;
    if (mode !== "exploring") return;
    setCurtainZone(zone);
    setVisible(true);
    const timeout = window.setTimeout(() => setVisible(false), 1_450);
    return () => window.clearTimeout(timeout);
  }, [mode, zone]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center bg-[#01060a]/70 backdrop-blur-[1px]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p className="font-mono text-[7.5px] uppercase tracking-[0.28em] text-mist/40">
              Entering zone 0{curtainZone.index}
            </p>
            <p className="mt-4 font-display text-4xl font-light text-foam sm:text-6xl">
              {curtainZone.name}
            </p>
            <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.2em] text-mist/35">
              {curtainZone.range} · {curtainZone.scientificName}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

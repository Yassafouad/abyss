"use client";

import dynamic from "next/dynamic";

const OceanScene = dynamic(() => import("@/three/OceanScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#04121b]">
      <div className="flex flex-col items-center gap-4">
        <span className="relative flex h-12 w-12 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full border border-aqua/20" />
          <span className="absolute inset-2 rounded-full border border-aqua/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_14px_rgba(127,231,220,0.8)]" />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-mist/50">
          Preparing the water column
        </span>
      </div>
    </div>
  ),
});

export function OceanCanvas({ mode = "explorer" }: { mode?: "explorer" | "hero" }) {
  return <OceanScene mode={mode} />;
}

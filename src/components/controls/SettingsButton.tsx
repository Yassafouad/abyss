"use client";

import { SlidersHorizontal } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { cn } from "@/lib/format";

export function SettingsButton({ className }: { className?: string }) {
  const setOpen = useUIStore((state) => state.setPreferencesOpen);

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={cn("icon-button", className)}
      aria-label="Open experience settings"
      title="Experience settings"
    >
      <SlidersHorizontal size={16} strokeWidth={1.5} />
    </button>
  );
}

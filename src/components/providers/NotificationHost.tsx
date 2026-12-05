"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Compass, Info, X } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import type { AppNotification } from "@/types";

function Toast({
  notification,
  onDismiss,
}: {
  notification: AppNotification;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(notification.id), 6_000);
    return () => window.clearTimeout(timer);
  }, [notification.id, onDismiss]);

  const Icon = notification.kind === "achievement" ? Award : notification.kind === "discovery" ? Compass : Info;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 28, filter: "blur(8px)" }}
      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, x: 18, scale: 0.97, filter: "blur(4px)" }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="glass pointer-events-auto relative w-full overflow-hidden rounded-2xl p-4 pr-10 sm:w-[330px]"
      role="status"
    >
      <span
        className="absolute inset-y-0 left-0 w-px"
        style={{ backgroundColor: notification.accent ?? "#7fe7dc" }}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => onDismiss(notification.id)}
        className="absolute right-3 top-3 rounded-full p-1 text-mist/50 transition-colors hover:text-foam"
        aria-label="Dismiss notification"
      >
        <X size={13} />
      </button>
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
          style={{
            borderColor: `${notification.accent ?? "#7fe7dc"}44`,
            backgroundColor: `${notification.accent ?? "#7fe7dc"}0f`,
            color: notification.accent ?? "#7fe7dc",
          }}
        >
          <Icon size={14} strokeWidth={1.5} />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mist/55">
            {notification.kind === "achievement" ? "New achievement" : notification.kind === "discovery" ? "Species recorded" : "Field note"}
          </p>
          <p className="mt-1 font-display text-xl leading-tight text-foam">
            {notification.title}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-mist/65">
            {notification.message}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function NotificationHost() {
  const notifications = useUIStore((state) => state.notifications);
  const dismiss = useUIStore((state) => state.dismissNotification);

  return (
    <div
      className="pointer-events-none fixed right-4 top-20 z-[75] flex w-[calc(100%-2rem)] flex-col gap-3 sm:right-6 sm:w-auto"
      aria-live="polite"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <Toast
            key={notification.id}
            notification={notification}
            onDismiss={dismiss}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

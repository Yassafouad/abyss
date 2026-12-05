"use client";

import { create } from "zustand";
import type { AppNotification } from "@/types";

interface UIState {
  notifications: AppNotification[];
  preferencesOpen: boolean;
  pushNotification: (
    notification: Omit<AppNotification, "id">,
  ) => void;
  dismissNotification: (id: string) => void;
  setPreferencesOpen: (open: boolean) => void;
}

const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const useUIStore = create<UIState>((set) => ({
  notifications: [],
  preferencesOpen: false,
  pushNotification: (notification) => {
    set((state) => ({
      notifications: [
        ...state.notifications.filter((item) => item.title !== notification.title),
        { ...notification, id: createId() },
      ].slice(-3),
    }));
  },
  dismissNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((item) => item.id !== id),
    })),
  setPreferencesOpen: (preferencesOpen) => set({ preferencesOpen }),
}));

import type { ZoneId } from "@/types";

export interface Placement {
  position: [number, number, number];
  rotation: number;
  scale: number;
  motion: "swim" | "drift" | "floor" | "hover" | "crawl";
  phase: number;
}

export const CREATURE_PLACEMENTS: Record<string, Placement> = {
  "green-sea-turtle": {
    position: [-4.4, 2.2, -4],
    rotation: 0.4,
    scale: 1.15,
    motion: "swim",
    phase: 0.3,
  },
  clownfish: {
    position: [3.3, 0.2, -2.6],
    rotation: -0.5,
    scale: 0.7,
    motion: "swim",
    phase: 1.1,
  },
  "manta-ray": {
    position: [5.8, 3.8, -9],
    rotation: 0.65,
    scale: 1.45,
    motion: "swim",
    phase: 2.4,
  },
  "great-white-shark": {
    position: [-6.3, 1.1, -8.5],
    rotation: 0.7,
    scale: 1.25,
    motion: "swim",
    phase: 3.2,
  },
  "bottlenose-dolphin": {
    position: [4.6, 4.2, -13],
    rotation: -0.35,
    scale: 1.15,
    motion: "swim",
    phase: 4.1,
  },
  "blue-whale": {
    position: [-1.5, 5.7, -18],
    rotation: 0.1,
    scale: 2.1,
    motion: "swim",
    phase: 5,
  },
  "common-octopus": {
    position: [1.2, -2.8, 0.5],
    rotation: -0.2,
    scale: 0.95,
    motion: "floor",
    phase: 0.7,
  },
  lanternfish: {
    position: [-1.2, 1.1, -4],
    rotation: -0.2,
    scale: 0.85,
    motion: "swim",
    phase: 1.5,
  },
  "vampire-squid": {
    position: [-4.5, 1.7, -8],
    rotation: 0.3,
    scale: 1.0,
    motion: "drift",
    phase: 2.1,
  },
  "giant-siphonophore": {
    position: [4.5, 2.2, -9],
    rotation: 0,
    scale: 1.4,
    motion: "drift",
    phase: 1.8,
  },
  hatchetfish: {
    position: [1.9, 2.7, -5.5],
    rotation: 0.25,
    scale: 0.85,
    motion: "swim",
    phase: 3.4,
  },
  swordfish: {
    position: [-4, 3.2, -14],
    rotation: -0.6,
    scale: 1.2,
    motion: "swim",
    phase: 0.9,
  },
  anglerfish: {
    position: [1.6, -2.4, 0.5],
    rotation: -0.1,
    scale: 1.05,
    motion: "hover",
    phase: 2.8,
  },
  "giant-squid": {
    position: [-5, 1.8, -10],
    rotation: 0.45,
    scale: 1.35,
    motion: "drift",
    phase: 3.7,
  },
  "dumbo-octopus": {
    position: [3.0, -1.1, 2],
    rotation: -0.4,
    scale: 0.95,
    motion: "drift",
    phase: 1.3,
  },
  "gulper-eel": {
    position: [0, 2.1, -5.5],
    rotation: 0.15,
    scale: 1.0,
    motion: "drift",
    phase: 4.4,
  },
  "atolla-jellyfish": {
    position: [-3.7, 3.8, -10],
    rotation: 0,
    scale: 1.1,
    motion: "drift",
    phase: 0.4,
  },
  "abyssal-sea-cucumber": {
    position: [1.2, -2.85, 0.2],
    rotation: 0.1,
    scale: 0.85,
    motion: "crawl",
    phase: 1.7,
  },
  "abyssal-brittle-star": {
    position: [4.1, -3.1, 1.2],
    rotation: 0.4,
    scale: 1.0,
    motion: "floor",
    phase: 3,
  },
  "eurythenes-amphipod": {
    position: [-2.2, -3.05, 2],
    rotation: -0.7,
    scale: 0.75,
    motion: "crawl",
    phase: 0.2,
  },
  "abyssal-grenadier": {
    position: [-3.2, -1.5, -7.2],
    rotation: 0.55,
    scale: 1.05,
    motion: "hover",
    phase: 2.2,
  },
  "mariana-snailfish": {
    position: [1.2, -2.6, -2.4],
    rotation: -0.1,
    scale: 0.9,
    motion: "hover",
    phase: 1.9,
  },
  "hadal-amphipod": {
    position: [-2.4, -3.0, 0.2],
    rotation: 0.6,
    scale: 0.72,
    motion: "crawl",
    phase: 3.9,
  },
  xenophyophore: {
    position: [4.1, -3.0, -0.8],
    rotation: 0.2,
    scale: 0.8,
    motion: "floor",
    phase: 0.8,
  },
};

export const ZONE_CAMERA: Record<
  ZoneId,
  { position: [number, number, number]; target: [number, number, number]; fov: number }
> = {
  sunlight: {
    position: [0, 2.8, 16],
    target: [0, 0.2, -2.5],
    fov: 50,
  },
  twilight: {
    position: [0, 2.4, 15],
    target: [0, 0.2, -2.5],
    fov: 52,
  },
  midnight: {
    position: [0, 2.1, 13.5],
    target: [0, 0.4, -3],
    fov: 52,
  },
  abyssal: {
    position: [0, 3.1, 16],
    target: [0, -0.2, -2.8],
    fov: 50,
  },
  hadal: {
    position: [0, 3.4, 14],
    target: [0, 0.5, -3],
    fov: 54,
  },
};

export const ZONE_FOG_DENSITY: Record<ZoneId, number> = {
  sunlight: 0.024,
  twilight: 0.031,
  midnight: 0.042,
  abyssal: 0.048,
  hadal: 0.055,
};

export const ZONE_LIGHTING: Record<
  ZoneId,
  { ambient: number; sun: number; accent: number; cameraLight: number }
> = {
  sunlight: { ambient: 0.9, sun: 2.5, accent: 1.1, cameraLight: 0.4 },
  twilight: { ambient: 0.42, sun: 0.75, accent: 0.8, cameraLight: 0.65 },
  midnight: { ambient: 0.16, sun: 0.12, accent: 0.55, cameraLight: 1.0 },
  abyssal: { ambient: 0.1, sun: 0.03, accent: 0.35, cameraLight: 0.9 },
  hadal: { ambient: 0.08, sun: 0.01, accent: 0.28, cameraLight: 0.8 },
};

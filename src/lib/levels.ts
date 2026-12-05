export interface ExplorerLevel {
  level: number;
  title: string;
  minXp: number;
  nextLevelXp: number | null;
  xpIntoLevel: number;
  xpToNext: number;
  progress: number;
}

const LEVELS = [
  { title: "Surface Observer", minXp: 0 },
  { title: "Sunlight Scout", minXp: 250 },
  { title: "Twilight Diver", minXp: 750 },
  { title: "Midnight Naturalist", minXp: 1_500 },
  { title: "Abyssal Researcher", minXp: 2_500 },
  { title: "Hadal Explorer", minXp: 4_000 },
] as const;

/**
 * Converts earned XP into an expedition rank. The thresholds are a
 * motivational layer for this experience, not a scientific measure.
 */
export function getExplorerLevel(xp: number): ExplorerLevel {
  const safeXp = Math.max(0, Math.round(xp));
  let levelIndex = 0;

  for (let index = 0; index < LEVELS.length; index += 1) {
    const level = LEVELS[index];
    if (level && safeXp >= level.minXp) levelIndex = index;
  }

  const current = LEVELS[levelIndex] ?? LEVELS[0];
  const next = LEVELS[levelIndex + 1] ?? null;
  const xpIntoLevel = Math.max(0, safeXp - current.minXp);
  const xpToNext = next ? Math.max(0, next.minXp - safeXp) : 0;
  const progress = next
    ? Math.min(1, xpIntoLevel / (next.minXp - current.minXp))
    : 1;

  return {
    level: levelIndex + 1,
    title: current.title,
    minXp: current.minXp,
    nextLevelXp: next?.minXp ?? null,
    xpIntoLevel,
    xpToNext,
    progress,
  };
}

export const EXPLORER_LEVELS = LEVELS;

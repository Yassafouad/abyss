import { describe, expect, it } from "vitest";
import { EXPLORER_LEVELS, getExplorerLevel } from "@/lib/levels";

describe("expedition ranks", () => {
  it("starts at the first rank with no XP", () => {
    const level = getExplorerLevel(0);
    expect(level.level).toBe(1);
    expect(level.title).toBe("Surface Observer");
    expect(level.xpToNext).toBe(250);
    expect(level.progress).toBe(0);
  });

  it("clamps negative XP to the first rank", () => {
    expect(getExplorerLevel(-100).level).toBe(1);
  });

  it("advances exactly at a threshold", () => {
    const level = getExplorerLevel(250);
    expect(level.level).toBe(2);
    expect(level.title).toBe("Sunlight Scout");
    expect(level.xpIntoLevel).toBe(0);
    expect(level.progress).toBe(0);
  });

  it("interpolates progress within a rank", () => {
    const level = getExplorerLevel(500);
    expect(level.level).toBe(2);
    expect(level.progress).toBe(0.5);
    expect(level.xpToNext).toBe(250);
  });

  it("caps at the final rank", () => {
    const level = getExplorerLevel(20_000);
    expect(level.level).toBe(EXPLORER_LEVELS.length);
    expect(level.nextLevelXp).toBeNull();
    expect(level.xpToNext).toBe(0);
    expect(level.progress).toBe(1);
  });

  it("keeps thresholds strictly increasing", () => {
    for (let index = 1; index < EXPLORER_LEVELS.length; index += 1) {
      const previous = EXPLORER_LEVELS[index - 1];
      const current = EXPLORER_LEVELS[index];
      if (!previous || !current) throw new Error("Missing level fixture");
      expect(current.minXp).toBeGreaterThan(previous.minXp);
    }
  });
});

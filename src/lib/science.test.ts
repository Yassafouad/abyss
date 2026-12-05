import { describe, expect, it } from "vitest";
import {
  DEEPEST_OCEAN_DEPTH_M,
  getZoneByDepth,
  getZoneProgress,
  OCEAN_ZONES,
} from "@/data/oceanZones";
import {
  lightAtDepth,
  pressureAtDepth,
  temperatureAtDepth,
  visibilityAtDepth,
} from "@/lib/science";

describe("pressure model", () => {
  it("starts at one atmosphere at the surface", () => {
    expect(pressureAtDepth(0)).toBe(1);
  });

  it("adds about one atmosphere per ten metres of seawater", () => {
    expect(pressureAtDepth(10)).toBeCloseTo(1.992, 2);
    expect(pressureAtDepth(1_000)).toBeCloseTo(100.2, 1);
    expect(pressureAtDepth(10_000)).toBeCloseTo(993, 1);
  });

  it("clamps negative depths to the surface", () => {
    expect(pressureAtDepth(-500)).toBe(1);
  });
});

describe("temperature and visibility profiles", () => {
  it("cools with depth and converges near the deep-ocean range", () => {
    const depths = [0, 100, 500, 1_000, 4_000, 11_000];
    const values = depths.map((depth) => temperatureAtDepth(depth));
    for (let index = 1; index < values.length; index += 1) {
      expect(values[index]).toBeLessThanOrEqual(values[index - 1] ?? Infinity);
    }
    expect(temperatureAtDepth(11_000)).toBeGreaterThanOrEqual(1);
    expect(temperatureAtDepth(11_000)).toBeLessThanOrEqual(2);
  });

  it("interpolates rather than jumping between reference depths", () => {
    const mid = temperatureAtDepth(750);
    expect(mid).toBeGreaterThan(temperatureAtDepth(1_000));
    expect(mid).toBeLessThan(temperatureAtDepth(500));
  });

  it("reduces visibility with depth", () => {
    expect(visibilityAtDepth(0)).toBeGreaterThan(visibilityAtDepth(200));
    expect(visibilityAtDepth(1_000)).toBeLessThan(visibilityAtDepth(200));
    expect(visibilityAtDepth(20_000)).toBe(0.5);
  });
});

describe("light model", () => {
  it("starts at 100 percent surface irradiance", () => {
    expect(lightAtDepth(0)).toBe(100);
  });

  it("decays monotonically with depth", () => {
    expect(lightAtDepth(10)).toBeLessThan(lightAtDepth(0));
    expect(lightAtDepth(200)).toBeLessThan(lightAtDepth(100));
    expect(lightAtDepth(1_000)).toBeLessThan(1);
  });
});

describe("depth-zone boundaries", () => {
  it("keeps the documented NOAA boundaries intact", () => {
    expect(getZoneByDepth(0).id).toBe("sunlight");
    expect(getZoneByDepth(200).id).toBe("sunlight");
    expect(getZoneByDepth(200.1).id).toBe("twilight");
    expect(getZoneByDepth(1_000).id).toBe("twilight");
    expect(getZoneByDepth(1_000.1).id).toBe("midnight");
    expect(getZoneByDepth(4_000).id).toBe("midnight");
    expect(getZoneByDepth(4_000.1).id).toBe("abyssal");
    expect(getZoneByDepth(6_000).id).toBe("abyssal");
    expect(getZoneByDepth(6_000.1).id).toBe("hadal");
    expect(getZoneByDepth(20_000).id).toBe("hadal");
  });

  it("uses the deepest known ocean depth as the hadal ceiling", () => {
    expect(DEEPEST_OCEAN_DEPTH_M).toBe(10_935);
  });

  it("has a continuous set of zone boundaries", () => {
    for (let index = 1; index < OCEAN_ZONES.length; index += 1) {
      expect(OCEAN_ZONES[index]?.minDepth).toBe(OCEAN_ZONES[index - 1]?.maxDepth);
    }
  });

  it("clamps zone progress within the given zone", () => {
    const twilight = OCEAN_ZONES.find((zone) => zone.id === "twilight");
    expect(twilight).toBeDefined();
    if (!twilight) return;
    expect(getZoneProgress(100, twilight)).toBe(0);
    expect(getZoneProgress(600, twilight)).toBe(0.5);
    expect(getZoneProgress(2_000, twilight)).toBe(1);
  });
});

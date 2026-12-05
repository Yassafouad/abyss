import type { OceanZone, ZoneId } from "@/types";

const ZONE_SOURCE_NOTE =
  "Depth boundaries follow the commonly used pelagic zone divisions described by NOAA. Boundaries are ecological conventions, not sharp physical transitions; conditions vary by latitude, season and water mass.";

export const OCEAN_ZONES: OceanZone[] = [
  {
    id: "sunlight",
    index: 1,
    name: "Sunlight Zone",
    scientificName: "Epipelagic zone",
    range: "0–200 m",
    minDepth: 0,
    maxDepth: 200,
    entryDepth: 60,
    tagline: "Where the ocean meets the sun",
    description:
      "The sunlit surface layer is the ocean's engine. Light powers photosynthesis, feeding the plankton that anchor most marine food webs. Although it is a thin skin relative to the ocean's full depth, this zone holds extraordinary biodiversity.",
    environment:
      "Turquoise water, waving kelp, sunlit coral gardens and shoals of fish moving through shafts of light.",
    highlights: [
      "Almost all ocean photosynthesis occurs here",
      "Reefs support a quarter of known marine species",
      "Light fades rapidly with depth",
    ],
    education: [
      "Photosynthesis",
      "Coral reef ecosystems",
      "Marine biodiversity",
      "Sunlight penetration",
    ],
    color: "#1f9db0",
    accent: "#78f4db",
    gradient: {
      top: "#16809a",
      bottom: "#052b3b",
      fog: "#073543",
      light: "#c9fbff",
      terrain: "#b8a77a",
    },
    modeled: {
      temperatureC: "18–28 °C typical open ocean",
      visibilityM: "≈ 30 m",
      light: "Bright, attenuated with depth",
    },
    scientificNote: ZONE_SOURCE_NOTE,
  },
  {
    id: "twilight",
    index: 2,
    name: "Twilight Zone",
    scientificName: "Mesopelagic zone",
    range: "200–1,000 m",
    minDepth: 200,
    maxDepth: 1_000,
    entryDepth: 430,
    tagline: "The ocean's living twilight",
    description:
      "Sunlight is too weak for photosynthesis but bright enough to reveal silhouettes. This is the realm of daily vertical migration: each night, billions of animals rise toward the surface to feed, then descend before dawn.",
    environment:
      "Indigo water, drifting marine snow, lanternfish, siphonophores and animals that make their own light.",
    highlights: [
      "The largest animal migration on Earth happens here",
      "Bioluminescence is widespread",
      "Vertical migrators help move carbon downward",
    ],
    education: [
      "Bioluminescence",
      "Vertical migration",
      "Light adaptation",
      "Deep-sea food webs",
    ],
    color: "#0c5f7a",
    accent: "#51dfdc",
    gradient: {
      top: "#073d59",
      bottom: "#031421",
      fog: "#041d2c",
      light: "#70d9ec",
      terrain: "#403f3b",
    },
    modeled: {
      temperatureC: "4–16 °C",
      visibilityM: "≈ 12 m",
      light: "Very low, blue-shifted",
    },
    scientificNote: ZONE_SOURCE_NOTE,
  },
  {
    id: "midnight",
    index: 3,
    name: "Midnight Zone",
    scientificName: "Bathypelagic zone",
    range: "1,000–4,000 m",
    minDepth: 1_000,
    maxDepth: 4_000,
    entryDepth: 2_100,
    tagline: "A world lit only by living things",
    description:
      "No measurable sunlight reaches this zone. Life is sparse but inventive: lures, giant mouths, expanding bodies and low-energy lifestyles have evolved around scarcity. Hydrothermal vents can support entire food webs without sunlight.",
    environment:
      "Near-black water, bioluminescent lures, drifting jellyfish, hydrothermal vent chimneys and ghostly squid.",
    highlights: [
      "No sunlight for photosynthesis",
      "Bioluminescence is one of the few light sources",
      "Chemosynthetic vent ecosystems can thrive here",
    ],
    education: [
      "Pressure",
      "Adaptation to darkness",
      "Deep-sea hunting strategies",
      "Alternative energy sources",
    ],
    color: "#1a2b55",
    accent: "#8f9cff",
    gradient: {
      top: "#07192d",
      bottom: "#01050b",
      fog: "#020912",
      light: "#355aa4",
      terrain: "#1b1d22",
    },
    modeled: {
      temperatureC: "2–4 °C",
      visibilityM: "≈ 5 m ambient",
      light: "No measurable sunlight",
    },
    scientificNote: ZONE_SOURCE_NOTE,
  },
  {
    id: "abyssal",
    index: 4,
    name: "Abyssal Zone",
    scientificName: "Abyssopelagic zone",
    range: "4,000–6,000 m",
    minDepth: 4_000,
    maxDepth: 6_000,
    entryDepth: 5_000,
    tagline: "The quiet floor of the world",
    description:
      "Vast abyssal plains cover much of the deep seafloor. Temperatures hover near freezing, pressure is extreme, and food arrives mostly as marine snow or the occasional carcass sinking from above. Slow, efficient scavengers shape this ecosystem.",
    environment:
      "Endless dark sediment, scattered brittle stars, sea cucumbers and amphipods gathering around rare food falls.",
    highlights: [
      "Abyssal plains are among Earth's largest habitats",
      "Most food falls from the sunlit ocean above",
      "Many animals grow slowly and live long lives",
    ],
    education: [
      "Extreme pressure",
      "Low temperatures",
      "Food scarcity",
      "Abyssal ecosystems",
    ],
    color: "#111b34",
    accent: "#ad9bff",
    gradient: {
      top: "#080d19",
      bottom: "#000205",
      fog: "#010408",
      light: "#203254",
      terrain: "#4b4740",
    },
    modeled: {
      temperatureC: "1–4 °C",
      visibilityM: "≈ 2 m ambient",
      light: "No sunlight",
    },
    scientificNote: ZONE_SOURCE_NOTE,
  },
  {
    id: "hadal",
    index: 5,
    name: "Hadal Zone",
    scientificName: "Hadalpelagic zone",
    range: "6,000–11,000 m",
    minDepth: 6_000,
    maxDepth: 11_000,
    entryDepth: 8_200,
    tagline: "The final frontier",
    description:
      "Named for Hades, the hadal zone exists mostly inside deep-sea trenches. Pressure can exceed 1,000 times that at the surface. Yet life persists: specialised amphipods, snailfish and giant single-celled organisms have adapted to one of Earth's most extreme environments.",
    environment:
      "Sheer trench walls, near-freezing water, sediment-covered ledges and faint pinpricks of biological light.",
    highlights: [
      "Challenger Deep is the deepest known point, about 10,935 m",
      "Hadal habitats occur mainly in trenches",
      "Specialised molecules help cells resist pressure",
    ],
    education: [
      "Ocean trenches",
      "Hadal adaptations",
      "Deep-sea exploration",
      "Extreme environmental conditions",
    ],
    color: "#231b36",
    accent: "#69ffe3",
    gradient: {
      top: "#0a0712",
      bottom: "#000000",
      fog: "#010206",
      light: "#171b35",
      terrain: "#292626",
    },
    modeled: {
      temperatureC: "1–4 °C",
      visibilityM: "≈ 1 m ambient",
      light: "No sunlight",
    },
    scientificNote: ZONE_SOURCE_NOTE,
  },
];

export const ZONE_BY_ID: Record<ZoneId, OceanZone> = OCEAN_ZONES.reduce(
  (acc, zone) => ({ ...acc, [zone.id]: zone }),
  {} as Record<ZoneId, OceanZone>,
);

export const ZONE_IDS = OCEAN_ZONES.map((zone) => zone.id);

export const DEEPEST_OCEAN_DEPTH_M = 10_935;

export const getZoneByDepth = (depth: number): OceanZone => {
  const clamped = Math.max(0, Math.min(DEEPEST_OCEAN_DEPTH_M, depth));
  if (clamped <= 200) return ZONE_BY_ID.sunlight;
  if (clamped <= 1_000) return ZONE_BY_ID.twilight;
  if (clamped <= 4_000) return ZONE_BY_ID.midnight;
  if (clamped <= 6_000) return ZONE_BY_ID.abyssal;
  return ZONE_BY_ID.hadal;
};

export const getZoneProgress = (depth: number, zone: OceanZone): number => {
  const span = zone.maxDepth - zone.minDepth;
  return Math.max(0, Math.min(1, (depth - zone.minDepth) / span));
};

export const SOURCE_ZONE_NOTE = ZONE_SOURCE_NOTE;

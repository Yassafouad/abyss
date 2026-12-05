import type { ScienceTopic, ScientificFact } from "@/types";
import { SOURCES } from "./sources";

export const SCIENTIFIC_FACTS: ScientificFact[] = [
  {
    id: "zone-fact-sunlight",
    zoneId: "sunlight",
    category: "Productivity",
    statement: "The sunlit ocean drives a vast share of Earth's primary production.",
    detail:
      "Phytoplankton, algae and seagrasses use sunlight to make organic matter. The ocean's photosynthesis effectively supports most marine food webs and plays a major role in the global carbon cycle.",
    source: SOURCES.noaaZones,
  },
  {
    id: "zone-fact-twilight",
    zoneId: "twilight",
    category: "Migration",
    statement: "Billions of animals move hundreds of metres every day.",
    detail:
      "Diel vertical migration is the daily journey of lanternfish, krill and many other animals from deep daytime refuges to food-rich surface waters at night — and back again before dawn.",
    source: SOURCES.noaaExploration,
  },
  {
    id: "zone-fact-midnight",
    zoneId: "midnight",
    category: "Light",
    statement: "Below about 1,000 metres, there is no measurable sunlight.",
    detail:
      "The bathypelagic zone is effectively dark. Bioluminescence — light produced by living organisms — becomes a major source of light and is used for hunting, camouflage and communication.",
    source: SOURCES.smithsonianDeepSea,
  },
  {
    id: "zone-fact-abyssal",
    category: "Temperature",
    zoneId: "abyssal",
    statement: "Most deep-ocean water is only a few degrees above freezing.",
    detail:
      "Away from hydrothermal vents, abyssal water is typically around 1–4 °C. Cold, dense water masses can remain isolated from the surface for centuries.",
    source: SOURCES.noaaExploration,
  },
  {
    id: "zone-fact-hadal",
    zoneId: "hadal",
    category: "Exploration",
    statement: "Challenger Deep is about 10,935 metres below the surface.",
    detail:
      "The deepest known point of the ocean, Challenger Deep lies within the Mariana Trench. Only a small number of crewed and robotic dives have reached its full depth.",
    source: SOURCES.noaaExploration,
  },
  {
    id: "fact-pressure",
    category: "Physics",
    statement: "Pressure increases by roughly one atmosphere for every 10 metres of seawater.",
    detail:
      "At 10,000 m, pressure is about 1,000 times surface pressure. The exact value depends on seawater density, which varies slightly with temperature and salinity.",
    source: SOURCES.noaaPressure,
  },
  {
    id: "fact-coral",
    category: "Ecology",
    statement: "Corals are animals that often depend on microscopic algae.",
    detail:
      "Many reef-building corals host zooxanthellae, single-celled algae that photosynthesise inside their tissues. The partnership supplies the coral with energy and helps build calcium-carbonate reefs.",
    source: SOURCES.noaaZones,
  },
  {
    id: "fact-vents",
    category: "Ecology",
    statement: "Hydrothermal vent communities can be powered by chemical energy, not sunlight.",
    detail:
      "Chemosynthetic microbes use chemical reactions involving hydrogen sulfide and other compounds to produce organic matter. Tube worms, crabs and fish can build food webs around this energy source.",
    source: SOURCES.whoi,
  },
  {
    id: "fact-bioluminescence",
    category: "Biology",
    statement: "Bioluminescence is widespread in the deep ocean.",
    detail:
      "Light is produced when a light-emitting molecule, luciferin, reacts with oxygen in the presence of an enzyme. Deep-sea animals use it to lure prey, evade predators and communicate.",
    source: SOURCES.mbari,
  },
  {
    id: "fact-marine-snow",
    category: "Carbon",
    statement: "Marine snow is a slow supply line to the deep sea.",
    detail:
      "Marine snow is made of sinking organic particles, including dead plankton, faecal pellets and mucus. It is the main food source for many deep-sea animals and a route for carbon to reach the seafloor.",
    source: SOURCES.whoi,
  },
  {
    id: "fact-tmao",
    category: "Adaptation",
    statement: "Some hadal animals protect their proteins with a special molecule.",
    detail:
      "Trimethylamine N-oxide (TMAO) helps stabilise proteins under pressure. Its concentration generally rises with habitat depth, and very high levels help explain the limits of fish survival.",
    source: SOURCES.noaaExploration,
  },
  {
    id: "fact-deepest-fish",
    category: "Exploration",
    statement: "A snailfish has been filmed at 8,336 metres.",
    detail:
      "In 2023, a snailfish was filmed in the Izu-Ogasawara Trench at 8,336 m, the deepest fish observation reported at the time. Animals thrive deeper still, but fishes face physiological limits.",
    source: SOURCES.noaaExploration,
  },
  {
    id: "fact-water-color",
    category: "Light",
    statement: "Deep water looks blue because red light is absorbed first.",
    detail:
      "Seawater absorbs longer wavelengths such as red and orange more strongly than blue. As depth increases, the remaining light becomes dominated by blue, and eventually even blue light fades.",
    source: SOURCES.noaaZones,
  },
  {
    id: "fact-currents",
    category: "Climate",
    statement: "The ocean's global circulation redistributes heat around the planet.",
    detail:
      "Wind-driven surface currents and the slower thermohaline circulation connect ocean basins. The ocean stores and moves vast quantities of heat, influencing climates far from the coast.",
    source: SOURCES.whoi,
  },
  {
    id: "fact-plants",
    category: "Productivity",
    statement: "Marine phytoplankton form the base of many open-ocean food webs.",
    detail:
      "These microscopic, drifting organisms photosynthesise near the surface. Their blooms can support zooplankton, fish, seabirds and whales, while a fraction of their carbon sinks into the deep ocean.",
    source: SOURCES.noaaZones,
  },
];

export const FACT_BY_ID = SCIENTIFIC_FACTS.reduce(
  (acc, fact) => ({ ...acc, [fact.id]: fact }),
  {} as Record<string, ScientificFact>,
);

export const SCIENCE_TOPICS: ScienceTopic[] = [
  {
    id: "ocean-layers",
    title: "Ocean layers, from light to trench",
    category: "Structure",
    summary:
      "The ocean is often divided by depth and light: epipelagic, mesopelagic, bathypelagic, abyssopelagic and hadal. These are conventions, not walls.",
    points: [
      "The epipelagic zone (0–200 m) receives enough light for photosynthesis.",
      "The mesopelagic zone (200–1,000 m) has weak light; the bathypelagic (1,000–4,000 m) is effectively dark.",
      "The abyssopelagic zone (4,000–6,000 m) contains broad abyssal plains.",
      "The hadal zone (below 6,000 m) occurs mostly in trenches.",
    ],
    source: SOURCES.noaaZones,
  },
  {
    id: "pressure",
    title: "Water pressure and the shape of deep life",
    category: "Physics",
    summary:
      "Pressure rises by roughly one atmosphere per 10 metres. At hadal depths it can exceed 1,000 atmospheres, yet specialised animals still thrive.",
    points: [
      "Surface pressure is 1 atmosphere.",
      "Seawater pressure increases with depth because of the weight of water above.",
      "Many deep-sea animals have no gas-filled swim bladders and regulate pressure-sensitive molecules in their cells.",
      "TMAO helps stabilise proteins at high pressure, but its usefulness has limits.",
    ],
    source: SOURCES.noaaPressure,
  },
  {
    id: "temperature",
    title: "Why the deep ocean is cold",
    category: "Physics",
    summary:
      "Sunlight warms the surface layer, but most of the ocean is cold, dark and insulated from the atmosphere by the thermocline.",
    points: [
      "The mixed surface layer can be warmed by the sun.",
      "Temperature drops rapidly through the thermocline, often between about 100 and 1,000 m.",
      "Below the thermocline, deep-water temperatures are typically about 1–4 °C.",
      "Hydrothermal vents can create local hot spots in an otherwise cold deep ocean.",
    ],
    source: SOURCES.whoi,
  },
  {
    id: "currents",
    title: "Currents that connect the planet",
    category: "Climate",
    summary:
      "Surface currents are driven largely by winds, while the thermohaline circulation is driven by differences in temperature and salinity. Together they move heat, nutrients and organisms.",
    points: [
      "Western boundary currents such as the Gulf Stream move warm water poleward.",
      "Dense, cold, salty water sinks in high-latitude regions and helps drive deep circulation.",
      "Upwelling brings nutrient-rich deep water to the surface, supporting productive fisheries.",
      "Ocean circulation is an important part of Earth's climate system.",
    ],
    source: SOURCES.whoi,
  },
  {
    id: "food-webs",
    title: "Food webs without sunlight",
    category: "Ecology",
    summary:
      "Most deep-sea food begins as organic matter produced in sunlit surface water. Some vent and seep communities are the exception: their energy begins with chemistry.",
    points: [
      "Marine snow carries particles and carbon downward.",
      "Food falls such as a dead whale or fish can become a temporary feast for scavengers.",
      "Deep-sea food webs are often sparse and slow, but can respond rapidly to carrion.",
      "At hydrothermal vents, chemosynthetic microbes create the base of a different food web.",
    ],
    source: SOURCES.mbari,
  },
  {
    id: "bioluminescence",
    title: "Living light in the dark ocean",
    category: "Biology",
    summary:
      "Bioluminescence is the production of light by a chemical reaction inside a living organism. It is common in the deep sea and serves many different functions.",
    points: [
      "A light-producing molecule, luciferin, reacts with oxygen, often catalysed by an enzyme called luciferase.",
      "Some animals lure prey with light; others use counterillumination to hide their silhouette.",
      "Some release glowing clouds to distract predators.",
      "Not all deep-sea animals are bioluminescent, and not every glow is used in the same way.",
    ],
    source: SOURCES.mbari,
  },
  {
    id: "hydrothermal-vents",
    title: "Hydrothermal vents: chemistry as an energy source",
    category: "Ecology",
    summary:
      "Hydrothermal vents form where seawater meets hot rock beneath the seafloor. Chemosynthetic microbes convert chemical energy into food, supporting dense vent communities.",
    points: [
      "Seawater circulates through fractured seafloor rock, is heated, and rises as mineral-rich fluid.",
      "Sulfide-rich fluid supports chemosynthetic bacteria and archaea.",
      "Vent animals include tube worms, clams, shrimp and crabs, though the community changes with vent conditions.",
      "The first hydrothermal vent ecosystems were discovered in 1977 near the Galápagos Rift.",
    ],
    source: SOURCES.whoi,
  },
  {
    id: "coral-reefs",
    title: "Coral reefs: built by animals",
    category: "Ecology",
    summary:
      "Reef-building corals are colonial animals that deposit calcium carbonate skeletons. Many host symbiotic algae and live in warm, clear, shallow water.",
    points: [
      "Reef-building corals usually depend on zooxanthellae, microscopic algae that supply energy from photosynthesis.",
      "Reefs provide habitat for a very large share of known marine species, despite covering a small area of the ocean floor.",
      "Ocean warming can cause coral bleaching when the symbiosis breaks down.",
      "Coral reefs also help protect coastlines from waves and support coastal economies.",
    ],
    source: SOURCES.noaaZones,
  },
  {
    id: "deep-adaptations",
    title: "Adapting to darkness, pressure and scarcity",
    category: "Biology",
    summary:
      "Deep-sea life is not one single adaptation but a collection of strategies for low light, high pressure, cold water and unpredictable food.",
    points: [
      "Large mouths and expandable stomachs help animals make the most of rare meals.",
      "Bioluminescent lures and counterillumination are common in the twilight and midnight zones.",
      "Low metabolic rates and slow growth help conserve energy.",
      "Deep-sea gigantism occurs in some groups, but it is not universal.",
      "Not all deep-sea animals look alien: many are small, translucent worms, crustaceans and jellies.",
    ],
    source: SOURCES.whoi,
  },
  {
    id: "biodiversity",
    title: "How little we have mapped",
    category: "Exploration",
    summary:
      "Marine species databases contain hundreds of thousands of accepted species, and new deep-sea organisms are still being discovered on almost every major expedition.",
    points: [
      "Taxonomy is continually revised as genetic and morphological evidence improves.",
      "Deep-sea surveys often find species new to science.",
      "Some habitats, especially the deep seafloor, remain poorly sampled compared with coastal waters.",
      "Scientific names in this experience follow accepted databases where possible and cite their sources.",
    ],
    source: SOURCES.worms,
  },
];

export const SCIENCE_TOPIC_BY_ID = SCIENCE_TOPICS.reduce(
  (acc, topic) => ({ ...acc, [topic.id]: topic }),
  {} as Record<string, ScienceTopic>,
);

export const ZONE_FACT_IDS = OCEAN_FACT_IDS();

function OCEAN_FACT_IDS() {
  return ["sunlight", "twilight", "midnight", "abyssal", "hadal"].map(
    (zone) => `zone-fact-${zone}`,
  );
}

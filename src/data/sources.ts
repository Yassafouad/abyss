import type { SourceRef } from "@/types";

export const SOURCES = {
  noaaZones: {
    label: "NOAA Ocean Service — Ocean zones",
    url: "https://oceanservice.noaa.gov/facts/oceanzones.html",
  },
  noaaExploration: {
    label: "NOAA Ocean Exploration",
    url: "https://oceanexplorer.noaa.gov/",
  },
  noaaDeepSea: {
    label: "NOAA Ocean Service — Deep-sea ecosystems",
    url: "https://oceanservice.noaa.gov/facts/deepsea.html",
  },
  noaaPressure: {
    label: "NOAA Ocean Service — How does pressure change with ocean depth?",
    url: "https://oceanservice.noaa.gov/facts/pressure.html",
  },
  noaaFisheries: {
    label: "NOAA Fisheries — Species directory",
    url: "https://www.fisheries.noaa.gov/species-directory",
  },
  smithsonianDeepSea: {
    label: "Smithsonian Ocean — Deep sea",
    url: "https://ocean.si.edu/ecosystems/deep-sea",
  },
  smithsonianLife: {
    label: "Smithsonian Ocean — Ocean life",
    url: "https://ocean.si.edu/ocean-life",
  },
  whoi: {
    label: "Woods Hole Oceanographic Institution — Know your ocean",
    url: "https://www.whoi.edu/know-your-ocean/",
  },
  mbari: {
    label: "MBARI — Monterey Bay Aquarium Research Institute",
    url: "https://www.mbari.org/",
  },
  worms: {
    label: "WoRMS — World Register of Marine Species",
    url: "https://www.marinespecies.org/",
  },
  iucn: {
    label: "IUCN Red List of Threatened Species",
    url: "https://www.iucnredlist.org/",
  },
  fishbase: {
    label: "FishBase — World Wide Web electronic publication",
    url: "https://www.fishbase.se/",
  },
  chnos: {
    label: "Challenger Deep depth study — Nature Communications (2021)",
    url: "https://www.nature.com/articles/s41467-021-23723-7",
  },
} satisfies Record<string, SourceRef>;

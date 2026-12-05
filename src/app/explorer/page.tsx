import type { Metadata } from "next";
import { ExplorerExperience } from "@/components/explorer/ExplorerExperience";

export const metadata: Metadata = {
  title: "Ocean Explorer",
  description:
    "Descend through the ocean's five depth zones in an interactive 3D explorer. Discover marine species, record sightings and explore the science of the deep sea.",
};

export default function ExplorerPage() {
  return <ExplorerExperience />;
}

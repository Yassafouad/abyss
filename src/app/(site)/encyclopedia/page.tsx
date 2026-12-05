import type { Metadata } from "next";
import { EncyclopediaBrowser } from "@/components/encyclopedia/EncyclopediaBrowser";

export const metadata: Metadata = {
  title: "Marine Life Field Guide",
  description:
    "A sourced field guide to 24 marine species, from the sunlit surface to the hadal trenches. Depth ranges, taxonomy, conservation status and scientific references.",
};

export default function EncyclopediaPage() {
  return <EncyclopediaBrowser />;
}

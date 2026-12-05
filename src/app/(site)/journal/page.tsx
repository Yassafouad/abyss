import type { Metadata } from "next";
import { JournalDashboard } from "@/components/journal/JournalDashboard";

export const metadata: Metadata = {
  title: "Discovery Journal",
  description:
    "Your local ABYSS field journal: recorded species, visited depth zones, collected scientific references, quiz results and achievements.",
};

export default function JournalPage() {
  return <JournalDashboard />;
}

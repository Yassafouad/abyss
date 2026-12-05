import type { Metadata } from "next";
import { QuizArena } from "@/components/quizzes/QuizArena";

export const metadata: Metadata = {
  title: "Field Challenges",
  description:
    "Test your marine science knowledge with three sourced quizzes on ocean zones, pressure, bioluminescence, migration and deep-sea adaptation.",
};

export default function QuizzesPage() {
  return <QuizArena />;
}

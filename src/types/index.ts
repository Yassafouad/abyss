export type ZoneId =
  | "sunlight"
  | "twilight"
  | "midnight"
  | "abyssal"
  | "hadal";

export type CameraMode = "free" | "focus" | "cinematic";
export type ExplorationMode = "intro" | "descending" | "exploring";

export type ConservationStatus =
  | "Least Concern"
  | "Near Threatened"
  | "Vulnerable"
  | "Endangered"
  | "Critically Endangered"
  | "Data Deficient"
  | "Not assessed";

export type CreatureModel =
  | "turtle"
  | "clownfish"
  | "manta"
  | "shark"
  | "dolphin"
  | "whale"
  | "octopus"
  | "lanternfish"
  | "vampire-squid"
  | "siphonophore"
  | "hatchetfish"
  | "swordfish"
  | "anglerfish"
  | "giant-squid"
  | "dumbo-octopus"
  | "gulper-eel"
  | "jellyfish"
  | "sea-cucumber"
  | "brittle-star"
  | "amphipod"
  | "grenadier"
  | "snailfish"
  | "hadal-amphipod"
  | "xenophyophore";

export interface SourceRef {
  label: string;
  url: string;
}

export interface CreatureTaxonomy {
  phylum: string;
  class: string;
  order?: string;
  family?: string;
}

export interface DepthRange {
  min: number;
  max: number;
  display: string;
  note?: string;
}

export interface Creature {
  id: string;
  slug: string;
  commonName: string;
  scientificName: string;
  zoneId: ZoneId;
  additionalZoneIds?: ZoneId[];
  taxonomy: CreatureTaxonomy;
  habitat: string;
  depthRange: DepthRange;
  diet: string;
  size: string;
  conservation: {
    status: ConservationStatus;
    verified: boolean;
    note?: string;
  };
  summary: string;
  facts: string[];
  model: CreatureModel;
  accent: string;
  related: string[];
  sources: SourceRef[];
  discoveryPoints: number;
}

export interface OceanZone {
  id: ZoneId;
  index: number;
  name: string;
  scientificName: string;
  range: string;
  minDepth: number;
  maxDepth: number;
  entryDepth: number;
  tagline: string;
  description: string;
  environment: string;
  highlights: string[];
  education: string[];
  color: string;
  accent: string;
  gradient: {
    top: string;
    bottom: string;
    fog: string;
    light: string;
    terrain: string;
  };
  modeled: {
    temperatureC: string;
    visibilityM: string;
    light: string;
  };
  scientificNote: string;
}

export interface ScienceTopic {
  id: string;
  title: string;
  category: string;
  summary: string;
  points: string[];
  source: SourceRef;
}

export interface ScientificFact {
  id: string;
  zoneId?: ZoneId;
  category: string;
  statement: string;
  detail: string;
  source: SourceRef;
}

export interface QuizOption {
  id: string;
  text: string;
}

interface QuizQuestionBase {
  id: string;
  prompt: string;
  explanation: string;
  difficulty: "beginner" | "intermediate" | "advanced";
}

export interface MultipleChoiceQuestion extends QuizQuestionBase {
  type: "multiple-choice";
  options: QuizOption[];
  correctOptionId: string;
}

export interface TrueFalseQuestion extends QuizQuestionBase {
  type: "true-false";
  correctAnswer: boolean;
}

export interface IdentifyQuestion extends QuizQuestionBase {
  type: "identify";
  creatureOptions: string[];
  correctCreatureId: string;
}

export interface MatchQuestion extends QuizQuestionBase {
  type: "match";
  pairs: Array<{ creatureId: string; zoneId: ZoneId }>;
}

export type QuizQuestion =
  | MultipleChoiceQuestion
  | TrueFalseQuestion
  | IdentifyQuestion
  | MatchQuestion;

export interface Quiz {
  id: string;
  title: string;
  subtitle: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  accent: string;
  questionIds: string[];
  xpPerCorrect: number;
}

export type QuizAnswer = string | boolean | Record<string, ZoneId>;

export interface QuizResult {
  bestScore: number;
  total: number;
  attempts: number;
  lastCompletedAt: string;
}

export interface AchievementContext {
  discoveredCount: number;
  discoveredCreatureIds: string[];
  visitedZoneIds: ZoneId[];
  completedQuizIds: string[];
  quizResults: Record<string, QuizResult>;
  collectedFactIds: string[];
  maxDepth: number;
  totalDives: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: "exploration" | "discovery" | "learning";
  icon:
    | "compass"
    | "sun"
    | "moon"
    | "wave"
    | "binoculars"
    | "telescope"
    | "microscope"
    | "fish"
    | "graduation"
    | "crown";
  tier: "bronze" | "silver" | "gold";
  xp: number;
  isUnlocked: (context: AchievementContext) => boolean;
  progress: (context: AchievementContext) => { current: number; target: number };
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  kind: "discovery" | "achievement" | "info";
  accent?: string;
}

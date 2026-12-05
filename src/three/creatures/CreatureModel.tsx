"use client";

import type { CreatureModel as CreatureModelId } from "@/types";
import {
  DolphinModel,
  MantaModel,
  SharkModel,
  TurtleModel,
  WhaleModel,
} from "./MegaModels";
import {
  DumboOctopusModel,
  GiantSquidModel,
  OctopusModel,
  VampireSquidModel,
} from "./CephalopodModels";
import {
  AnglerfishModel,
  ClownfishModel,
  GrenadierModel,
  GulperEelModel,
  HatchetfishModel,
  LanternfishModel,
  SnailfishModel,
  SwordfishModel,
} from "./FishModels";
import {
  AmphipodModel,
  BrittleStarModel,
  JellyfishModel,
  SeaCucumberModel,
  SiphonophoreModel,
  XenophyophoreModel,
} from "./InvertebrateModels";

interface CreatureModelProps {
  model: CreatureModelId;
  accent: string;
}

export function CreatureModel({ model, accent }: CreatureModelProps) {
  switch (model) {
    case "turtle":
      return <TurtleModel accent={accent} />;
    case "manta":
      return <MantaModel accent={accent} />;
    case "shark":
      return <SharkModel accent={accent} />;
    case "dolphin":
      return <DolphinModel accent={accent} />;
    case "whale":
      return <WhaleModel accent={accent} />;
    case "octopus":
      return <OctopusModel accent={accent} />;
    case "vampire-squid":
      return <VampireSquidModel accent={accent} />;
    case "giant-squid":
      return <GiantSquidModel accent={accent} />;
    case "dumbo-octopus":
      return <DumboOctopusModel accent={accent} />;
    case "clownfish":
      return <ClownfishModel accent={accent} />;
    case "lanternfish":
      return <LanternfishModel accent={accent} />;
    case "hatchetfish":
      return <HatchetfishModel accent={accent} />;
    case "swordfish":
      return <SwordfishModel accent={accent} />;
    case "anglerfish":
      return <AnglerfishModel accent={accent} />;
    case "gulper-eel":
      return <GulperEelModel accent={accent} />;
    case "grenadier":
      return <GrenadierModel accent={accent} />;
    case "snailfish":
      return <SnailfishModel accent={accent} />;
    case "jellyfish":
      return <JellyfishModel accent={accent} />;
    case "siphonophore":
      return <SiphonophoreModel accent={accent} />;
    case "sea-cucumber":
      return <SeaCucumberModel accent={accent} />;
    case "brittle-star":
      return <BrittleStarModel accent={accent} />;
    case "amphipod":
      return <AmphipodModel accent={accent} variant="abyssal" />;
    case "hadal-amphipod":
      return <AmphipodModel accent={accent} variant="hadal" />;
    case "xenophyophore":
      return <XenophyophoreModel accent={accent} />;
    default:
      return null;
  }
}

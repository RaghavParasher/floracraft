export type PlantId =
  | "tomato"
  | "basil"
  | "marigold"
  | "lavender"
  | "strawberry"
  | "mint"
  | "rosemary"
  | "sunflower"
  | "zucchini"
  | "spinach";

export type SunLevel = "full" | "partial";
export type WaterLevel = "low" | "medium" | "high";
export type PlantRole = "crop" | "pollinator" | "pest_shield" | "ground_cover";

export interface PlantSpecies {
  id: PlantId;
  name: string;
  latinName: string;
  role: PlantRole;
  sunNeed: SunLevel;
  waterNeed: WaterLevel;
  pollinatorValue: number; // 1..10
  pestDefenseValue: number; // 1..10
  daysToHarvest: string;
  friends: Partial<Record<PlantId, string>>;
  foes: Partial<Record<PlantId, string>>;
  careTip: string;
  accentHex: string;
}

export interface GardenEnvironment {
  sunExposure: SunLevel;
  moistureRegime: WaterLevel;
}

export interface GardenEvaluation {
  plantedCount: number;
  healthScore: number; // 0..100
  pollinatorScore: number; // 0..100
  pestDefenseScore: number; // 0..100
  sunFitPct: number;
  waterFitPct: number;
  synergies: Array<{
    pairLabel: string;
    reason: string;
    cells: [number, number];
  }>;
  conflicts: Array<{
    pairLabel: string;
    reason: string;
    cells: [number, number];
  }>;
  cellStatuses: Array<"empty" | "thriving" | "neutral" | "stressed">;
  wateringSummary: string;
}

export interface LeafDiagnosis {
  condition: string;
  severity: "mild" | "moderate" | "urgent";
  confidencePct: number;
  explanation: string;
  organicSteps: string[];
  preventionTip: string;
}

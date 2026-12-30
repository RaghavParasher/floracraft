import { PLANT_CATALOG } from "./plants.ts";
import type {
  GardenEnvironment,
  GardenEvaluation,
  LeafDiagnosis,
  PlantId
} from "./types.ts";

export const BED_COLS = 5;
export const BED_ROWS = 4;

/**
 * Evaluates a 5x4 garden bed for companion synergies, allelopathic conflicts,
 * pollinator density, pest deterrence, and sun/moisture harmony.
 */
export function evaluateGardenBed(
  cells: Array<PlantId | null>,
  env: GardenEnvironment
): GardenEvaluation {
  const plantedIndices = cells
    .map((id, idx) => (id ? idx : -1))
    .filter((idx) => idx !== -1);

  if (plantedIndices.length === 0) {
    return {
      plantedCount: 0,
      healthScore: 0,
      pollinatorScore: 0,
      pestDefenseScore: 0,
      sunFitPct: 100,
      waterFitPct: 100,
      synergies: [],
      conflicts: [],
      cellStatuses: cells.map(() => "empty"),
      wateringSummary: "Select a plant on the left and click any soil tile to begin designing."
    };
  }

  const synergies: GardenEvaluation["synergies"] = [];
  const conflicts: GardenEvaluation["conflicts"] = [];
  const cellBonus = new Array<number>(cells.length).fill(0);
  const seenPairs = new Set<string>();

  // Check 4-directional orthogonal neighbors for direct companion interactions
  const dirs = [
    [1, 0],
    [0, 1]
  ];

  for (let r = 0; r < BED_ROWS; r++) {
    for (let c = 0; c < BED_COLS; c++) {
      const idxA = r * BED_COLS + c;
      const idA = cells[idxA];
      if (!idA) continue;
      const plantA = PLANT_CATALOG[idA];

      for (const [dc, dr] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= BED_ROWS || nc >= BED_COLS) continue;
        const idxB = nr * BED_COLS + nc;
        const idB = cells[idxB];
        if (!idB || idA === idB) continue;

        const plantB = PLANT_CATALOG[idB];
        const pairKey = [idxA, idxB].sort((a, b) => a - b).join("-");
        if (seenPairs.has(pairKey)) continue;
        seenPairs.add(pairKey);

        const friendReason = plantA.friends[idB] || plantB.friends[idA];
        if (friendReason) {
          synergies.push({
            pairLabel: `${plantA.name} + ${plantB.name}`,
            reason: friendReason,
            cells: [idxA, idxB]
          });
          cellBonus[idxA] += 1;
          cellBonus[idxB] += 1;
        }

        const foeReason = plantA.foes[idB] || plantB.foes[idA];
        if (foeReason) {
          conflicts.push({
            pairLabel: `${plantA.name} × ${plantB.name}`,
            reason: foeReason,
            cells: [idxA, idxB]
          });
          cellBonus[idxA] -= 2;
          cellBonus[idxB] -= 2;
        }
      }
    }
  }

  let sunMatches = 0;
  let waterMatches = 0;
  let pollinatorSum = 0;
  let pestSum = 0;

  const cellStatuses: GardenEvaluation["cellStatuses"] = cells.map((id, idx) => {
    if (!id) return "empty";
    const p = PLANT_CATALOG[id];
    const sunOk = p.sunNeed === env.sunExposure || (env.sunExposure === "full" && p.sunNeed === "partial");
    const waterOk =
      p.waterNeed === env.moistureRegime ||
      (p.waterNeed === "medium" && env.moistureRegime !== "low");

    if (sunOk) sunMatches += 1;
    if (waterOk) waterMatches += 1;
    pollinatorSum += p.pollinatorValue;
    pestSum += p.pestDefenseValue;

    if (cellBonus[idx] < 0 || !waterOk || !sunOk) return "stressed";
    if (cellBonus[idx] > 0 && sunOk && waterOk) return "thriving";
    return "neutral";
  });

  const count = plantedIndices.length;
  const sunFitPct = Math.round((sunMatches / count) * 100);
  const waterFitPct = Math.round((waterMatches / count) * 100);
  const pollinatorScore = Math.min(100, Math.round((pollinatorSum / (count * 8.5)) * 100));
  const pestDefenseScore = Math.min(100, Math.round((pestSum / (count * 8.0)) * 100));

  const rawHealth =
    55 +
    synergies.length * 6 -
    conflicts.length * 14 +
    (sunFitPct - 70) * 0.25 +
    (waterFitPct - 70) * 0.25;
  const healthScore = Math.min(100, Math.max(15, Math.round(rawHealth)));

  const wateringSummary =
    env.moistureRegime === "low"
      ? "Deep soak every 5–7 days; keep topsoil dry between waterings for drought-hardy herbs."
      : env.moistureRegime === "medium"
      ? "Water evenly 3x/week in the early morning (~2.5 cm/week) with organic straw mulch."
      : "Keep soil consistently moist (every 1–2 days in warm weather) at the root zone.";

  return {
    plantedCount: count,
    healthScore,
    pollinatorScore,
    pestDefenseScore,
    sunFitPct,
    waterFitPct,
    synergies,
    conflicts,
    cellStatuses,
    wateringSummary
  };
}

export const SYMPTOM_PRESETS: Array<{ id: string; label: string; text: string }> = [
  {
    id: "yellow-lower",
    label: "Yellowing lower leaves",
    text: "Older lower leaves are turning pale yellow uniformly while upper growth looks small."
  },
  {
    id: "white-powder",
    label: "White powdery spots",
    text: "Dusty white powdery patches spreading across upper leaf surfaces after humid nights."
  },
  {
    id: "curled-sticky",
    label: "Curling leaves + sticky sap",
    text: "New shoots are curling downward with tiny green bugs and sticky shiny honeydew."
  },
  {
    id: "droop-wet",
    label: "Wilting despite wet soil",
    text: "Leaves look limp and yellowing even though the potting soil is still soaked."
  },
  {
    id: "crispy-tips",
    label: "Brown crispy leaf edges",
    text: "Leaf tips and margins are turning dry brown and crisp indoors."
  }
];

export function diagnoseLeafSymptom(symptomText: string): LeafDiagnosis {
  const lower = symptomText.toLowerCase();

  if (/(powdery|white dust|white patch|mildew|fuzzy white)/.test(lower)) {
    return {
      condition: "Powdery Mildew (Fungal)",
      severity: "moderate",
      confidencePct: 93,
      explanation:
        "Surface fungus triggered by warm days, cool humid nights, and crowded airflow between leaves.",
      organicSteps: [
        "Prune heavily coated leaves cleanly (do not compost infected foliage).",
        "Mist tops and undersides with 1 tsp potassium bicarbonate + 1 tsp castile soap per liter of water.",
        "Water strictly at soil level in the morning and thin crowded stems for airflow."
      ],
      preventionTip:
        "Pair susceptible crops with airy spacing and avoid overhead evening watering."
    };
  }

  if (/(aphid|tiny bug|sticky|honeydew|curling|mites|whitefly)/.test(lower)) {
    return {
      condition: "Aphid or Sap-Sucking Insect Colony",
      severity: "moderate",
      confidencePct: 91,
      explanation:
        "Soft-bodied insects cluster under tender shoots, sucking sap and leaving sticky honeydew.",
      organicSteps: [
        "Blast undersides of leaves with a firm morning stream of plain water to dislodge colonies.",
        "Apply cold-pressed Neem oil emulsion at dusk (avoiding open flowers so bees stay safe).",
        "Plant French Marigold or Sweet Basil nearby to recruit predatory ladybugs and hoverflies."
      ],
      preventionTip:
        "Avoid excessive fast-release nitrogen fertilizer, which produces overly soft aphid-magnet shoots."
    };
  }

  if (/(wet|soaked|soggy|mushy|root rot|overwater|limp.*wet)/.test(lower)) {
    return {
      condition: "Overwatering & Root Hypoxia",
      severity: "urgent",
      confidencePct: 90,
      explanation:
        "Waterlogged pores suffocate roots so they can no longer absorb oxygen or water—mimicking drought wilt.",
      organicSteps: [
        "Pause watering immediately and verify drainage holes are completely unblocked.",
        "Gently aerate the top 2 cm of soil and blend in coarse perlite or pine bark if potted.",
        "Trim blackened, mushy roots cleanly before repotting into fresh well-draining mix."
      ],
      preventionTip:
        "Use the finger test: only water when the top 3–5 cm of soil feels dry."
    };
  }

  if (/(brown.*tip|crispy|dry edge|humidity|salt burn)/.test(lower)) {
    return {
      condition: "Low Humidity or Mineral Salt Accumulation",
      severity: "mild",
      confidencePct: 88,
      explanation:
        "Dry indoor air or fertilizer mineral buildup pulls moisture out of delicate leaf margins.",
      organicSteps: [
        "Flush potted soil slowly with lukewarm filtered or rainwater to leach excess salts.",
        "Group plants together over a pebble tray or move away from direct heater/AC vents.",
        "Trim only the brown crispy margins following the natural leaf curve."
      ],
      preventionTip:
        "Fertilize at half strength during active spring/summer growth only."
    };
  }

  if (/(yellow|pale|chlorosis|nitrogen)/.test(lower)) {
    return {
      condition: "Nitrogen or Micronutrient Deficiency",
      severity: "mild",
      confidencePct: 89,
      explanation:
        "Plants move mobile nitrogen from older lower leaves up to new shoots, turning lower foliage uniformly pale yellow.",
      organicSteps: [
        "Top-dress the soil with 2 cm of aged worm castings or rich finished compost.",
        "Feed gently with diluted kelp/fish emulsion or compost tea every 10–14 days.",
        "Check soil pH (target 6.2–6.8) so roots can actually unlock soil nutrients."
      ],
      preventionTip:
        "Mulch beds with shredded leaves or compost each season to sustain slow-release microbes."
    };
  }

  return {
    condition: "General Environmental Stress Check",
    severity: "mild",
    confidencePct: 82,
    explanation:
      "Symptoms suggest a balance check across sunlight hours, root drainage, and leaf-underside inspection.",
    organicSteps: [
      "Inspect leaf undersides with a magnifying lens for tiny pests or webbing.",
      "Check moisture 4 cm deep before watering and ensure 6+ hours of matched light.",
      "Add 2 cm of organic compost mulch to buffer soil temperature and moisture."
    ],
    preventionTip:
      "Keep a weekly photo log of new leaves—new growth tells the truest health story."
  };
}

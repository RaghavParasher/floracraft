import assert from "node:assert/strict";
import test from "node:test";
import { diagnoseLeafSymptom, evaluateGardenBed } from "../src/lib/botany/gardenEngine.ts";
import { GARDEN_PRESETS } from "../src/lib/botany/plants.ts";
import type { PlantId } from "../src/lib/botany/types.ts";

test("evaluateGardenBed detects Tomato + Basil + Marigold synergies and high health score", () => {
  const preset = GARDEN_PRESETS[0];
  const evalRes = evaluateGardenBed(preset.cells, {
    sunExposure: preset.sunExposure,
    moistureRegime: preset.moistureRegime
  });

  assert.ok(evalRes.plantedCount > 10);
  assert.equal(evalRes.conflicts.length, 0);
  assert.ok(evalRes.synergies.length >= 4);
  assert.ok(evalRes.healthScore >= 85);
});

test("evaluateGardenBed flags allelopathic Mint + Basil and moisture Lavender + Spinach conflicts", () => {
  const cells: Array<PlantId | null> = new Array(20).fill(null);
  cells[0] = "mint";
  cells[1] = "basil";
  cells[5] = "lavender";
  cells[6] = "spinach";

  const evalRes = evaluateGardenBed(cells, {
    sunExposure: "full",
    moistureRegime: "medium"
  });

  assert.equal(evalRes.conflicts.length, 2);
  assert.ok(evalRes.conflicts.some((c) => c.pairLabel.includes("Peppermint")));
  assert.ok(evalRes.conflicts.some((c) => c.pairLabel.includes("Lavender")));
});

test("evaluateGardenBed handles empty bed cleanly with zero errors", () => {
  const empty = new Array<PlantId | null>(20).fill(null);
  const res = evaluateGardenBed(empty, { sunExposure: "full", moistureRegime: "medium" });
  assert.equal(res.plantedCount, 0);
  assert.equal(res.healthScore, 0);
  assert.equal(res.synergies.length, 0);
});

test("diagnoseLeafSymptom identifies Powdery Mildew, Aphids, and Overwatering organically", () => {
  const mildew = diagnoseLeafSymptom("Dusty white powdery spots on upper leaves");
  assert.ok(mildew.condition.includes("Powdery Mildew"));
  assert.ok(mildew.organicSteps.length >= 3);

  const aphids = diagnoseLeafSymptom("Curling new shoots with sticky honeydew bugs");
  assert.ok(aphids.condition.includes("Aphid"));

  const overwater = diagnoseLeafSymptom("Wilting leaves even though soil is soaked");
  assert.equal(overwater.severity, "urgent");
});

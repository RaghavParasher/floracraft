import assert from "node:assert/strict";
import test from "node:test";
import {
  SYMPTOM_PRESETS,
  diagnoseLeafSymptom,
  evaluateGardenBed
} from "../src/lib/botany/gardenEngine.ts";
import { GARDEN_PRESETS } from "../src/lib/botany/plants.ts";
import type { PlantId } from "../src/lib/botany/types.ts";

test("All 3 curated garden presets have zero conflicts and 100% sun/moisture fit", () => {
  for (const preset of GARDEN_PRESETS) {
    const evalRes = evaluateGardenBed(preset.cells, {
      sunExposure: preset.sunExposure,
      moistureRegime: preset.moistureRegime
    });
    assert.equal(evalRes.conflicts.length, 0, `${preset.id} had conflicts`);
    assert.equal(evalRes.sunFitPct, 100, `${preset.id} sunFitPct < 100`);
    assert.equal(evalRes.waterFitPct, 100, `${preset.id} waterFitPct < 100`);
    assert.ok(evalRes.synergies.length >= 4, `${preset.id} missing synergies`);
  }
});

test("evaluateGardenBed flags sunlight stress, Mint + Basil conflict & Lavender + Spinach mismatch", () => {
  const cells: Array<PlantId | null> = new Array(20).fill(null);
  cells[0] = "mint";
  cells[1] = "basil";
  cells[5] = "lavender";
  cells[6] = "spinach";
  cells[10] = "tomato";

  const evalRes = evaluateGardenBed(cells, {
    sunExposure: "partial",
    moistureRegime: "medium"
  });

  assert.equal(evalRes.conflicts.length, 3);
  assert.ok(evalRes.conflicts.some((c) => c.pairLabel.includes("Peppermint")));
  assert.ok(evalRes.conflicts.some((c) => c.pairLabel.includes("Lavender × Baby Spinach")));
  assert.ok(evalRes.conflicts.some((c) => c.pairLabel.includes("Lavender × Heirloom Tomato")));
  // Tomato requires full sun -> stressed in partial shade
  assert.equal(evalRes.cellStatuses[10], "stressed");
});

test("evaluateGardenBed handles empty bed cleanly with zero errors", () => {
  const empty = new Array<PlantId | null>(20).fill(null);
  const res = evaluateGardenBed(empty, { sunExposure: "full", moistureRegime: "medium" });
  assert.equal(res.plantedCount, 0);
  assert.equal(res.healthScore, 0);
  assert.equal(res.synergies.length, 0);
});

test("diagnoseLeafSymptom handles all 5 symptom presets with organic treatments", () => {
  for (const preset of SYMPTOM_PRESETS) {
    const diag = diagnoseLeafSymptom(preset.text);
    assert.ok(diag.condition.length > 3);
    assert.ok(diag.organicSteps.length >= 3);
    assert.ok(diag.confidencePct >= 80);
  }
});

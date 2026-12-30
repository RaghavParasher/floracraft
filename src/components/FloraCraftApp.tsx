"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  Droplets,
  Eraser,
  Flower2,
  HeartHandshake,
  Leaf,
  Printer,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Trash2
} from "lucide-react";
import { LeafDoctor } from "@/components/LeafDoctor";
import { PlantIllustration } from "@/components/PlantIllustration";
import { BED_COLS, evaluateGardenBed } from "@/lib/botany/gardenEngine";
import { GARDEN_PRESETS, PLANT_CATALOG, PLANT_LIST } from "@/lib/botany/plants";
import type { GardenEnvironment, PlantId } from "@/lib/botany/types";

type ActiveTab = "studio" | "doctor" | "guide";

const STORAGE_KEY = "floracraft_bed_v1";

export function FloraCraftApp() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("studio");
  const [cells, setCells] = useState<Array<PlantId | null>>(GARDEN_PRESETS[0].cells);
  const [env, setEnv] = useState<GardenEnvironment>({
    sunExposure: GARDEN_PRESETS[0].sunExposure,
    moistureRegime: GARDEN_PRESETS[0].moistureRegime
  });
  const [selectedBrush, setSelectedBrush] = useState<PlantId | "erase">("basil");
  const [inspectedCellIdx, setInspectedCellIdx] = useState<number | null>(1);
  const [highlightedCells, setHighlightedCells] = useState<[number, number] | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        cells?: Array<PlantId | null>;
        env?: GardenEnvironment;
      };
      if (Array.isArray(parsed.cells) && parsed.cells.length === 20 && parsed.env) {
        setCells(parsed.cells);
        setEnv(parsed.env);
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ cells, env }));
    } catch {
      // Ignore quota errors
    }
  }, [cells, env]);

  const evaluation = useMemo(() => evaluateGardenBed(cells, env), [cells, env]);

  function handleTileClick(idx: number) {
    setInspectedCellIdx(idx);
    setCells((prev) =>
      prev.map((curr, i) => {
        if (i !== idx) return curr;
        if (selectedBrush === "erase") return null;
        return curr === selectedBrush ? null : selectedBrush;
      })
    );
  }

  function applyPreset(presetId: string) {
    const preset = GARDEN_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setCells([...preset.cells]);
    setEnv({
      sunExposure: preset.sunExposure,
      moistureRegime: preset.moistureRegime
    });
  }

  function exportGardenPlan() {
    const plantedSummary = cells
      .map((id, idx) => {
        if (!id) return null;
        const r = Math.floor(idx / BED_COLS) + 1;
        const c = (idx % BED_COLS) + 1;
        const p = PLANT_CATALOG[id];
        return `- Row ${r}, Col ${c}: **${p.name}** (*${p.latinName}*) — ${p.careTip}`;
      })
      .filter(Boolean)
      .join("\n");

    const md = `# FloraCraft Garden Blueprint

- **Environment:** ${env.sunExposure === "full" ? "Full Sun" : "Partial Shade"} · ${env.moistureRegime} moisture
- **Garden Health Score:** ${evaluation.healthScore}/100
- **Pollinator Score:** ${evaluation.pollinatorScore}/100
- **Natural Pest Defense:** ${evaluation.pestDefenseScore}/100

## Watering Plan
${evaluation.wateringSummary}

## Planted Layout (5 × 4 Raised Bed)
${plantedSummary || "- Empty bed"}

## Active Companion Synergies (${evaluation.synergies.length})
${
  evaluation.synergies.length > 0
    ? evaluation.synergies.map((s) => `- **${s.pairLabel}:** ${s.reason}`).join("\n")
    : "- None yet"
}

## Conflicts to Resolve (${evaluation.conflicts.length})
${
  evaluation.conflicts.length > 0
    ? evaluation.conflicts.map((c) => `- **${c.pairLabel}:** ${c.reason}`).join("\n")
    : "- Zero conflicts detected!"
}
`;
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "floracraft-garden-blueprint.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  const ringCircumference = 2 * Math.PI * 26;
  const ringOffset =
    ringCircumference - (evaluation.healthScore / 100) * ringCircumference;

  const inspectedPlant =
    inspectedCellIdx !== null && cells[inspectedCellIdx]
      ? PLANT_CATALOG[cells[inspectedCellIdx]!]
      : null;

  return (
    <div className="min-h-screen bg-[#f5f2ea] text-[#133426]">
      {/* Print-Only Header */}
      <div className="hidden print:block border-b border-[#d6cfc0] px-6 py-4 mb-4">
        <div className="font-serif text-xl font-bold text-[#133426]">
          FloraCraft — Permaculture Companion Bed Blueprint
        </div>
        <div className="text-xs text-[#4b6356]">
          {evaluation.plantedCount} plants · Health Score {evaluation.healthScore}/100
        </div>
      </div>

      {/* Top Botanical Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[#e3ddd0] bg-[#faf8f2]/92 backdrop-blur-md no-print">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1b4d38] to-[#4b7f52] text-[#f5f2ea] shadow-sm">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-lg font-bold tracking-tight text-[#133426]">
                  FloraCraft
                </span>
                <span className="rounded-full border border-[#4b7f52]/30 bg-[#eaf3ec] px-2.5 py-0.5 text-[11px] font-medium text-[#245937]">
                  Botanical Studio
                </span>
              </div>
              <p className="text-xs text-[#546b5e]">
                Companion Permaculture Planner, Pollinator Metrics &amp; Organic Leaf Doctor
              </p>
            </div>
          </div>

          {/* Center Tabs */}
          <nav className="inline-flex rounded-2xl border border-[#dfd8ca] bg-[#efebe0] p-1 text-xs">
            {[
              { id: "studio", label: "Garden Studio", icon: Flower2 },
              { id: "doctor", label: "Leaf Doctor", icon: Leaf },
              { id: "guide", label: "Field Guide", icon: BookOpen }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as ActiveTab)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-semibold transition ${
                    active
                      ? "bg-[#fdfcf8] text-[#133426] shadow-sm"
                      : "text-[#51685b] hover:text-[#133426]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={exportGardenPlan}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#dfd8ca] bg-[#fdfcf8] px-3 py-2 font-medium text-[#1e4030] hover:bg-white"
            >
              <Download className="h-3.5 w-3.5" />
              Blueprint
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#133426] px-3.5 py-2 font-semibold text-[#f5f2ea] shadow-sm hover:bg-[#1b4634]"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-6">
        {/* TAB 1: GARDEN STUDIO */}
        {activeTab === "studio" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Botanical Palette */}
            <aside className="lg:col-span-3 space-y-4 no-print">
              <div className="rounded-3xl border border-[#e3ddd0] bg-[#fdfcf8] p-4 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-base font-bold text-[#133426]">
                    Botanical Palette
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSelectedBrush("erase")}
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition ${
                      selectedBrush === "erase"
                        ? "border-[#c46845] bg-[#c46845]/15 text-[#9e4727]"
                        : "border-[#dfd8ca] bg-[#f5f2ea] text-[#4e6458] hover:text-[#133426]"
                    }`}
                  >
                    <Eraser className="h-3 w-3" />
                    Dig Up
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
                  {PLANT_LIST.map((plant) => {
                    const active = selectedBrush === plant.id;
                    return (
                      <button
                        key={plant.id}
                        type="button"
                        onClick={() => setSelectedBrush(plant.id)}
                        className={`flex items-center gap-2.5 rounded-2xl border p-2 text-left transition ${
                          active
                            ? "border-[#133426] bg-[#eaf3ec] shadow-sm"
                            : "border-[#eae4d7] bg-[#f9f7f1] hover:border-[#4b7f52]/50"
                        }`}
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-[#e6e0d4]">
                          <PlantIllustration id={plant.id} className="h-7 w-7" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-semibold text-[#133426]">
                            {plant.name}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-[#5c7266]">
                            <span>{plant.sunNeed === "full" ? "☀ Full" : "⛅ Part"}</span>
                            <span>·</span>
                            <span>
                              {plant.waterNeed === "low"
                                ? "Dry"
                                : plant.waterNeed === "medium"
                                ? "Med H₂O"
                                : "Moist"}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Center Interactive Raised Soil Bed */}
            <section className="lg:col-span-5 space-y-4">
              {/* Presets & Microclimate Bar */}
              <div className="rounded-3xl border border-[#e3ddd0] bg-[#fdfcf8] p-4 shadow-sm space-y-3 no-print">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#546b5e]">
                    Curated Guild Presets
                  </span>
                  <button
                    type="button"
                    onClick={() => setCells(new Array(20).fill(null))}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9e4727] hover:underline"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear Bed
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {GARDEN_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset.id)}
                      className="rounded-full border border-[#dfd8ca] bg-[#f5f2ea] px-3 py-1 text-[11px] font-medium text-[#1b4634] hover:border-[#133426] hover:bg-[#eaf3ec] transition"
                    >
                      {preset.name}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-[#ece7dc] pt-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <Sun className="h-3.5 w-3.5 text-[#d99b26]" />
                    <select
                      value={env.sunExposure}
                      onChange={(e) =>
                        setEnv((prev) => ({
                          ...prev,
                          sunExposure: e.target.value as GardenEnvironment["sunExposure"]
                        }))
                      }
                      className="rounded-lg border border-[#dfd8ca] bg-[#f8f6f0] px-2 py-1 text-xs font-medium text-[#133426]"
                    >
                      <option value="full">Full Sun (6+ hrs)</option>
                      <option value="partial">Partial Shade (3–5 hrs)</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Droplets className="h-3.5 w-3.5 text-[#3b82f6]" />
                    <select
                      value={env.moistureRegime}
                      onChange={(e) =>
                        setEnv((prev) => ({
                          ...prev,
                          moistureRegime: e.target.value as GardenEnvironment["moistureRegime"]
                        }))
                      }
                      className="rounded-lg border border-[#dfd8ca] bg-[#f8f6f0] px-2 py-1 text-xs font-medium text-[#133426]"
                    >
                      <option value="low">Dry / Xeriscape</option>
                      <option value="medium">Balanced Moisture</option>
                      <option value="high">Consistent Moist</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Cedar-Framed Raised Bed Canvas */}
              <div className="relative rounded-[28px] border-[6px] border-[#9e6b43] bg-gradient-to-b from-[#3b2c22] to-[#2c2019] p-4 shadow-[0_18px_40px_-18px_rgba(38,24,14,0.55)]">
                {/* Floating Pollinator Indicator */}
                {evaluation.pollinatorScore >= 70 && (
                  <div className="animate-pollinator pointer-events-none absolute -top-3 right-5 inline-flex items-center gap-1.5 rounded-full border border-[#eab308]/60 bg-[#fef9c3] px-3 py-1 text-[11px] font-semibold text-[#854d0e] shadow">
                    <Sparkles className="h-3 w-3 text-[#ca8a04]" />
                    Pollinators Thriving
                  </div>
                )}

                <div className="mb-3 flex items-center justify-between text-[11px] text-[#e7dccf]">
                  <span>Click any soil plot to plant or remove</span>
                  <span className="font-mono">{evaluation.plantedCount}/20 plots</span>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {cells.map((plantId, idx) => {
                    const status = evaluation.cellStatuses[idx];
                    const selected = inspectedCellIdx === idx;
                    const plant = plantId ? PLANT_CATALOG[plantId] : null;

                    let ringClass = "border-[#544033] bg-[#36281f]/80 hover:border-[#8c6b53]";
                    if (status === "thriving") {
                      ringClass =
                        "border-emerald-400/70 bg-[#2f3b2c] shadow-[inset_0_0_12px_rgba(52,211,153,0.22)]";
                    } else if (status === "stressed") {
                      ringClass =
                        "border-[#e07a5f] bg-[#422a24] shadow-[inset_0_0_12px_rgba(224,122,95,0.28)]";
                    } else if (status === "neutral") {
                      ringClass = "border-[#7d6956] bg-[#3d2f25]";
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleTileClick(idx)}
                        title={
                          plant
                            ? `${plant.name} (${status}) — click to toggle or replace`
                            : "Empty soil plot"
                        }
                        className={`relative flex aspect-square flex-col items-center justify-center rounded-2xl border-2 transition-all hover:scale-[1.03] ${ringClass} ${
                          highlightedCells?.includes(idx)
                            ? "ring-2 ring-amber-300 scale-[1.04]"
                            : selected
                            ? "ring-2 ring-[#fef3c7]/80"
                            : ""
                        }`}
                      >
                        {plant ? (
                          <>
                            <PlantIllustration
                              id={plant.id}
                              className="h-9 w-9 sm:h-11 sm:w-11 drop-shadow"
                            />
                            <span className="mt-0.5 max-w-full truncate px-1 text-[9px] font-medium text-[#f5efe6]">
                              {plant.name.split(" ").slice(-1)[0]}
                            </span>
                            {status === "thriving" && (
                              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-emerald-400" />
                            )}
                            {status === "stressed" && (
                              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-[#f87171]" />
                            )}
                          </>
                        ) : (
                          <span className="text-[10px] font-mono text-[#7c6654]">+</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Plot Micro-Inspector */}
                {inspectedPlant && (
                  <div className="mt-3 rounded-2xl border border-[#614a3b] bg-[#241a14]/90 px-3.5 py-2.5 text-xs text-[#f4ede4]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold">
                        {inspectedPlant.name}{" "}
                        <em className="font-normal text-[#c9b9a6]">
                          ({inspectedPlant.latinName})
                        </em>
                      </span>
                      <span className="font-mono text-[10px] text-emerald-300">
                        Harvest: {inspectedPlant.daysToHarvest}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#d6c8b8]">{inspectedPlant.careTip}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Right Live Ecology Telemetry */}
            <aside className="lg:col-span-4 space-y-4">
              {/* Garden Health Ring & Sub-Scores */}
              <div className="rounded-3xl border border-[#e3ddd0] bg-[#fdfcf8] p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-base font-bold text-[#133426]">
                      Bed Ecology Health
                    </h2>
                    <p className="text-xs text-[#546b5e]">
                      Live companion &amp; microclimate harmony
                    </p>
                  </div>

                  <div className="relative flex h-16 w-16 items-center justify-center">
                    <svg className="h-16 w-16 -rotate-90" viewBox="0 0 60 60">
                      <circle
                        cx="30"
                        cy="30"
                        r="26"
                        fill="none"
                        stroke="#e6e0d4"
                        strokeWidth="5"
                      />
                      <circle
                        cx="30"
                        cy="30"
                        r="26"
                        fill="none"
                        stroke={evaluation.healthScore >= 70 ? "#2e7d52" : "#c46845"}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="transition-all duration-500"
                      />
                    </svg>
                    <span className="absolute font-mono text-sm font-bold text-[#133426]">
                      {evaluation.healthScore}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-2xl border border-[#ebe5d8] bg-[#f7f4ec] p-3">
                    <div className="text-[11px] text-[#5c7266]">Pollinator Score</div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-[#b87b16]">
                      {evaluation.pollinatorScore}%
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#ebe5d8] bg-[#f7f4ec] p-3">
                    <div className="text-[11px] text-[#5c7266]">Pest Defense</div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-[#2e7d52]">
                      {evaluation.pestDefenseScore}%
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#ebe5d8] bg-[#f7f4ec] p-3">
                    <div className="text-[11px] text-[#5c7266]">Sunlight Fit</div>
                    <div className="mt-0.5 font-mono text-base font-bold text-[#133426]">
                      {evaluation.sunFitPct}%
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#ebe5d8] bg-[#f7f4ec] p-3">
                    <div className="text-[11px] text-[#5c7266]">Moisture Fit</div>
                    <div className="mt-0.5 font-mono text-base font-bold text-[#133426]">
                      {evaluation.waterFitPct}%
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#dfeadf] bg-[#eef6ef] px-3.5 py-2.5 text-xs text-[#1d4b31]">
                  <strong>Watering Plan:</strong> {evaluation.wateringSummary}
                </div>
              </div>

              {/* Active Synergies & Conflicts */}
              <div className="rounded-3xl border border-[#e3ddd0] bg-[#fdfcf8] p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#133426]">
                    <HeartHandshake className="h-4 w-4 text-[#2e7d52]" />
                    Companion Synergies ({evaluation.synergies.length})
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#a84f30]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Conflicts ({evaluation.conflicts.length})
                  </span>
                </div>

                <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                  {evaluation.conflicts.map((c, idx) => (
                    <div
                      key={`conf-${idx}`}
                      onMouseEnter={() => setHighlightedCells(c.cells)}
                      onMouseLeave={() => setHighlightedCells(null)}
                      className="rounded-2xl border border-[#eabaa8] bg-[#fdf1ed] p-3 text-xs text-[#7c3219] cursor-pointer transition hover:border-[#c46845]"
                    >
                      <div className="font-semibold">{c.pairLabel}</div>
                      <p className="mt-0.5 text-[11px] opacity-90">{c.reason}</p>
                    </div>
                  ))}

                  {evaluation.synergies.length === 0 && evaluation.conflicts.length === 0 ? (
                    <p className="text-xs text-[#647b6e]">
                      Plant compatible neighbors next to each other (e.g., Tomato + Basil or
                      Marigold) to activate companion synergies.
                    </p>
                  ) : (
                    evaluation.synergies.map((s, idx) => (
                      <div
                        key={`syn-${idx}`}
                        onMouseEnter={() => setHighlightedCells(s.cells)}
                        onMouseLeave={() => setHighlightedCells(null)}
                        className="rounded-2xl border border-[#cce0cf] bg-[#f1f8f2] p-3 text-xs text-[#1c472c] cursor-pointer transition hover:border-[#2e7d52]"
                      >
                        <div className="flex items-center gap-1.5 font-semibold">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#2e7d52] shrink-0" />
                          <span>{s.pairLabel}</span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#2c5e3f]">{s.reason}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* TAB 2: ORGANIC LEAF DOCTOR */}
        {activeTab === "doctor" && <LeafDoctor />}

        {/* TAB 3: BOTANICAL FIELD GUIDE */}
        {activeTab === "guide" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLANT_LIST.map((plant) => (
              <div
                key={plant.id}
                className="flex flex-col justify-between rounded-3xl border border-[#e3ddd0] bg-[#fdfcf8] p-5 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e6e0d4] bg-[#f5f2ea]">
                        <PlantIllustration id={plant.id} className="h-9 w-9" />
                      </div>
                      <div>
                        <h3 className="font-serif text-base font-bold text-[#133426]">
                          {plant.name}
                        </h3>
                        <p className="text-[11px] italic text-[#5b7265]">{plant.latinName}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#eaf3ec] px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[#245937]">
                      {plant.role.replace("_", " ")}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[11px] text-[#355444]">
                    <span className="rounded-lg bg-[#f5f2ea] px-2 py-1">
                      {plant.sunNeed === "full" ? "☀ Full Sun" : "⛅ Partial Shade"}
                    </span>
                    <span className="rounded-lg bg-[#f5f2ea] px-2 py-1">
                      💧 {plant.waterNeed} water
                    </span>
                    <span className="rounded-lg bg-[#f5f2ea] px-2 py-1">
                      ⏱ {plant.daysToHarvest}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-[#2d4b3c]">{plant.careTip}</p>

                  {Object.keys(plant.friends).length > 0 && (
                    <div className="text-[11px] text-[#285e43]">
                      <strong>Best Companions:</strong>{" "}
                      {Object.keys(plant.friends)
                        .map((fid) => PLANT_CATALOG[fid as PlantId].name)
                        .join(", ")}
                    </div>
                  )}

                  {Object.keys(plant.foes).length > 0 && (
                    <div className="text-[11px] text-[#a84f30]">
                      <strong>Keep Apart From:</strong>{" "}
                      {Object.keys(plant.foes)
                        .map((fid) => PLANT_CATALOG[fid as PlantId].name)
                        .join(", ")}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrush(plant.id);
                    setActiveTab("studio");
                  }}
                  className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-2xl border border-[#133426]/25 bg-[#eaf3ec] px-3.5 py-2 text-xs font-semibold text-[#133426] hover:bg-[#133426] hover:text-[#f5f2ea] transition"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Select &amp; Plant in Studio
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

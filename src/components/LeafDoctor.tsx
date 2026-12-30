"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Leaf, ShieldAlert, Sparkles, Sprout } from "lucide-react";
import { SYMPTOM_PRESETS, diagnoseLeafSymptom } from "@/lib/botany/gardenEngine";

export function LeafDoctor() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(SYMPTOM_PRESETS[0].id);
  const [symptomText, setSymptomText] = useState<string>(SYMPTOM_PRESETS[0].text);

  const diagnosis = useMemo(() => diagnoseLeafSymptom(symptomText), [symptomText]);

  const severityStyles =
    diagnosis.severity === "urgent"
      ? "border-rose-200 bg-rose-50 text-rose-800"
      : diagnosis.severity === "moderate"
      ? "border-amber-200 bg-amber-50 text-amber-800"
      : "border-emerald-200 bg-emerald-50 text-emerald-800";

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Symptom Input Panel */}
      <div className="lg:col-span-5 rounded-3xl border border-[#e3ddd0] bg-[#fdfcf8] p-6 shadow-sm space-y-4">
        <div>
          <h2 className="font-serif text-lg font-bold text-[#133426]">
            Organic Leaf Doctor
          </h2>
          <p className="mt-0.5 text-xs text-[#546b5e]">
            Pick a visible symptom or describe what you see on your plant&apos;s leaves or soil.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SYMPTOM_PRESETS.map((preset) => {
            const active = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedPresetId(preset.id);
                  setSymptomText(preset.text);
                }}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-[#133426] bg-[#133426] text-[#f5f2ea]"
                    : "border-[#dfd8ca] bg-[#f5f2ea] text-[#284839] hover:border-[#133426]/40"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-[#284839]">
            Observed Leaf / Soil Symptoms
          </label>
          <textarea
            rows={4}
            value={symptomText}
            onChange={(e) => {
              setSelectedPresetId("custom");
              setSymptomText(e.target.value);
            }}
            placeholder="Describe leaf color, spots, pests, or soil moisture..."
            className="w-full rounded-2xl border border-[#dfd8ca] bg-[#f8f6f0] p-3.5 text-xs leading-relaxed text-[#133426] focus:border-[#133426] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="rounded-2xl border border-[#e5dfd2] bg-[#f5f2ea] p-3.5 text-[11px] text-[#496154]">
          <strong className="text-[#133426]">100% Organic Philosophy:</strong> All remedies avoid
          synthetic pesticides so bees, ladybugs, and soil microbes thrive safely.
        </div>
      </div>

      {/* Diagnosis Output Panel */}
      <div className="lg:col-span-7 rounded-3xl border border-[#e3ddd0] bg-[#fdfcf8] p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#ece7dc] pb-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${severityStyles}`}
              >
                {diagnosis.severity} priority
              </span>
              <span className="font-mono text-[11px] text-[#5a7264]">
                Confidence: {diagnosis.confidencePct}%
              </span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#133426]">
              {diagnosis.condition}
            </h3>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf3ec] text-[#285e43]">
            <Leaf className="h-5 w-5" />
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#2d4a3b]">{diagnosis.explanation}</p>

        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4b7f52]">
            <Sparkles className="h-3.5 w-3.5" />
            Step-by-Step Organic Treatment
          </div>
          <div className="space-y-2">
            {diagnosis.organicSteps.map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-2xl border border-[#e7e1d4] bg-[#f7f4ec] px-4 py-3 text-xs text-[#1d3b2c]"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#133426] font-mono text-[10px] font-bold text-[#f5f2ea]">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950">
          {diagnosis.severity === "urgent" ? (
            <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0 text-rose-600" />
          ) : (
            <Sprout className="h-4 w-4 mt-0.5 shrink-0 text-emerald-700" />
          )}
          <div>
            <strong>Prevention Tip:</strong> {diagnosis.preventionTip}
          </div>
        </div>
      </div>
    </div>
  );
}

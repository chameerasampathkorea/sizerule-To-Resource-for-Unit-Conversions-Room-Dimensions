"use client";

import { useState, useCallback } from "react";

interface BathroomType {
  name: string;
  emoji: string;
  minWidthFt: number;
  minLengthFt: number;
  features: string[];
}

const BATHROOM_TYPES: BathroomType[] = [
  {
    name: "Half Bath (Powder Room)",
    emoji: "🚽",
    minWidthFt: 3,
    minLengthFt: 6,
    features: ["Toilet", "Small sink"],
  },
  {
    name: "Three-Quarter (¾) Bath",
    emoji: "🚿",
    minWidthFt: 4,
    minLengthFt: 6,
    features: ["Toilet", "Sink", "Shower stall"],
  },
  {
    name: "Full Bath (Standard)",
    emoji: "🛁",
    minWidthFt: 5,
    minLengthFt: 8,
    features: ["Toilet", "Sink", "Bathtub/shower combo"],
  },
  {
    name: "Master Bath (Large)",
    emoji: "👑",
    minWidthFt: 8,
    minLengthFt: 10,
    features: ["Toilet", "Double vanity", "Separate shower", "Freestanding tub"],
  },
];

const CLEARANCE_RULES = [
  { label: "Toilet center to side wall", min: 15, recommended: 18, unit: "in" },
  { label: "Clear floor in front of toilet", min: 21, recommended: 24, unit: "in" },
  { label: "Shower stall minimum width", min: 30, recommended: 36, unit: "in" },
  { label: "Clear floor in front of vanity", min: 21, recommended: 30, unit: "in" },
  { label: "Door swing clearance", min: 32, recommended: 36, unit: "in" },
];

export function BathroomCalculator() {
  const [widthVal, setWidthVal] = useState("5");
  const [lengthVal, setLengthVal] = useState("8");
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [copied, setCopied] = useState(false);

  const width = parseFloat(widthVal) || 0;
  const length = parseFloat(lengthVal) || 0;

  const widthFt = unit === "m" ? width * 3.28084 : width;
  const lengthFt = unit === "m" ? length * 3.28084 : length;

  const sqFt = widthFt * lengthFt;
  const sqM = sqFt * 0.092903;

  const widthIn = widthFt * 12;
  const lengthIn = lengthFt * 12;

  const fits = BATHROOM_TYPES.map((bt) => {
    const meetsWidth = widthFt >= bt.minWidthFt;
    const meetsLength = lengthFt >= bt.minLengthFt;
    const fitsWell = meetsWidth && meetsLength;
    const fitsSwapped = widthFt >= bt.minLengthFt && lengthFt >= bt.minWidthFt;
    return { ...bt, fitsWell: fitsWell || fitsSwapped };
  });

  const clearanceResults = CLEARANCE_RULES.map((rule) => {
    const minDimIn = Math.min(widthIn, lengthIn);
    const passes = minDimIn >= rule.min;
    const passesRecommended = minDimIn >= rule.recommended;
    return { ...rule, passes, passesRecommended };
  });

  const resultText = `${width} × ${length} ${unit} = ${sqFt.toFixed(1)} sq ft (${sqM.toFixed(1)} m²)`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(resultText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [resultText]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Bathroom Minimum Clearance & Layout Checker
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Enter your bathroom dimensions to check which layouts fit
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80">
          <button
            onClick={() => setUnit("ft")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              unit === "ft"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Feet (ft)
          </button>
          <button
            onClick={() => setUnit("m")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              unit === "m"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Meters (m)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div>
          <label htmlFor="bath-width" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Bathroom Width ({unit})
          </label>
          <input
            id="bath-width"
            type="number"
            min="0"
            step="0.1"
            value={widthVal}
            onChange={(e) => setWidthVal(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
        </div>
        <div>
          <label htmlFor="bath-length" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Bathroom Length ({unit})
          </label>
          <input
            id="bath-length"
            type="number"
            min="0"
            step="0.1"
            value={lengthVal}
            onChange={(e) => setLengthVal(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
        </div>
      </div>

      {width > 0 && length > 0 && (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-blue-50/90 border border-blue-200/80 px-4 py-3.5 mb-6 shadow-2xs">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-0.5">
                Total Bathroom Area
              </span>
              <p className="text-slate-900 font-bold text-base sm:text-lg">{resultText}</p>
            </div>
            <button
              onClick={handleCopy}
              className="self-start sm:self-auto shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition-colors active:scale-95"
              aria-label="Copy result"
            >
              {copied ? "✓ Copied" : "Copy Area"}
            </button>
          </div>

          {/* Layout Fit Results */}
          <div className="mb-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
              Compatible Bathroom Layouts
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {fits.map((bt) => (
                <div
                  key={bt.name}
                  className={`flex items-center justify-between gap-3 rounded-xl p-3.5 border transition-all ${
                    bt.fitsWell
                      ? "border-emerald-200 bg-emerald-50/60"
                      : "border-slate-200 bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{bt.fitsWell ? "✅" : "❌"}</span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{bt.emoji} {bt.name}</p>
                      <p className="text-xs text-slate-500">
                        Min: {bt.minWidthFt}×{bt.minLengthFt} ft
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-2xs font-bold ${
                      bt.fitsWell
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {bt.fitsWell ? "Fits" : "Too Small"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Clearance Checklist */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
              Code Clearance Checklist
            </h4>
            <div className="space-y-2">
              {clearanceResults.map((cr) => (
                <div
                  key={cr.label}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 border text-sm ${
                    cr.passesRecommended
                      ? "border-emerald-200 bg-emerald-50/40"
                      : cr.passes
                        ? "border-amber-200 bg-amber-50/40"
                        : "border-red-200 bg-red-50/40"
                  }`}
                >
                  <span className="text-slate-700 font-medium">{cr.label}</span>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500">
                      Min {cr.min}″ / Rec {cr.recommended}″
                    </span>
                    <span
                      className={`font-bold ${
                        cr.passesRecommended
                          ? "text-emerald-700"
                          : cr.passes
                            ? "text-amber-700"
                            : "text-red-700"
                      }`}
                    >
                      {cr.passesRecommended ? "✓ Ideal" : cr.passes ? "⚠ Meets Min" : "✗ Fail"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

"use client";

import { useState, useCallback } from "react";

export function KitchenCalculator() {
  const [userHeight, setUserHeight] = useState("66");
  const [sinkToFridge, setSinkToFridge] = useState("6");
  const [fridgeToCooktop, setFridgeToCooktop] = useState("5");
  const [cooktopToSink, setCooktopToSink] = useState("7");
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [copied, setCopied] = useState(false);

  const heightVal = parseFloat(userHeight) || 0;
  const leg1 = parseFloat(sinkToFridge) || 0;
  const leg2 = parseFloat(fridgeToCooktop) || 0;
  const leg3 = parseFloat(cooktopToSink) || 0;

  // Heights
  const heightIn = unit === "cm" ? heightVal / 2.54 : heightVal;
  const counterHeight = heightIn < 63 ? 33 : heightIn > 72 ? 39 : 36;
  const counterHeightRange = heightIn < 63 ? "32–34" : heightIn > 72 ? "38–40" : "35–37";
  const islandBar = counterHeight + 6;
  const stoolSeat = islandBar - 10;
  const upperCabBottom = counterHeight + 18;
  const upperCabTop = upperCabBottom + 30;

  // Work triangle analysis
  const perimeter = leg1 + leg2 + leg3;
  const legsValid = [leg1, leg2, leg3].every((l) => l >= 4 && l <= 9);
  const perimeterValid = perimeter >= 13 && perimeter <= 26;
  const triangleScore = legsValid && perimeterValid ? "Ideal" : legsValid || perimeterValid ? "Acceptable" : "Needs Adjustment";

  const resultText = `Recommended counter: ${counterHeight}″ (${(counterHeight * 2.54).toFixed(1)} cm) | Island bar: ${islandBar}″ | Triangle: ${perimeter.toFixed(1)} ft`;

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
            Kitchen Ergonomic Height & Work Triangle Calculator
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Get personalized counter heights and validate your work triangle
          </p>
        </div>
      </div>

      {/* Ergonomic Height Section */}
      <div className="mb-8">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
          Step 1: Your Height → Ideal Counter Height
        </h4>

        <div className="flex items-end gap-3 mb-4">
          <div className="flex-1 max-w-[200px]">
            <label htmlFor="user-height" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Your Height ({unit === "in" ? "inches" : "cm"})
            </label>
            <input
              id="user-height"
              type="number"
              min="0"
              step="1"
              value={userHeight}
              onChange={(e) => setUserHeight(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
            />
          </div>
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80">
            <button
              onClick={() => setUnit("in")}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                unit === "in"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Inches
            </button>
            <button
              onClick={() => setUnit("cm")}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
                unit === "cm"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              cm
            </button>
          </div>
        </div>

        {heightVal > 0 && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-blue-50/90 border border-blue-200/80 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-blue-600 block mb-0.5">Counter Height</span>
              <p className="text-slate-900 font-bold text-lg">{counterHeightRange}″</p>
              <p className="text-xs text-slate-500">{(counterHeight * 2.54).toFixed(0)} cm recommended</p>
            </div>
            <div className="rounded-xl bg-emerald-50/90 border border-emerald-200/80 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-emerald-600 block mb-0.5">Island Bar</span>
              <p className="text-slate-900 font-bold text-lg">{islandBar}″</p>
              <p className="text-xs text-slate-500">{(islandBar * 2.54).toFixed(0)} cm</p>
            </div>
            <div className="rounded-xl bg-amber-50/90 border border-amber-200/80 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-amber-600 block mb-0.5">Stool Seat Height</span>
              <p className="text-slate-900 font-bold text-lg">{stoolSeat}″</p>
              <p className="text-xs text-slate-500">{(stoolSeat * 2.54).toFixed(0)} cm</p>
            </div>
            <div className="rounded-xl bg-purple-50/90 border border-purple-200/80 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-purple-600 block mb-0.5">Upper Cabinet</span>
              <p className="text-slate-900 font-bold text-lg">{upperCabBottom}″ – {upperCabTop}″</p>
              <p className="text-xs text-slate-500">Bottom to top of 30″ cab</p>
            </div>
          </div>
        )}
      </div>

      {/* Work Triangle Section */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
          Step 2: Kitchen Work Triangle Validator (feet)
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div>
            <label htmlFor="leg-sink-fridge" className="block text-xs font-bold text-slate-600 mb-1">
              Sink → Fridge (ft)
            </label>
            <input
              id="leg-sink-fridge"
              type="number"
              min="0"
              step="0.5"
              value={sinkToFridge}
              onChange={(e) => setSinkToFridge(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
            />
          </div>
          <div>
            <label htmlFor="leg-fridge-cooktop" className="block text-xs font-bold text-slate-600 mb-1">
              Fridge → Cooktop (ft)
            </label>
            <input
              id="leg-fridge-cooktop"
              type="number"
              min="0"
              step="0.5"
              value={fridgeToCooktop}
              onChange={(e) => setFridgeToCooktop(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
            />
          </div>
          <div>
            <label htmlFor="leg-cooktop-sink" className="block text-xs font-bold text-slate-600 mb-1">
              Cooktop → Sink (ft)
            </label>
            <input
              id="leg-cooktop-sink"
              type="number"
              min="0"
              step="0.5"
              value={cooktopToSink}
              onChange={(e) => setCooktopToSink(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
            />
          </div>
        </div>

        {perimeter > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border px-4 py-3.5 shadow-2xs mb-4"
            style={{
              borderColor: triangleScore === "Ideal" ? "#a7f3d0" : triangleScore === "Acceptable" ? "#fde68a" : "#fecaca",
              backgroundColor: triangleScore === "Ideal" ? "rgba(209,250,229,0.4)" : triangleScore === "Acceptable" ? "rgba(254,243,199,0.4)" : "rgba(254,226,226,0.4)",
            }}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider block mb-0.5"
                style={{ color: triangleScore === "Ideal" ? "#047857" : triangleScore === "Acceptable" ? "#92400e" : "#991b1b" }}>
                Work Triangle: {triangleScore}
              </span>
              <p className="text-slate-900 font-bold text-sm">
                Perimeter: {perimeter.toFixed(1)} ft (ideal: 13–26 ft) · Legs: {leg1}′, {leg2}′, {leg3}′ (ideal: 4–9 ft each)
              </p>
            </div>
            <button
              onClick={handleCopy}
              className="self-start sm:self-auto shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition-colors active:scale-95"
              aria-label="Copy result"
            >
              {copied ? "✓ Copied" : "Copy Results"}
            </button>
          </div>
        )}

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600">
          <strong className="text-slate-700">NKBA Guidelines:</strong> Each work triangle leg should be 4–9 ft. Total perimeter: 13–26 ft. No leg should cross a major traffic lane or cabinetry.
        </div>
      </div>
    </div>
  );
}

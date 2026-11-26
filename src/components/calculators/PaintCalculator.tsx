"use client";

import { useState, useId, useCallback } from "react";

interface PaintCalculatorProps {
  locale?: "en" | "es" | "pt" | "de";
}

export function PaintCalculator({ locale = "en" }: PaintCalculatorProps) {
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [length, setLength] = useState("14");
  const [width, setWidth] = useState("12");
  const [height, setHeight] = useState("9"); // standard 9ft ceiling

  const [doors, setDoors] = useState("2");
  const [windows, setWindows] = useState("2");
  const [includeCeiling, setIncludeCeiling] = useState(false);
  const [coats, setCoats] = useState<1 | 2>(2);
  const [coverageRate, setCoverageRate] = useState("350"); // 350 sq ft per gallon standard

  const [copied, setCopied] = useState(false);

  const lenId = useId();
  const widId = useId();
  const heiId = useId();
  const doorsId = useId();
  const winId = useId();

  // Parsing
  const rLen = parseFloat(length) || 0;
  const rWid = parseFloat(width) || 0;
  const rHei = parseFloat(height) || 0;
  const numDoors = parseInt(doors, 10) || 0;
  const numWindows = parseInt(windows, 10) || 0;
  const spreadSqFt = parseFloat(coverageRate) || 350;

  // Convert to feet internally
  const lenFt = unit === "m" ? rLen * 3.28084 : rLen;
  const widFt = unit === "m" ? rWid * 3.28084 : rWid;
  const heiFt = unit === "m" ? rHei * 3.28084 : rHei;

  // Perimeter & Gross Wall Area
  const perimeterFt = (lenFt + widFt) * 2;
  const grossWallAreaSqFt = perimeterFt * heiFt;

  // Deductions: standard door is 21 sq ft (3×7 ft), standard window is 15 sq ft (3×5 ft)
  const doorDeductionSqFt = numDoors * 21;
  const windowDeductionSqFt = numWindows * 15;
  const totalDeductionsSqFt = doorDeductionSqFt + windowDeductionSqFt;

  // Net Wall Area
  const netWallAreaSqFt = Math.max(0, grossWallAreaSqFt - totalDeductionsSqFt);
  const ceilingAreaSqFt = includeCeiling ? lenFt * widFt : 0;
  const totalPaintableSqFt = (netWallAreaSqFt + ceilingAreaSqFt) * coats;

  // Metric conversion
  const totalPaintableSqM = totalPaintableSqFt * 0.092903;
  const netWallAreaSqM = netWallAreaSqFt * 0.092903;
  const ceilingAreaSqM = ceilingAreaSqFt * 0.092903;

  // Gallons & Liters
  const exactGallons = spreadSqFt > 0 ? totalPaintableSqFt / spreadSqFt : 0;
  const wholeGallonsToBuy = Math.ceil(exactGallons);
  const exactLiters = exactGallons * 3.78541;
  const wholeLitersToBuy = Math.ceil(exactLiters);

  // Primer estimate: 1 coat @ 300 sq ft/gal
  const primerGallons = Math.ceil((netWallAreaSqFt + ceilingAreaSqFt) / 300);

  const summary = `Paint Calculation:
- Room: ${rLen}×${rWid}×${rHei} ${unit}
- Wall Area: ${netWallAreaSqFt.toFixed(1)} sq ft (${netWallAreaSqM.toFixed(1)} m²)
${includeCeiling ? `- Ceiling Area: ${ceilingAreaSqFt.toFixed(1)} sq ft (${ceilingAreaSqM.toFixed(1)} m²)\n` : ""}- Coats: ${coats}
- Total Coverage: ${totalPaintableSqFt.toFixed(1)} sq ft (${totalPaintableSqM.toFixed(1)} m²)
- Paint Needed: ${exactGallons.toFixed(2)} gal (${wholeGallonsToBuy} one-gallon cans)
- Metric Equivalent: ${exactLiters.toFixed(1)} L (${wholeLitersToBuy} liters)`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [summary]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Left Column: Dimensions & Openings */}
        <div className="space-y-5">
          {/* Room Dimensions */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                1. Room Measurements
              </span>
              <div className="inline-flex rounded-lg bg-slate-200 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setUnit("ft")}
                  className={`px-2.5 py-0.5 rounded-md transition-all ${
                    unit === "ft" ? "bg-white text-blue-600 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  Feet (ft)
                </button>
                <button
                  type="button"
                  onClick={() => setUnit("m")}
                  className={`px-2.5 py-0.5 rounded-md transition-all ${
                    unit === "m" ? "bg-white text-blue-600 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  Meters (m)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label htmlFor={lenId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Length ({unit})
                </label>
                <input
                  id={lenId}
                  type="number"
                  min="0"
                  step="any"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
                />
              </div>
              <div>
                <label htmlFor={widId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Width ({unit})
                </label>
                <input
                  id={widId}
                  type="number"
                  min="0"
                  step="any"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
                />
              </div>
              <div>
                <label htmlFor={heiId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Ceiling H. ({unit})
                </label>
                <input
                  id={heiId}
                  type="number"
                  min="0"
                  step="any"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Deductions: Doors & Windows */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-3">
              2. Doors &amp; Windows to Deduct
            </span>

            <div className="grid grid-cols-2 gap-3 mb-2">
              <div>
                <label htmlFor={doorsId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Doors (avg 21 sq ft / 2 m²)
                </label>
                <input
                  id={doorsId}
                  type="number"
                  min="0"
                  value={doors}
                  onChange={(e) => setDoors(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
                />
              </div>
              <div>
                <label htmlFor={winId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Windows (avg 15 sq ft / 1.4 m²)
                </label>
                <input
                  id={winId}
                  type="number"
                  min="0"
                  value={windows}
                  onChange={(e) => setWindows(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
                />
              </div>
            </div>
            <div className="text-2xs text-slate-500">
              Deducts ~{totalDeductionsSqFt} sq ft ({ (totalDeductionsSqFt * 0.092903).toFixed(1) } m²) of non-painted openings.
            </div>
          </div>

          {/* Options: Ceiling & Coats */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
              3. Paint Options &amp; Coats
            </span>

            {/* Ceiling Checkbox */}
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeCeiling}
                onChange={(e) => setIncludeCeiling(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs font-semibold text-slate-800">
                Include ceiling paint (+{(lenFt * widFt).toFixed(0)} sq ft)
              </span>
            </label>

            {/* Coats Toggle */}
            <div>
              <span className="text-2xs font-semibold text-slate-500 block mb-1">
                Number of Coats:
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCoats(1)}
                  className={`rounded-lg py-2 text-xs font-semibold transition-all ${
                    coats === 1
                      ? "bg-blue-600 text-white shadow-2xs"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  1 Coat (Refresh Same Color)
                </button>
                <button
                  type="button"
                  onClick={() => setCoats(2)}
                  className={`rounded-lg py-2 text-xs font-semibold transition-all ${
                    coats === 2
                      ? "bg-blue-600 text-white shadow-2xs"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  2 Coats (Recommended)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Output Summary Dashboard */}
        <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-blue-50/90 via-slate-50 to-indigo-50/50 border border-blue-200/90 p-5 sm:p-6 shadow-2xs">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-blue-200/60 mb-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                Paint Quantity Needed
              </span>
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-2xs font-bold text-blue-800">
                {coats} Coats Applied
              </span>
            </div>

            {/* Main Metric Cards */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl bg-white p-4 border border-blue-100 shadow-2xs">
                <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                  Gallons to Buy
                </span>
                <p className="text-3xl font-extrabold text-blue-600 font-mono">
                  {wholeGallonsToBuy} <span className="text-lg font-bold text-slate-500">gal</span>
                </p>
                <span className="text-2xs text-slate-500">
                  Exact: {exactGallons.toFixed(2)} gallons
                </span>
              </div>

              <div className="rounded-xl bg-white p-4 border border-blue-100 shadow-2xs">
                <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                  Liters to Buy
                </span>
                <p className="text-3xl font-extrabold text-slate-900 font-mono">
                  {wholeLitersToBuy} <span className="text-lg font-bold text-slate-500">L</span>
                </p>
                <span className="text-2xs text-slate-500">
                  Exact: {exactLiters.toFixed(2)} liters
                </span>
              </div>
            </div>

            {/* Detailed specs table */}
            <div className="rounded-xl bg-white p-4 border border-blue-100 space-y-2.5 text-xs text-slate-700">
              <div className="flex justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-500">Gross Wall Area:</span>
                <span className="font-mono font-bold text-slate-900">
                  {grossWallAreaSqFt.toFixed(1)} sq ft
                </span>
              </div>
              <div className="flex justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-500">Opening Deductions:</span>
                <span className="font-mono text-rose-600">
                  -{totalDeductionsSqFt} sq ft
                </span>
              </div>
              <div className="flex justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-500">Net Paintable Wall Area:</span>
                <span className="font-mono font-bold text-slate-900">
                  {netWallAreaSqFt.toFixed(1)} sq ft ({netWallAreaSqM.toFixed(1)} m²)
                </span>
              </div>
              {includeCeiling && (
                <div className="flex justify-between pb-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Ceiling Area Added:</span>
                  <span className="font-mono font-bold text-blue-700">
                    +{ceilingAreaSqFt.toFixed(1)} sq ft ({ceilingAreaSqM.toFixed(1)} m²)
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-1 text-sm font-bold text-blue-900">
                <span>Primer Recommendation:</span>
                <span className="font-mono text-blue-700">
                  ~{primerGallons} gallon(s)
                </span>
              </div>
            </div>

            {/* Coverage note */}
            <div className="mt-4 rounded-lg bg-blue-100/60 p-3 text-2xs text-blue-900 leading-relaxed border border-blue-200/50">
              💡 <strong>Industry Rule of Thumb:</strong> 1 gallon covers approximately 350 to 400 square feet on smooth, pre-primed drywall. Rough, unprimed, or heavily textured walls absorb up to 20% more paint.
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-blue-200/60">
            <button
              type="button"
              onClick={handleCopy}
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2.5 text-xs font-bold shadow-2xs transition-all active:scale-95"
            >
              {copied ? "✓ Copied Calculation to Clipboard" : "Copy Paint Estimate"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


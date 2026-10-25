"use client";

import { useState, useCallback } from "react";

type ShapeType = "rectangle" | "l-shape" | "bay-window";

export function SquareFootageCalculator() {
  const [shape, setShape] = useState<ShapeType>("rectangle");
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [copied, setCopied] = useState(false);

  // Rectangle inputs
  const [rectLength, setRectLength] = useState("14");
  const [rectWidth, setRectWidth] = useState("12");

  // L-Shape inputs (two rectangles)
  const [l1Length, setL1Length] = useState("14");
  const [l1Width, setL1Width] = useState("10");
  const [l2Length, setL2Length] = useState("8");
  const [l2Width, setL2Width] = useState("6");

  // Bay window inputs (rectangle + triangle)
  const [bayLength, setBayLength] = useState("14");
  const [bayWidth, setBayWidth] = useState("12");
  const [bayDepth, setBayDepth] = useState("3");
  const [baySpan, setBaySpan] = useState("6");

  // Wall height for paint estimate
  const [wallHeight, setWallHeight] = useState("8");

  const toFt = (val: string) => {
    const v = parseFloat(val) || 0;
    return unit === "m" ? v * 3.28084 : v;
  };

  let areaFt = 0;
  let perimeterFt = 0;

  if (shape === "rectangle") {
    const l = toFt(rectLength);
    const w = toFt(rectWidth);
    areaFt = l * w;
    perimeterFt = 2 * (l + w);
  } else if (shape === "l-shape") {
    const l1l = toFt(l1Length);
    const l1w = toFt(l1Width);
    const l2l = toFt(l2Length);
    const l2w = toFt(l2Width);
    areaFt = l1l * l1w + l2l * l2w;
    // Approximate perimeter for L-shape
    perimeterFt = 2 * (l1l + l1w) + 2 * (l2l + l2w) - 2 * Math.min(l2l, l1w);
  } else {
    const l = toFt(bayLength);
    const w = toFt(bayWidth);
    const bd = toFt(bayDepth);
    const bs = toFt(baySpan);
    areaFt = l * w + 0.5 * bs * bd;
    perimeterFt = 2 * (l + w) + bs; // simplified
  }

  const areaSqM = areaFt * 0.092903;
  const heightFt = toFt(wallHeight);
  const wallArea = perimeterFt * heightFt;

  // Estimates
  const flooringBoxes = Math.ceil((areaFt * 1.1) / 22); // ~22 sqft per box avg
  const paintGallons = Math.ceil((wallArea * 2) / 375); // 2 coats, 375 sqft/gal
  const tileCount = Math.ceil(areaFt); // 1 sqft tiles

  const resultText = `Area: ${areaFt.toFixed(1)} sq ft (${areaSqM.toFixed(1)} m²) | Flooring: ~${flooringBoxes} boxes | Paint: ~${paintGallons} gallons`;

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
            Multi-Shape Room Area Calculator
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Rectangle, L-Shape, and Bay Window calculations with material estimates
          </p>
        </div>
        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80">
          <button
            onClick={() => setUnit("ft")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              unit === "ft"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Feet
          </button>
          <button
            onClick={() => setUnit("m")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              unit === "m"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Meters
          </button>
        </div>
      </div>

      {/* Shape Tabs */}
      <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200/80 mb-5">
        {([
          { key: "rectangle" as ShapeType, label: "▬ Rectangle" },
          { key: "l-shape" as ShapeType, label: "⌐ L-Shape" },
          { key: "bay-window" as ShapeType, label: "⌂ Bay Window" },
        ]).map((s) => (
          <button
            key={s.key}
            onClick={() => setShape(s.key)}
            className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-all ${
              shape === s.key
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Inputs based on shape */}
      {shape === "rectangle" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <label htmlFor="sqft-rect-length" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Length ({unit})
            </label>
            <input id="sqft-rect-length" type="number" min="0" step="0.5" value={rectLength}
              onChange={(e) => setRectLength(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
            />
          </div>
          <div>
            <label htmlFor="sqft-rect-width" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Width ({unit})
            </label>
            <input id="sqft-rect-width" type="number" min="0" step="0.5" value={rectWidth}
              onChange={(e) => setRectWidth(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
            />
          </div>
          <div>
            <label htmlFor="sqft-wall-height" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Wall Height ({unit})
            </label>
            <input id="sqft-wall-height" type="number" min="0" step="0.5" value={wallHeight}
              onChange={(e) => setWallHeight(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
            />
          </div>
        </div>
      )}

      {shape === "l-shape" && (
        <>
          <p className="text-xs text-slate-500 mb-3">Divide your L-shape into two rectangles (Section A + Section B):</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-5">
            <div>
              <label htmlFor="l1-length" className="block text-xs font-bold text-slate-600 mb-1">A Length ({unit})</label>
              <input id="l1-length" type="number" min="0" step="0.5" value={l1Length}
                onChange={(e) => setL1Length(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
            <div>
              <label htmlFor="l1-width" className="block text-xs font-bold text-slate-600 mb-1">A Width ({unit})</label>
              <input id="l1-width" type="number" min="0" step="0.5" value={l1Width}
                onChange={(e) => setL1Width(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
            <div>
              <label htmlFor="l2-length" className="block text-xs font-bold text-slate-600 mb-1">B Length ({unit})</label>
              <input id="l2-length" type="number" min="0" step="0.5" value={l2Length}
                onChange={(e) => setL2Length(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
            <div>
              <label htmlFor="l2-width" className="block text-xs font-bold text-slate-600 mb-1">B Width ({unit})</label>
              <input id="l2-width" type="number" min="0" step="0.5" value={l2Width}
                onChange={(e) => setL2Width(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
            <div>
              <label htmlFor="l-wall-height" className="block text-xs font-bold text-slate-600 mb-1">Wall Ht ({unit})</label>
              <input id="l-wall-height" type="number" min="0" step="0.5" value={wallHeight}
                onChange={(e) => setWallHeight(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
          </div>
        </>
      )}

      {shape === "bay-window" && (
        <>
          <p className="text-xs text-slate-500 mb-3">Main rectangle + triangular bay window bump-out:</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-5">
            <div>
              <label htmlFor="bay-main-length" className="block text-xs font-bold text-slate-600 mb-1">Room L ({unit})</label>
              <input id="bay-main-length" type="number" min="0" step="0.5" value={bayLength}
                onChange={(e) => setBayLength(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
            <div>
              <label htmlFor="bay-main-width" className="block text-xs font-bold text-slate-600 mb-1">Room W ({unit})</label>
              <input id="bay-main-width" type="number" min="0" step="0.5" value={bayWidth}
                onChange={(e) => setBayWidth(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
            <div>
              <label htmlFor="bay-depth" className="block text-xs font-bold text-slate-600 mb-1">Bay Depth ({unit})</label>
              <input id="bay-depth" type="number" min="0" step="0.5" value={bayDepth}
                onChange={(e) => setBayDepth(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
            <div>
              <label htmlFor="bay-span" className="block text-xs font-bold text-slate-600 mb-1">Bay Span ({unit})</label>
              <input id="bay-span" type="number" min="0" step="0.5" value={baySpan}
                onChange={(e) => setBaySpan(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
            <div>
              <label htmlFor="bay-wall-height" className="block text-xs font-bold text-slate-600 mb-1">Wall Ht ({unit})</label>
              <input id="bay-wall-height" type="number" min="0" step="0.5" value={wallHeight}
                onChange={(e) => setWallHeight(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
              />
            </div>
          </div>
        </>
      )}

      {/* Results */}
      {areaFt > 0 && (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-blue-50/90 border border-blue-200/80 px-4 py-4 mb-5 shadow-2xs">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Total Floor Area
              </span>
              <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl">
                {areaFt.toFixed(1)} sq ft
                <span className="text-base font-normal text-slate-500 ml-2">
                  ({areaSqM.toFixed(1)} m²)
                </span>
              </p>
            </div>
            <button
              onClick={handleCopy}
              className="self-start sm:self-auto shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition-colors active:scale-95"
              aria-label="Copy result"
            >
              {copied ? "✓ Copied" : "Copy All"}
            </button>
          </div>

          {/* Material Estimates */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/80 p-4">
              <span className="text-2xs font-bold uppercase tracking-wider text-emerald-600 block mb-0.5">Flooring Estimate</span>
              <p className="text-slate-900 font-bold text-xl">{flooringBoxes} boxes</p>
              <p className="text-xs text-slate-500">~22 sq ft/box, +10% waste</p>
            </div>
            <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 p-4">
              <span className="text-2xs font-bold uppercase tracking-wider text-amber-600 block mb-0.5">Paint Estimate</span>
              <p className="text-slate-900 font-bold text-xl">{paintGallons} gallons</p>
              <p className="text-xs text-slate-500">2 coats, ~375 sq ft/gal</p>
            </div>
            <div className="rounded-xl bg-purple-50/80 border border-purple-200/80 p-4">
              <span className="text-2xs font-bold uppercase tracking-wider text-purple-600 block mb-0.5">Floor Tiles (12×12″)</span>
              <p className="text-slate-900 font-bold text-xl">{tileCount} tiles</p>
              <p className="text-xs text-slate-500">1 sq ft per tile + 10% extra</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

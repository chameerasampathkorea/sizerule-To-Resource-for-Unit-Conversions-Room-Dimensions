"use client";

import { useState, useCallback } from "react";

export function TvSizeCalculator() {
  const [distance, setDistance] = useState("8");
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [resolution, setResolution] = useState<"4k" | "1080p">("4k");
  const [copied, setCopied] = useState(false);

  const distVal = parseFloat(distance) || 0;

  // Convert to inches
  const distIn = unit === "m" ? distVal * 39.3701 : distVal * 12;

  // SMPTE 30° rule: distance / 1.6 for ideal size
  // THX: distance / 1.2 max, /1.6 min
  const smpteIdeal = distIn / 1.6;
  const thxMax = distIn / 1.2;
  const thxMin = distIn / 2.5;

  // Resolution factor
  const minDist4k = 1.0; // can sit as close as 1× the diagonal
  const minDist1080p = 1.5; // should sit at least 1.5× the diagonal
  const factor = resolution === "4k" ? minDist4k : minDist1080p;
  const resIdeal = distIn / (factor * 1.5);
  const resMax = distIn / factor;

  // Pick the primary recommendation range
  const recMin = Math.round(Math.max(thxMin, 32));
  const recMax = Math.round(Math.min(thxMax, 85));
  const recIdeal = Math.round(smpteIdeal);

  // Find closest standard TV sizes
  const standardSizes = [32, 40, 43, 50, 55, 65, 75, 85];
  const bestFit = standardSizes.reduce((prev, curr) =>
    Math.abs(curr - recIdeal) < Math.abs(prev - recIdeal) ? curr : prev
  );

  // Mounting height from floor (center of TV at ~42" for bed viewing)
  const bedEyeLevel = 42; // inches
  // TV physical height approx: diagonal × 0.49 for 16:9
  const tvHeightIn = bestFit * 0.49;
  const mountCenter = bedEyeLevel;
  const mountBottom = mountCenter - tvHeightIn / 2;

  const resultText = `Ideal TV: ${bestFit}″ (range: ${recMin}–${recMax}″) | Mount bottom edge: ${mountBottom.toFixed(0)}″ from floor`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(resultText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [resultText]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">
          Viewing Distance to TV Size Calculator
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Enter your viewing distance to find the ideal TV screen size and mounting height
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div>
          <label htmlFor="tv-distance" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Viewing Distance
          </label>
          <input
            id="tv-distance"
            type="number"
            min="0"
            step="0.5"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Distance Unit
          </label>
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80 w-full">
            <button
              onClick={() => setUnit("ft")}
              className={`flex-1 rounded-lg px-3 py-2.5 text-xs font-semibold transition-all ${
                unit === "ft"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Feet
            </button>
            <button
              onClick={() => setUnit("m")}
              className={`flex-1 rounded-lg px-3 py-2.5 text-xs font-semibold transition-all ${
                unit === "m"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Meters
            </button>
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            TV Resolution
          </label>
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80 w-full">
            <button
              onClick={() => setResolution("4k")}
              className={`flex-1 rounded-lg px-3 py-2.5 text-xs font-semibold transition-all ${
                resolution === "4k"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              4K UHD
            </button>
            <button
              onClick={() => setResolution("1080p")}
              className={`flex-1 rounded-lg px-3 py-2.5 text-xs font-semibold transition-all ${
                resolution === "1080p"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              1080p
            </button>
          </div>
        </div>
      </div>

      {distVal > 0 && (
        <>
          {/* Primary Recommendation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-blue-50/90 border border-blue-200/80 px-4 py-4 mb-5 shadow-2xs">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Recommended TV Size
              </span>
              <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl">
                {bestFit}″
                <span className="text-base font-normal text-slate-500 ml-2">
                  ({(bestFit * 2.54).toFixed(0)} cm diagonal)
                </span>
              </p>
              <p className="text-sm text-slate-600 mt-0.5">
                Comfortable range: {recMin}″ to {recMax}″
              </p>
            </div>
            <button
              onClick={handleCopy}
              className="self-start sm:self-auto shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition-colors active:scale-95"
              aria-label="Copy result"
            >
              {copied ? "✓ Copied" : "Copy Result"}
            </button>
          </div>

          {/* Details Cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-5">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5">SMPTE Ideal</span>
              <p className="text-slate-900 font-bold text-lg">{recIdeal}″</p>
              <p className="text-xs text-slate-500">30° field of view</p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5">Mounting Height</span>
              <p className="text-slate-900 font-bold text-lg">{mountBottom.toFixed(0)}″ from floor</p>
              <p className="text-xs text-slate-500">Bottom edge of {bestFit}″ TV</p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-slate-500 block mb-0.5">{resolution.toUpperCase()} Max</span>
              <p className="text-slate-900 font-bold text-lg">{Math.round(resMax)}″</p>
              <p className="text-xs text-slate-500">Max before pixel visibility</p>
            </div>
          </div>

          {/* Standard Sizes Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
              Standard TV Sizes vs Your Distance
            </h4>
            <div className="grid gap-2 grid-cols-2 sm:grid-cols-4">
              {standardSizes.map((size) => {
                const isIdeal = size === bestFit;
                const inRange = size >= recMin && size <= recMax;
                return (
                  <div
                    key={size}
                    className={`rounded-xl border p-3 text-center transition-all ${
                      isIdeal
                        ? "border-blue-300 bg-blue-50 ring-2 ring-blue-200"
                        : inRange
                          ? "border-emerald-200 bg-emerald-50/50"
                          : "border-slate-200 bg-slate-50/50"
                    }`}
                  >
                    <p className={`font-bold text-lg ${isIdeal ? "text-blue-700" : inRange ? "text-emerald-700" : "text-slate-400"}`}>
                      {size}″
                    </p>
                    <p className="text-2xs font-semibold mt-0.5">
                      {isIdeal ? "⭐ Best Fit" : inRange ? "✓ Good" : "—"}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

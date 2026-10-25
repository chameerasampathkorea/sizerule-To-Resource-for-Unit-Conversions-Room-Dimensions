"use client";

import { useState, useCallback } from "react";

interface TableShape {
  name: string;
  emoji: string;
}

const TABLE_SHAPES: TableShape[] = [
  { name: "Rectangular", emoji: "▬" },
  { name: "Round", emoji: "●" },
  { name: "Square", emoji: "■" },
];

const TABLE_HEIGHTS = [
  { name: "Standard Dining", heightIn: 30, heightCm: 76, chairIn: "17–19", desc: "Traditional dining height" },
  { name: "Counter Height", heightIn: 36, heightCm: 91, chairIn: "24–26", desc: "Casual dining / kitchen island" },
  { name: "Bar Height", heightIn: 42, heightCm: 107, chairIn: "28–30", desc: "Pub-style / standing bar" },
];

export function DiningTableCalculator() {
  const [roomLength, setRoomLength] = useState("12");
  const [roomWidth, setRoomWidth] = useState("10");
  const [shape, setShape] = useState("Rectangular");
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [copied, setCopied] = useState(false);

  const length = parseFloat(roomLength) || 0;
  const width = parseFloat(roomWidth) || 0;

  const lengthFt = unit === "m" ? length * 3.28084 : length;
  const widthFt = unit === "m" ? width * 3.28084 : width;

  // Min clearance around table: 36 inches (3 ft) on all sides
  const clearance = 3; // feet
  const maxTableLengthFt = Math.max(0, lengthFt - clearance * 2);
  const maxTableWidthFt = Math.max(0, widthFt - clearance * 2);

  const maxTableLengthIn = maxTableLengthFt * 12;
  const maxTableWidthIn = maxTableWidthFt * 12;

  // Per-person width: 24 inches
  const seatsPerLongSide = Math.floor(maxTableLengthIn / 24);
  const seatsPerShortSide = maxTableWidthIn >= 36 ? 1 : 0; // end seats need 36" min

  let totalSeats = 0;
  let tableSizeDesc = "";

  if (shape === "Rectangular") {
    totalSeats = seatsPerLongSide * 2 + seatsPerShortSide * 2;
    tableSizeDesc = `${Math.round(maxTableWidthIn)}″ × ${Math.round(maxTableLengthIn)}″ (${maxTableWidthFt.toFixed(1)}′ × ${maxTableLengthFt.toFixed(1)}′)`;
  } else if (shape === "Round") {
    const diameter = Math.min(maxTableLengthFt, maxTableWidthFt);
    const circumference = Math.PI * diameter;
    totalSeats = Math.floor((circumference * 12) / 24); // 24 inches per person
    tableSizeDesc = `${(diameter * 12).toFixed(0)}″ diameter (${diameter.toFixed(1)}′)`;
  } else {
    // Square
    const side = Math.min(maxTableLengthFt, maxTableWidthFt);
    const seatsPerSide = Math.floor((side * 12) / 24);
    totalSeats = seatsPerSide * 4;
    tableSizeDesc = `${(side * 12).toFixed(0)}″ × ${(side * 12).toFixed(0)}″ (${side.toFixed(1)}′ × ${side.toFixed(1)}′)`;
  }

  totalSeats = Math.max(0, totalSeats);

  const resultText = `Max table: ${tableSizeDesc} | Seats: ${totalSeats} people | Room: ${length}×${width} ${unit}`;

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
          Dining Table Size & Seating Capacity Calculator
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Enter your dining room dimensions to find the maximum table size and chair count
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-5">
        <div>
          <label htmlFor="dining-length" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Room Length ({unit})
          </label>
          <input
            id="dining-length"
            type="number"
            min="0"
            step="0.5"
            value={roomLength}
            onChange={(e) => setRoomLength(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
        </div>
        <div>
          <label htmlFor="dining-width" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Room Width ({unit})
          </label>
          <input
            id="dining-width"
            type="number"
            min="0"
            step="0.5"
            value={roomWidth}
            onChange={(e) => setRoomWidth(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Table Shape
          </label>
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80 w-full">
            {TABLE_SHAPES.map((s) => (
              <button
                key={s.name}
                onClick={() => setShape(s.name)}
                className={`flex-1 rounded-lg px-2 py-2.5 text-xs font-semibold transition-all ${
                  shape === s.name
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {s.emoji} {s.name}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Unit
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
      </div>

      {length > 0 && width > 0 && maxTableLengthFt > 0 && maxTableWidthFt > 0 && (
        <>
          {/* Results */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-blue-50/90 border border-blue-200/80 px-4 py-4 mb-5 shadow-2xs">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Maximum {shape} Table
              </span>
              <p className="text-slate-900 font-extrabold text-xl sm:text-2xl">
                {tableSizeDesc}
              </p>
              <p className="text-sm text-slate-600 mt-0.5">
                Comfortably seats <strong className="text-blue-700">{totalSeats} people</strong> (24″ per person, 36″ chair-to-wall clearance)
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

          {/* Common presets */}
          <div className="grid gap-2 sm:grid-cols-3 mb-5">
            {[
              { label: "4-person table", size: "36 × 48″", fits: totalSeats >= 4 },
              { label: "6-person table", size: "36 × 60″", fits: totalSeats >= 6 },
              { label: "8-person table", size: "36 × 78″", fits: totalSeats >= 8 },
            ].map((preset) => (
              <div
                key={preset.label}
                className={`rounded-xl border p-3.5 text-center ${
                  preset.fits
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-slate-200 bg-slate-50/50"
                }`}
              >
                <span className="text-lg">{preset.fits ? "✅" : "❌"}</span>
                <p className="text-sm font-bold text-slate-900 mt-1">{preset.label}</p>
                <p className="text-xs text-slate-500">{preset.size}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Height Reference */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
          Table Height & Chair Pairing Reference
        </h4>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {TABLE_HEIGHTS.map((th) => (
            <div key={th.name} className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
              <p className="text-sm font-bold text-slate-900">{th.name}</p>
              <p className="text-lg font-extrabold text-blue-600 mt-0.5">{th.heightIn}″ <span className="text-sm font-normal text-slate-500">({th.heightCm} cm)</span></p>
              <p className="text-xs text-slate-500 mt-1">Chair/stool: {th.chairIn}″ seat</p>
              <p className="text-xs text-slate-400">{th.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

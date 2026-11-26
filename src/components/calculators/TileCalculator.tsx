"use client";

import { useState, useId, useCallback } from "react";

interface TileCalculatorProps {
  locale?: "en" | "es" | "pt" | "de";
}

const TILE_PRESETS = [
  { name: "12″ × 12″ (Standard Floor)", w: 12, l: 12, unit: "in" },
  { name: "12″ × 24″ (Modern Large Format)", w: 12, l: 24, unit: "in" },
  { name: "24″ × 24″ (Extra Large Tile)", w: 24, l: 24, unit: "in" },
  { name: "6″ × 24″ (Wood Plank Tile)", w: 6, l: 24, unit: "in" },
  { name: "3″ × 6″ (Classic Subway Tile)", w: 3, l: 6, unit: "in" },
  { name: "30 × 30 cm (Metric Standard)", w: 30, l: 30, unit: "cm" },
  { name: "60 × 60 cm (Metric Porcelain)", w: 60, l: 60, unit: "cm" },
];

export function TileCalculator({ locale = "en" }: TileCalculatorProps) {
  const [roomUnit, setRoomUnit] = useState<"ft" | "m">("ft");
  const [roomLength, setRoomLength] = useState("12");
  const [roomWidth, setRoomWidth] = useState("10");

  const [tileUnit, setTileUnit] = useState<"in" | "cm">("in");
  const [tileWidth, setTileWidth] = useState("12");
  const [tileLength, setTileLength] = useState("12");

  const [groutGap, setGroutGap] = useState("0.125"); // 1/8" = 0.125"
  const [wastePercent, setWastePercent] = useState(10);
  const [tilesPerBox, setTilesPerBox] = useState("10");
  const [pricePerSqFt, setPricePerSqFt] = useState("");
  const [copied, setCopied] = useState(false);

  const lengthId = useId();
  const widthId = useId();
  const tileWId = useId();
  const tileLId = useId();
  const boxId = useId();
  const priceId = useId();

  // Parsing values
  const rLen = parseFloat(roomLength) || 0;
  const rWid = parseFloat(roomWidth) || 0;
  const tWid = parseFloat(tileWidth) || 0;
  const tLen = parseFloat(tileLength) || 0;
  const tPerBox = parseInt(tilesPerBox, 10) || 10;
  const unitPrice = parseFloat(pricePerSqFt) || 0;

  // Convert room dimensions to feet & meters
  const roomLengthFt = roomUnit === "m" ? rLen * 3.28084 : rLen;
  const roomWidthFt = roomUnit === "m" ? rWid * 3.28084 : rWid;
  const roomAreaSqFt = roomLengthFt * roomWidthFt;
  const roomAreaSqM = roomAreaSqFt * 0.092903;

  // Convert tile dimensions to inches
  const tileWidthIn = tileUnit === "cm" ? tWid / 2.54 : tWid;
  const tileLengthIn = tileUnit === "cm" ? tLen / 2.54 : tLen;
  const groutIn = parseFloat(groutGap) || 0;

  // Effective tile area in square feet including grout
  const effTileWidthFt = (tileWidthIn + groutIn) / 12;
  const effTileLengthFt = (tileLengthIn + groutIn) / 12;
  const tileAreaSqFt = effTileWidthFt * effTileLengthFt;

  // Calculations
  const exactTiles = tileAreaSqFt > 0 ? Math.ceil(roomAreaSqFt / tileAreaSqFt) : 0;
  const tilesWithWaste = Math.ceil(exactTiles * (1 + wastePercent / 100));
  const totalAreaToBuySqFt = tilesWithWaste * tileAreaSqFt;
  const totalAreaToBuySqM = totalAreaToBuySqFt * 0.092903;
  const boxesNeeded = tPerBox > 0 ? Math.ceil(tilesWithWaste / tPerBox) : 0;
  const totalPurchasedTiles = boxesNeeded * tPerBox;
  const extraTiles = totalPurchasedTiles - exactTiles;
  const estimatedCost = unitPrice > 0 ? totalAreaToBuySqFt * unitPrice : 0;

  const resultSummary = `Tile Estimation:
- Room Area: ${roomAreaSqFt.toFixed(1)} sq ft (${roomAreaSqM.toFixed(1)} m²)
- Tile Size: ${tWid}×${tLen} ${tileUnit}
- Waste Buffer: ${wastePercent}%
- Exact Tiles: ${exactTiles}
- Recommended to Purchase: ${tilesWithWaste} tiles (${boxesNeeded} boxes @ ${tPerBox}/box)
- Spare Cut/Repair Tiles: ${extraTiles}`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(resultSummary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [resultSummary]);

  const applyPreset = (preset: (typeof TILE_PRESETS)[0]) => {
    setTileUnit(preset.unit as "in" | "cm");
    setTileWidth(preset.w.toString());
    setTileLength(preset.l.toString());
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Left Column: Room & Tile Inputs */}
        <div className="space-y-5">
          {/* Room Dimensions */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                1. Room Dimensions
              </span>
              <div className="inline-flex rounded-lg bg-slate-200 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setRoomUnit("ft")}
                  className={`px-2.5 py-0.5 rounded-md transition-all ${
                    roomUnit === "ft" ? "bg-white text-blue-600 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  Feet (ft)
                </button>
                <button
                  type="button"
                  onClick={() => setRoomUnit("m")}
                  className={`px-2.5 py-0.5 rounded-md transition-all ${
                    roomUnit === "m" ? "bg-white text-blue-600 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  Meters (m)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={lengthId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Length ({roomUnit})
                </label>
                <input
                  id={lengthId}
                  type="number"
                  min="0"
                  step="any"
                  value={roomLength}
                  onChange={(e) => setRoomLength(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              </div>
              <div>
                <label htmlFor={widthId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Width ({roomUnit})
                </label>
                <input
                  id={widthId}
                  type="number"
                  min="0"
                  step="any"
                  value={roomWidth}
                  onChange={(e) => setRoomWidth(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              </div>
            </div>
            <div className="mt-2 text-2xs text-slate-500 font-mono text-right">
              Area: {roomAreaSqFt.toFixed(1)} sq ft / {roomAreaSqM.toFixed(1)} m²
            </div>
          </div>

          {/* Tile Dimensions */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                2. Tile Dimensions
              </span>
              <div className="inline-flex rounded-lg bg-slate-200 p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setTileUnit("in")}
                  className={`px-2.5 py-0.5 rounded-md transition-all ${
                    tileUnit === "in" ? "bg-white text-blue-600 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  Inches (in)
                </button>
                <button
                  type="button"
                  onClick={() => setTileUnit("cm")}
                  className={`px-2.5 py-0.5 rounded-md transition-all ${
                    tileUnit === "cm" ? "bg-white text-blue-600 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  CM
                </button>
              </div>
            </div>

            {/* Popular presets */}
            <div className="mb-3">
              <span className="text-2xs font-medium text-slate-500 block mb-1.5">
                Popular Tile Sizes:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {TILE_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => applyPreset(p)}
                    className="rounded-md border border-slate-200 bg-white px-2 py-1 text-2xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-colors"
                  >
                    {p.name.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={tileWId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Tile Width ({tileUnit})
                </label>
                <input
                  id={tileWId}
                  type="number"
                  min="0"
                  step="any"
                  value={tileWidth}
                  onChange={(e) => setTileWidth(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              </div>
              <div>
                <label htmlFor={tileLId} className="block text-2xs font-semibold text-slate-500 mb-1">
                  Tile Length ({tileUnit})
                </label>
                <input
                  id={tileLId}
                  type="number"
                  min="0"
                  step="any"
                  value={tileLength}
                  onChange={(e) => setTileLength(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Wastage & Packaging */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-3">
              3. Grout, Wastage &amp; Box Count
            </span>

            <div className="space-y-3">
              <div>
                <label className="block text-2xs font-semibold text-slate-500 mb-1">
                  Wastage Allowance (Recommended: 10% standard, 15% herringbone)
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 10, 15, 20].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWastePercent(w)}
                      className={`rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        wastePercent === w
                          ? "bg-blue-600 text-white shadow-2xs"
                          : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {w}% {w === 10 ? "(Std)" : w === 15 ? "(Diag)" : ""}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label htmlFor={boxId} className="block text-2xs font-semibold text-slate-500 mb-1">
                    Tiles Per Box
                  </label>
                  <input
                    id={boxId}
                    type="number"
                    min="1"
                    value={tilesPerBox}
                    onChange={(e) => setTilesPerBox(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label htmlFor={priceId} className="block text-2xs font-semibold text-slate-500 mb-1">
                    Price Per Sq Ft ($ opt.)
                  </label>
                  <input
                    id={priceId}
                    type="number"
                    min="0"
                    step="any"
                    placeholder="e.g. 3.50"
                    value={pricePerSqFt}
                    onChange={(e) => setPricePerSqFt(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Output Summary Dashboard */}
        <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-blue-50/90 via-slate-50 to-indigo-50/50 border border-blue-200/90 p-5 sm:p-6 shadow-2xs">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-blue-200/60 mb-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                Estimation Summary
              </span>
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-2xs font-bold text-blue-800">
                +{wastePercent}% Buffer Included
              </span>
            </div>

            {/* Main Metric Cards */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl bg-white p-4 border border-blue-100 shadow-2xs">
                <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                  Boxes to Order
                </span>
                <p className="text-3xl font-extrabold text-blue-600 font-mono">
                  {boxesNeeded}
                </p>
                <span className="text-2xs text-slate-500">
                  {totalPurchasedTiles} total tiles inside
                </span>
              </div>

              <div className="rounded-xl bg-white p-4 border border-blue-100 shadow-2xs">
                <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                  Tiles Needed
                </span>
                <p className="text-3xl font-extrabold text-slate-900 font-mono">
                  {tilesWithWaste}
                </p>
                <span className="text-2xs text-slate-500">
                  ({exactTiles} exact + {tilesWithWaste - exactTiles} waste)
                </span>
              </div>
            </div>

            {/* Detailed specs table */}
            <div className="rounded-xl bg-white p-4 border border-blue-100 space-y-2.5 text-xs text-slate-700">
              <div className="flex justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-500">Room Total Area:</span>
                <span className="font-mono font-bold text-slate-900">
                  {roomAreaSqFt.toFixed(1)} sq ft ({roomAreaSqM.toFixed(1)} m²)
                </span>
              </div>
              <div className="flex justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-500">Tile Coverage to Purchase:</span>
                <span className="font-mono font-bold text-slate-900">
                  {totalAreaToBuySqFt.toFixed(1)} sq ft ({totalAreaToBuySqM.toFixed(1)} m²)
                </span>
              </div>
              <div className="flex justify-between pb-1.5 border-b border-slate-100">
                <span className="text-slate-500">Extra Spare / Cut Tiles:</span>
                <span className="font-mono font-semibold text-emerald-600">
                  +{extraTiles} tiles spare
                </span>
              </div>
              {estimatedCost > 0 && (
                <div className="flex justify-between pt-1 text-sm font-bold text-blue-900">
                  <span>Estimated Material Cost:</span>
                  <span className="font-mono text-blue-700">
                    ${estimatedCost.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            {/* Pro Tips Box */}
            <div className="mt-4 rounded-lg bg-blue-100/60 p-3 text-2xs text-blue-900 leading-relaxed border border-blue-200/50">
              💡 <strong>Pro Tip:</strong> Keep at least 1 unopened box or 5–10 loose tiles stored safely after installation. Tile dye lots change across manufacturing batches, making later replacement tiles impossible to match perfectly.
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-blue-200/60">
            <button
              type="button"
              onClick={handleCopy}
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2.5 text-xs font-bold shadow-2xs transition-all active:scale-95"
            >
              {copied ? "✓ Copied Calculation to Clipboard" : "Copy Tile Breakdown"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


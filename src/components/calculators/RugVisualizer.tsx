"use client";

import { useState } from "react";

interface RugVisualizerProps {
  locale?: "en" | "es" | "pt" | "de";
}

const RUG_OPTIONS = [
  { id: "5x8", label: "5′ × 8′ (152 × 244 cm)", wIn: 60, lIn: 96, sqFt: 40 },
  { id: "8x10", label: "8′ × 10′ (244 × 305 cm) ★ Popular", wIn: 96, lIn: 120, sqFt: 80 },
  { id: "9x12", label: "9′ × 12′ (274 × 366 cm)", wIn: 108, lIn: 144, sqFt: 108 },
  { id: "10x14", label: "10′ × 14′ (305 × 427 cm)", wIn: 120, lIn: 168, sqFt: 140 },
];

const SOFA_OPTIONS = [
  { id: "standard", label: "84″ Standard 3-Seat Sofa", widthIn: 84, depthIn: 36 },
  { id: "loveseat", label: "60″ Compact Loveseat", widthIn: 60, depthIn: 34 },
  { id: "sectional", label: "108″ L-Shaped Sectional", widthIn: 108, depthIn: 84 },
];

const LAYOUT_STYLES = [
  {
    id: "front-legs",
    label: "Front Legs Only (6″–8″ on rug)",
    desc: "The interior designer gold standard. Anchors seating while preserving room flow.",
  },
  {
    id: "all-legs",
    label: "All Legs On (Entire sofa on rug)",
    desc: "Creates a luxurious island zone. Best for open-concept floor plans and great rooms.",
  },
  {
    id: "coffee-table",
    label: "All Legs Off (Coffee Table Only)",
    desc: "Rug floats between furniture. Works well in small studios under 150 sq ft.",
  },
];

export function RugVisualizer({ locale = "en" }: RugVisualizerProps) {
  const [selectedRug, setSelectedRug] = useState("8x10");
  const [selectedSofa, setSelectedSofa] = useState("standard");
  const [selectedLayout, setSelectedLayout] = useState("front-legs");
  const [roomPreset, setRoomPreset] = useState<"small" | "medium" | "large">("medium");

  const rug = RUG_OPTIONS.find((r) => r.id === selectedRug) || RUG_OPTIONS[1];
  const sofa = SOFA_OPTIONS.find((s) => s.id === selectedSofa) || SOFA_OPTIONS[0];

  // Room dimensions in inches based on preset
  const roomDimensions = {
    small: { wIn: 132, lIn: 156, label: "11 × 13 ft (Small Living Room)" },
    medium: { wIn: 168, lIn: 204, label: "14 × 17 ft (Average Living Room)" },
    large: { wIn: 216, lIn: 264, label: "18 × 22 ft (Open Great Room)" },
  }[roomPreset];

  // Evaluate fit
  // Rule 1: Rug length should exceed sofa width by at least 12-16" (6-8" per side)
  const overhangPerSide = (rug.lIn - sofa.widthIn) / 2;
  const isWidthSufficient = overhangPerSide >= 6;
  const isRugTooSmall = overhangPerSide < 0;

  // Rule 2: Wall perimeter bare floor gap (ideal 14" to 24")
  const wallGapWidth = (roomDimensions.wIn - rug.wIn) / 2;
  const wallGapLength = (roomDimensions.lIn - rug.lIn) / 2;
  const isTooBigForRoom = wallGapWidth < 12 || wallGapLength < 12;

  let evaluationStatus = {
    badge: "Optimal Proportion",
    style: "bg-emerald-100 text-emerald-800 border-emerald-300",
    message: `This ${rug.id} rug provides a balanced ${overhangPerSide.toFixed(0)}″ extension past both sides of your ${sofa.label.split(" ")[0]} sofa.`,
  };

  if (isRugTooSmall) {
    evaluationStatus = {
      badge: "Too Small (Awkward Floating Look)",
      style: "bg-rose-100 text-rose-800 border-rose-300",
      message: `The ${rug.id} rug is narrower than your ${sofa.widthIn}″ sofa. Interior designers caution that an undersized rug visually shrinks the living room.`,
    };
  } else if (!isWidthSufficient) {
    evaluationStatus = {
      badge: "Tight Side Margin",
      style: "bg-amber-100 text-amber-800 border-amber-300",
      message: `The rug extends only ${overhangPerSide.toFixed(0)}″ past each side of the sofa. Aim for at least 6″–8″ extension so side tables don't teeter half-on half-off.`,
    };
  } else if (isTooBigForRoom) {
    evaluationStatus = {
      badge: "Crowded Perimeter",
      style: "bg-amber-100 text-amber-800 border-amber-300",
      message: `This rug fills almost the entire ${roomDimensions.label.split(" ")[0]} room. Maintain at least 12″–18″ of visible hardwood or tile border around the walls.`,
    };
  }

  // SVG Scaled coordinates (scale: 1 inch = 1.3 px for 400x300 canvas)
  const canvasW = 560;
  const canvasH = 340;
  const scale = Math.min((canvasW - 40) / roomDimensions.lIn, (canvasH - 40) / roomDimensions.wIn);

  const roomBoxW = roomDimensions.lIn * scale;
  const roomBoxH = roomDimensions.wIn * scale;
  const roomX = (canvasW - roomBoxW) / 2;
  const roomY = (canvasH - roomBoxH) / 2;

  const rugW = rug.lIn * scale;
  const rugH = rug.wIn * scale;
  const rugX = (canvasW - rugW) / 2;
  const rugY = (canvasH - rugH) / 2 + 10;

  const sofaW = sofa.widthIn * scale;
  const sofaH = sofa.depthIn * scale;
  const sofaX = (canvasW - sofaW) / 2;

  // Sofa Y position depends on layout
  let sofaY = rugY - sofaH + 15; // default front legs: front 15px onto rug
  if (selectedLayout === "all-legs") {
    sofaY = rugY + 12; // fully on rug
  } else if (selectedLayout === "coffee-table") {
    sofaY = rugY - sofaH - 12; // completely off rug
  }

  // Coffee table in center of rug
  const coffeeTableW = Math.min(sofaW * 0.6, 52 * scale);
  const coffeeTableH = 26 * scale;
  const coffeeTableX = (canvasW - coffeeTableW) / 2;
  const coffeeTableY = sofaY + sofaH + 20 * scale;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div>
          <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-2xs font-extrabold uppercase tracking-wider text-blue-700 mb-1">
            Interactive Visualizer
          </span>
          <h3 className="text-xl font-bold text-slate-900">
            Sofa-to-Rug Scale &amp; Clearance Simulator
          </h3>
        </div>

        {/* Room Preset Switcher */}
        <div className="flex items-center gap-1.5">
          <span className="text-2xs font-semibold text-slate-500">Room:</span>
          {(["small", "medium", "large"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoomPreset(r)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize transition-all ${
                roomPreset === r
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Control selectors */}
      <div className="grid gap-4 sm:grid-cols-3 mb-6">
        {/* Sofa Selector */}
        <div>
          <label className="block text-2xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            1. Select Sofa Type
          </label>
          <div className="space-y-1.5">
            {SOFA_OPTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSofa(s.id)}
                className={`w-full text-left rounded-xl p-2.5 text-xs font-semibold transition-all border ${
                  selectedSofa === s.id
                    ? "border-blue-600 bg-blue-50/80 text-blue-900"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Rug Selector */}
        <div>
          <label className="block text-2xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            2. Select Rug Size
          </label>
          <div className="space-y-1.5">
            {RUG_OPTIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRug(r.id)}
                className={`w-full text-left rounded-xl p-2.5 text-xs font-semibold transition-all border ${
                  selectedRug === r.id
                    ? "border-blue-600 bg-blue-50/80 text-blue-900"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Layout Style */}
        <div>
          <label className="block text-2xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            3. Placement Style
          </label>
          <div className="space-y-1.5">
            {LAYOUT_STYLES.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setSelectedLayout(l.id)}
                className={`w-full text-left rounded-xl p-2.5 text-xs font-semibold transition-all border ${
                  selectedLayout === l.id
                    ? "border-blue-600 bg-blue-50/80 text-blue-900"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SVG Preview Canvas */}
      <div className="relative rounded-2xl border border-slate-200 bg-slate-900 p-4 overflow-hidden mb-6">
        <div className="flex items-center justify-between text-2xs font-mono text-slate-400 mb-2 px-1">
          <span>FLOOR PLAN SCHEMATIC (TOP-DOWN CAD)</span>
          <span>{roomDimensions.label}</span>
        </div>

        <div className="flex justify-center items-center py-2">
          <svg
            viewBox={`0 0 ${canvasW} ${canvasH}`}
            className="w-full max-w-2xl h-auto select-none"
            style={{ maxHeight: "340px" }}
          >
            {/* Grid Pattern */}
            <defs>
              <pattern id="gridSim" width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#1E293B" strokeWidth="1" />
              </pattern>
            </defs>

            {/* Room Boundary */}
            <rect
              x={roomX}
              y={roomY}
              width={roomBoxW}
              height={roomBoxH}
              rx="8"
              fill="#0F172A"
              stroke="#334155"
              strokeWidth="2"
            />
            <rect
              x={roomX}
              y={roomY}
              width={roomBoxW}
              height={roomBoxH}
              rx="8"
              fill="url(#gridSim)"
            />

            {/* Rug */}
            <rect
              x={rugX}
              y={rugY}
              width={rugW}
              height={rugH}
              rx="6"
              fill="#2563EB"
              fillOpacity="0.25"
              stroke="#3B82F6"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text
              x={rugX + rugW / 2}
              y={rugY + rugH - 12}
              textAnchor="middle"
              fill="#93C5FD"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="700"
            >
              RUG: {rug.id.toUpperCase()} ({rug.sqFt} sq ft)
            </text>

            {/* Sofa */}
            <rect
              x={sofaX}
              y={sofaY}
              width={sofaW}
              height={sofaH}
              rx="6"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            <text
              x={sofaX + sofaW / 2}
              y={sofaY + sofaH / 2 + 4}
              textAnchor="middle"
              fill="#0F172A"
              fontSize="11"
              fontWeight="800"
              fontFamily="system-ui"
            >
              {sofa.widthIn}″ SOFA
            </text>

            {/* Coffee Table */}
            <rect
              x={coffeeTableX}
              y={coffeeTableY}
              width={coffeeTableW}
              height={coffeeTableH}
              rx="4"
              fill="#F59E0B"
              fillOpacity="0.9"
              stroke="#D97706"
              strokeWidth="1.5"
            />
            <text
              x={coffeeTableX + coffeeTableW / 2}
              y={coffeeTableY + coffeeTableH / 2 + 3}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="700"
              fontFamily="system-ui"
            >
              COFFEE TABLE
            </text>

            {/* Overhang Indicators */}
            {overhangPerSide > 0 && (
              <g>
                <line
                  x1={rugX}
                  y1={sofaY + 10}
                  x2={sofaX}
                  y2={sofaY + 10}
                  stroke="#60A5FA"
                  strokeWidth="1.5"
                  strokeDasharray="2 2"
                />
                <line
                  x1={sofaX + sofaW}
                  y1={sofaY + 10}
                  x2={rugX + rugW}
                  y2={sofaY + 10}
                  stroke="#60A5FA"
                  strokeWidth="1.5"
                  strokeDasharray="2 2"
                />
                <text
                  x={rugX + (sofaX - rugX) / 2}
                  y={sofaY + 22}
                  textAnchor="middle"
                  fill="#93C5FD"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  +{overhangPerSide.toFixed(0)}″
                </text>
                <text
                  x={sofaX + sofaW + (rugX + rugW - (sofaX + sofaW)) / 2}
                  y={sofaY + 22}
                  textAnchor="middle"
                  fill="#93C5FD"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  +{overhangPerSide.toFixed(0)}″
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Evaluation Feedback Card */}
      <div className={`rounded-xl border p-4 ${evaluationStatus.style} flex items-start gap-3`}>
        <span className="text-xl">📏</span>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider block mb-0.5">
            {evaluationStatus.badge}
          </span>
          <p className="text-xs sm:text-sm leading-relaxed">
            {evaluationStatus.message}
          </p>
        </div>
      </div>
    </div>
  );
}


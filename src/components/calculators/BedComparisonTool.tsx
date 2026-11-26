"use client";

import { useState } from "react";

interface MattressSpec {
  id: string;
  name: string;
  widthIn: number;
  lengthIn: number;
  widthCm: number;
  lengthCm: number;
  sqFt: number;
  sqM: number;
  sleepers: string;
  widthPerPerson: string;
  idealRoomFt: string;
  idealRoomM: string;
  tag: string;
}

const MATTRESSES: MattressSpec[] = [
  {
    id: "king",
    name: "Standard King",
    widthIn: 76,
    lengthIn: 80,
    widthCm: 193,
    lengthCm: 203,
    sqFt: 42.2,
    sqM: 3.92,
    sleepers: "Couples + Kids / Pets",
    widthPerPerson: "38 inches (96.5 cm)",
    idealRoomFt: "12 × 12 ft (144 sq ft)",
    idealRoomM: "3.66 × 3.66 m",
    tag: "Maximum Width",
  },
  {
    id: "cal-king",
    name: "California King",
    widthIn: 72,
    lengthIn: 84,
    widthCm: 183,
    lengthCm: 213,
    sqFt: 42.0,
    sqM: 3.9,
    sleepers: "Tall Couples (> 6′2″)",
    widthPerPerson: "36 inches (91.4 cm)",
    idealRoomFt: "12 × 13 ft (156 sq ft)",
    idealRoomM: "3.66 × 3.96 m",
    tag: "Extra 4″ Length",
  },
  {
    id: "queen",
    name: "Queen",
    widthIn: 60,
    lengthIn: 80,
    widthCm: 152,
    lengthCm: 203,
    sqFt: 33.3,
    sqM: 3.09,
    sleepers: "Average Couples / Single Adults",
    widthPerPerson: "30 inches (76.2 cm)",
    idealRoomFt: "10 × 10 ft (100 sq ft)",
    idealRoomM: "3.05 × 3.05 m",
    tag: "#1 Most Popular",
  },
  {
    id: "full",
    name: "Full / Double",
    widthIn: 54,
    lengthIn: 75,
    widthCm: 137,
    lengthCm: 191,
    sqFt: 28.1,
    sqM: 2.61,
    sleepers: "Single Adults / Guest Rooms",
    widthPerPerson: "27 inches (68.5 cm)",
    idealRoomFt: "9.5 × 10 ft (95 sq ft)",
    idealRoomM: "2.90 × 3.05 m",
    tag: "Compact Adult",
  },
  {
    id: "twin",
    name: "Twin / Single",
    widthIn: 38,
    lengthIn: 75,
    widthCm: 97,
    lengthCm: 191,
    sqFt: 19.8,
    sqM: 1.84,
    sleepers: "Children / Daybeds / Bunk Beds",
    widthPerPerson: "38 inches (96.5 cm)",
    idealRoomFt: "8 × 10 ft (80 sq ft)",
    idealRoomM: "2.44 × 3.05 m",
    tag: "Single Sleeper",
  },
];

export function BedComparisonTool() {
  const [bedAId, setBedAId] = useState("king");
  const [bedBId, setBedBId] = useState("queen");
  const [roomLengthFt, setRoomLengthFt] = useState("12");
  const [roomWidthFt, setRoomWidthFt] = useState("12");

  const bedA = MATTRESSES.find((m) => m.id === bedAId) || MATTRESSES[0];
  const bedB = MATTRESSES.find((m) => m.id === bedBId) || MATTRESSES[2];

  const rLenIn = (parseFloat(roomLengthFt) || 12) * 12;
  const rWidIn = (parseFloat(roomWidthFt) || 12) * 12;

  // Clearance calculations: bed centered against headboard wall
  // Side clearance per side = (room width - bed width) / 2
  const bedASideClearanceIn = (rWidIn - bedA.widthIn) / 2;
  const bedAFootClearanceIn = rLenIn - bedA.lengthIn;

  const bedBSideClearanceIn = (rWidIn - bedB.widthIn) / 2;
  const bedBFootClearanceIn = rLenIn - bedB.lengthIn;

  const getClearanceStatus = (sideIn: number, footIn: number) => {
    const minClearance = Math.min(sideIn, footIn);
    if (minClearance >= 36) {
      return {
        text: "Generous Clearance (36″+)",
        style: "bg-emerald-100 text-emerald-800 border-emerald-300",
      };
    } else if (minClearance >= 30) {
      return {
        text: "Comfortable (30″–36″)",
        style: "bg-blue-100 text-blue-800 border-blue-300",
      };
    } else if (minClearance >= 24) {
      return {
        text: "Tight Fit (24″–30″)",
        style: "bg-amber-100 text-amber-800 border-amber-300",
      };
    } else {
      return {
        text: "Insufficient Space (<24″)",
        style: "bg-rose-100 text-rose-800 border-rose-300",
      };
    }
  };

  const statusA = getClearanceStatus(bedASideClearanceIn, bedAFootClearanceIn);
  const statusB = getClearanceStatus(bedBSideClearanceIn, bedBFootClearanceIn);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      {/* Comparison Selectors Header */}
      <div className="grid gap-4 sm:grid-cols-2 pb-6 border-b border-slate-100 mb-6">
        <div>
          <label htmlFor="bed-compare-a" className="block text-2xs font-bold uppercase tracking-wider text-blue-700 mb-1.5">
            Compare Bed 1:
          </label>
          <select
            id="bed-compare-a"
            value={bedAId}
            onChange={(e) => setBedAId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none"
          >
            {MATTRESSES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.widthIn}″ × {m.lengthIn}″)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="bed-compare-b" className="block text-2xs font-bold uppercase tracking-wider text-purple-700 mb-1.5">
            Compare Bed 2:
          </label>
          <select
            id="bed-compare-b"
            value={bedBId}
            onChange={(e) => setBedBId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-purple-600 focus:ring-2 focus:ring-purple-100 outline-none"
          >
            {MATTRESSES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.widthIn}″ × {m.lengthIn}″)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Side-by-Side Detailed Specs */}
      <div className="grid gap-6 md:grid-cols-2 mb-8">
        {/* Bed A Card */}
        <div className="rounded-2xl border-2 border-blue-200 bg-blue-50/40 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xl font-extrabold text-blue-900">{bedA.name}</h4>
            <span className="rounded-full bg-blue-600 px-2.5 py-0.5 text-2xs font-bold text-white">
              {bedA.tag}
            </span>
          </div>

          <div className="space-y-2.5 text-xs text-slate-700 mb-4">
            <div className="flex justify-between py-1 border-b border-blue-100">
              <span className="text-slate-500">Dimensions (Inches):</span>
              <span className="font-mono font-bold text-slate-900">
                {bedA.widthIn}″ W × {bedA.lengthIn}″ L
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-blue-100">
              <span className="text-slate-500">Dimensions (Metric):</span>
              <span className="font-mono font-bold text-slate-900">
                {bedA.widthCm} × {bedA.lengthCm} cm
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-blue-100">
              <span className="text-slate-500">Feet &amp; Inches:</span>
              <span className="font-mono font-bold text-slate-900">
                {(bedA.widthIn / 12).toFixed(2)}′ × {(bedA.lengthIn / 12).toFixed(2)}′
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-blue-100">
              <span className="text-slate-500">Total Mattress Area:</span>
              <span className="font-mono font-bold text-slate-900">
                {bedA.sqFt} sq ft ({bedA.sqM} m²)
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-blue-100">
              <span className="text-slate-500">Width Per Person:</span>
              <span className="font-bold text-blue-800">{bedA.widthPerPerson}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Recommended Min. Room:</span>
              <span className="font-mono font-bold text-slate-900">{bedA.idealRoomFt}</span>
            </div>
          </div>
        </div>

        {/* Bed B Card */}
        <div className="rounded-2xl border-2 border-purple-200 bg-purple-50/40 p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xl font-extrabold text-purple-900">{bedB.name}</h4>
            <span className="rounded-full bg-purple-600 px-2.5 py-0.5 text-2xs font-bold text-white">
              {bedB.tag}
            </span>
          </div>

          <div className="space-y-2.5 text-xs text-slate-700 mb-4">
            <div className="flex justify-between py-1 border-b border-purple-100">
              <span className="text-slate-500">Dimensions (Inches):</span>
              <span className="font-mono font-bold text-slate-900">
                {bedB.widthIn}″ W × {bedB.lengthIn}″ L
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-purple-100">
              <span className="text-slate-500">Dimensions (Metric):</span>
              <span className="font-mono font-bold text-slate-900">
                {bedB.widthCm} × {bedB.lengthCm} cm
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-purple-100">
              <span className="text-slate-500">Feet &amp; Inches:</span>
              <span className="font-mono font-bold text-slate-900">
                {(bedB.widthIn / 12).toFixed(2)}′ × {(bedB.lengthIn / 12).toFixed(2)}′
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-purple-100">
              <span className="text-slate-500">Total Mattress Area:</span>
              <span className="font-mono font-bold text-slate-900">
                {bedB.sqFt} sq ft ({bedB.sqM} m²)
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-purple-100">
              <span className="text-slate-500">Width Per Person:</span>
              <span className="font-bold text-purple-800">{bedB.widthPerPerson}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Recommended Min. Room:</span>
              <span className="font-mono font-bold text-slate-900">{bedB.idealRoomFt}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Room Fit Clearance Checker */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
        <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 mb-3">
          Simulate Room Walkways with Your Room Dimensions
        </h4>

        <div className="grid grid-cols-2 gap-4 max-w-md mb-5">
          <div>
            <label htmlFor="bed-room-width" className="block text-2xs font-semibold text-slate-500 mb-1">
              Your Room Width (ft)
            </label>
            <input
              id="bed-room-width"
              type="number"
              min="7"
              step="0.5"
              value={roomWidthFt}
              onChange={(e) => setRoomWidthFt(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
            />
          </div>
          <div>
            <label htmlFor="bed-room-length" className="block text-2xs font-semibold text-slate-500 mb-1">
              Your Room Length (ft)
            </label>
            <input
              id="bed-room-length"
              type="number"
              min="7"
              step="0.5"
              value={roomLengthFt}
              onChange={(e) => setRoomLengthFt(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:border-blue-600 outline-none"
            />
          </div>
        </div>

        {/* Walkway Comparison Results */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Bed A Clearance */}
          <div className="rounded-xl bg-white p-4 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-blue-900">{bedA.name} Fit</span>
              <span className={`rounded-full px-2 py-0.5 text-2xs font-bold border ${statusA.style}`}>
                {statusA.text}
              </span>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>
                Side Walkways:{" "}
                <strong className="text-slate-900 font-mono">
                  {bedASideClearanceIn > 0 ? `${bedASideClearanceIn.toFixed(0)}″ (${(bedASideClearanceIn * 2.54).toFixed(0)} cm)` : "No clearance"}
                </strong>
              </div>
              <div>
                Foot of Bed Clearance:{" "}
                <strong className="text-slate-900 font-mono">
                  {bedAFootClearanceIn > 0 ? `${bedAFootClearanceIn.toFixed(0)}″ (${(bedAFootClearanceIn * 2.54).toFixed(0)} cm)` : "No clearance"}
                </strong>
              </div>
            </div>
          </div>

          {/* Bed B Clearance */}
          <div className="rounded-xl bg-white p-4 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-purple-900">{bedB.name} Fit</span>
              <span className={`rounded-full px-2 py-0.5 text-2xs font-bold border ${statusB.style}`}>
                {statusB.text}
              </span>
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>
                Side Walkways:{" "}
                <strong className="text-slate-900 font-mono">
                  {bedBSideClearanceIn > 0 ? `${bedBSideClearanceIn.toFixed(0)}″ (${(bedBSideClearanceIn * 2.54).toFixed(0)} cm)` : "No clearance"}
                </strong>
              </div>
              <div>
                Foot of Bed Clearance:{" "}
                <strong className="text-slate-900 font-mono">
                  {bedBFootClearanceIn > 0 ? `${bedBFootClearanceIn.toFixed(0)}″ (${(bedBFootClearanceIn * 2.54).toFixed(0)} cm)` : "No clearance"}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


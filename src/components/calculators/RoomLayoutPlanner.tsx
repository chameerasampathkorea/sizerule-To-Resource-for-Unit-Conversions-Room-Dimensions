"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface FurnitureItem {
  id: string;
  name: string;
  emoji: string;
  widthIn: number;
  lengthIn: number;
  color: string;
  enabled: boolean;
  x: number; // position in inches from top-left
  y: number;
}

const DEFAULT_FURNITURE: FurnitureItem[] = [
  { id: "king-bed", name: "King Bed", emoji: "🛏️", widthIn: 76, lengthIn: 80, color: "#818cf8", enabled: false, x: 12, y: 12 },
  { id: "queen-bed", name: "Queen Bed", emoji: "🛏️", widthIn: 60, lengthIn: 80, color: "#a78bfa", enabled: true, x: 12, y: 12 },
  { id: "sofa", name: "3-Seat Sofa", emoji: "🛋️", widthIn: 84, lengthIn: 36, color: "#34d399", enabled: false, x: 12, y: 100 },
  { id: "desk", name: "Standard Desk", emoji: "🖥️", widthIn: 48, lengthIn: 24, color: "#fbbf24", enabled: false, x: 100, y: 12 },
  { id: "dining-table", name: "Dining Table (4p)", emoji: "🍽️", widthIn: 48, lengthIn: 36, color: "#f97316", enabled: false, x: 60, y: 60 },
];

export function RoomLayoutPlanner() {
  const [roomWidthVal, setRoomWidthVal] = useState("12");
  const [roomLengthVal, setRoomLengthVal] = useState("14");
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [furniture, setFurniture] = useState<FurnitureItem[]>(DEFAULT_FURNITURE);
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const roomWidth = parseFloat(roomWidthVal) || 0;
  const roomLength = parseFloat(roomLengthVal) || 0;
  const roomWidthIn = (unit === "m" ? roomWidth * 3.28084 : roomWidth) * 12;
  const roomLengthIn = (unit === "m" ? roomLength * 3.28084 : roomLength) * 12;
  const roomWidthFt = roomWidthIn / 12;
  const roomLengthFt = roomLengthIn / 12;
  const roomSqFt = roomWidthFt * roomLengthFt;

  const enabledFurniture = furniture.filter((f) => f.enabled);
  const furnitureArea = enabledFurniture.reduce((sum, f) => sum + (f.widthIn * f.lengthIn) / 144, 0);
  const freeSpace = roomSqFt - furnitureArea;
  const freePercent = roomSqFt > 0 ? (freeSpace / roomSqFt) * 100 : 0;

  // Drawing
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || roomWidthIn <= 0 || roomLengthIn <= 0) return;

    const dpr = window.devicePixelRatio || 1;
    const containerWidth = container.clientWidth;
    const maxCanvasHeight = 500;

    // Scale to fit
    const scaleX = containerWidth / roomWidthIn;
    const scaleY = maxCanvasHeight / roomLengthIn;
    const scale = Math.min(scaleX, scaleY) * 0.9;

    const canvasWidth = roomWidthIn * scale;
    const canvasHeight = roomLengthIn * scale;

    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;
    canvas.width = canvasWidth * dpr;
    canvas.height = canvasHeight * dpr;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    // Background
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Grid lines (every 12 inches = 1 foot)
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 0.5;
    for (let x = 0; x <= roomWidthIn; x += 12) {
      const px = x * scale;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, canvasHeight);
      ctx.stroke();
    }
    for (let y = 0; y <= roomLengthIn; y += 12) {
      const py = y * scale;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(canvasWidth, py);
      ctx.stroke();
    }

    // Room border
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, canvasWidth, canvasHeight);

    // Dimension labels
    ctx.fillStyle = "#475569";
    ctx.font = "bold 11px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${roomWidthFt.toFixed(1)}′`, canvasWidth / 2, canvasHeight + 16);
    ctx.save();
    ctx.translate(-10, canvasHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(`${roomLengthFt.toFixed(1)}′`, 0, 0);
    ctx.restore();

    // Furniture
    enabledFurniture.forEach((f) => {
      const fx = f.x * scale;
      const fy = f.y * scale;
      const fw = f.widthIn * scale;
      const fh = f.lengthIn * scale;

      // Check if within room bounds
      const isInBounds = f.x >= 0 && f.y >= 0 && f.x + f.widthIn <= roomWidthIn && f.y + f.lengthIn <= roomLengthIn;

      // Furniture rectangle
      ctx.fillStyle = f.color + "33";
      ctx.fillRect(fx, fy, fw, fh);
      ctx.strokeStyle = isInBounds ? f.color : "#ef4444";
      ctx.lineWidth = 2;
      ctx.strokeRect(fx, fy, fw, fh);

      // Label
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 10px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      const labelY = fy + fh / 2;
      ctx.fillText(f.name, fx + fw / 2, labelY - 5);
      ctx.font = "9px Inter, system-ui, sans-serif";
      ctx.fillStyle = "#64748b";
      ctx.fillText(`${f.widthIn}″×${f.lengthIn}″`, fx + fw / 2, labelY + 8);
    });
  }, [roomWidthIn, roomLengthIn, roomWidthFt, roomLengthFt, enabledFurniture]);

  useEffect(() => {
    draw();
    const handleResize = () => draw();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [draw]);

  // Interaction helpers
  const getScale = () => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || roomWidthIn <= 0 || roomLengthIn <= 0) return 1;
    const containerWidth = container.clientWidth;
    const maxCanvasHeight = 500;
    const scaleX = containerWidth / roomWidthIn;
    const scaleY = maxCanvasHeight / roomLengthIn;
    return Math.min(scaleX, scaleY) * 0.9;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scale = getScale();
    const mx = (e.clientX - rect.left) / scale;
    const my = (e.clientY - rect.top) / scale;

    // Find which furniture is hit (reverse order for top-most)
    for (let i = enabledFurniture.length - 1; i >= 0; i--) {
      const f = enabledFurniture[i];
      if (mx >= f.x && mx <= f.x + f.widthIn && my >= f.y && my <= f.y + f.lengthIn) {
        setDragging(f.id);
        setDragOffset({ x: mx - f.x, y: my - f.y });
        canvas.setPointerCapture(e.pointerId);
        return;
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragging) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scale = getScale();
    const mx = (e.clientX - rect.left) / scale;
    const my = (e.clientY - rect.top) / scale;

    setFurniture((prev) =>
      prev.map((f) =>
        f.id === dragging
          ? { ...f, x: Math.max(0, mx - dragOffset.x), y: Math.max(0, my - dragOffset.y) }
          : f
      )
    );
  };

  const handlePointerUp = () => {
    setDragging(null);
  };

  const toggleFurniture = (id: string) => {
    setFurniture((prev) =>
      prev.map((f) => (f.id === id ? { ...f, enabled: !f.enabled } : f))
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">
          Interactive 2D Room Layout Planner
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Set room dimensions, toggle furniture, and drag items to plan your layout
        </p>
      </div>

      {/* Room Dimensions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        <div>
          <label htmlFor="planner-width" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Room Width ({unit})
          </label>
          <input
            id="planner-width"
            type="number"
            min="1"
            step="0.5"
            value={roomWidthVal}
            onChange={(e) => setRoomWidthVal(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
        </div>
        <div>
          <label htmlFor="planner-length" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Room Length ({unit})
          </label>
          <input
            id="planner-length"
            type="number"
            min="1"
            step="0.5"
            value={roomLengthVal}
            onChange={(e) => setRoomLengthVal(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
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

      {/* Furniture Toggles */}
      <div className="mb-5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
          Toggle Furniture Items
        </h4>
        <div className="flex flex-wrap gap-2">
          {furniture.map((f) => (
            <button
              key={f.id}
              onClick={() => toggleFurniture(f.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold border transition-all ${
                f.enabled
                  ? "border-blue-300 bg-blue-50 text-blue-800 shadow-2xs"
                  : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              <span>{f.emoji}</span>
              <span>{f.name}</span>
              <span className="text-2xs opacity-70">
                {(f.widthIn / 12).toFixed(1)}′×{(f.lengthIn / 12).toFixed(1)}′
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Canvas Area */}
      {roomWidth > 0 && roomLength > 0 && (
        <>
          <div ref={containerRef} className="relative bg-white rounded-xl border border-slate-200 p-4 mb-5 flex items-center justify-center overflow-hidden min-h-[200px]" style={{ paddingLeft: 24 }}>
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="cursor-crosshair touch-none"
              style={{ display: "block" }}
            />
          </div>
          <p className="text-xs text-slate-400 text-center mb-5">
            💡 Click and drag furniture items to reposition them. Grid squares = 1 ft.
          </p>

          {/* Space Summary */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-blue-50/80 border border-blue-200/80 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-blue-600 block mb-0.5">Total Room</span>
              <p className="text-slate-900 font-bold text-lg">{roomSqFt.toFixed(1)} sq ft</p>
              <p className="text-xs text-slate-500">{(roomSqFt * 0.092903).toFixed(1)} m²</p>
            </div>
            <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 p-3.5">
              <span className="text-2xs font-bold uppercase tracking-wider text-amber-600 block mb-0.5">Furniture Coverage</span>
              <p className="text-slate-900 font-bold text-lg">{furnitureArea.toFixed(1)} sq ft</p>
              <p className="text-xs text-slate-500">{enabledFurniture.length} items placed</p>
            </div>
            <div className={`rounded-xl border p-3.5 ${freePercent > 30 ? "bg-emerald-50/80 border-emerald-200/80" : freePercent > 15 ? "bg-amber-50/80 border-amber-200/80" : "bg-red-50/80 border-red-200/80"}`}>
              <span className={`text-2xs font-bold uppercase tracking-wider block mb-0.5 ${freePercent > 30 ? "text-emerald-600" : freePercent > 15 ? "text-amber-600" : "text-red-600"}`}>Free Floor Space</span>
              <p className="text-slate-900 font-bold text-lg">{freeSpace.toFixed(1)} sq ft ({freePercent.toFixed(0)}%)</p>
              <p className="text-xs text-slate-500">
                {freePercent > 30 ? "✓ Comfortable" : freePercent > 15 ? "⚠ Snug" : "✗ Too Crowded"}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

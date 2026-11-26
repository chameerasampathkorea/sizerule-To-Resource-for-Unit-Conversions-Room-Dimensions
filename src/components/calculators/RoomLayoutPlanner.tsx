"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";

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
  rotation: number; // 0, 90, 180, 270
  kind?: "bed" | "generic";
}

const DEFAULT_FURNITURE: FurnitureItem[] = [
  { id: "king-bed", name: "King Bed", emoji: "🛏️", widthIn: 76, lengthIn: 80, color: "#4f46e5", enabled: false, x: 12, y: 12, rotation: 0, kind: "bed" },
  { id: "queen-bed", name: "Queen Bed", emoji: "🛏️", widthIn: 60, lengthIn: 80, color: "#7c3aed", enabled: true, x: 12, y: 12, rotation: 0, kind: "bed" },
  { id: "full-bed", name: "Full Bed", emoji: "🛏️", widthIn: 54, lengthIn: 75, color: "#7c3aed", enabled: false, x: 12, y: 12, rotation: 0, kind: "bed" },
  { id: "twin-bed", name: "Twin Bed", emoji: "🛏️", widthIn: 38, lengthIn: 75, color: "#7c3aed", enabled: false, x: 12, y: 12, rotation: 0, kind: "bed" },
  { id: "sofa", name: "3-Seat Sofa", emoji: "🛋️", widthIn: 84, lengthIn: 36, color: "#059669", enabled: false, x: 12, y: 100, rotation: 0 },
  { id: "desk", name: "Standard Desk", emoji: "🖥️", widthIn: 48, lengthIn: 24, color: "#d97706", enabled: false, x: 100, y: 12, rotation: 0 },
  { id: "dining-table", name: "Dining Table (4p)", emoji: "🍽️", widthIn: 48, lengthIn: 36, color: "#ea580c", enabled: false, x: 60, y: 60, rotation: 0 },
  { id: "nightstand", name: "Nightstand", emoji: "🪔", widthIn: 20, lengthIn: 16, color: "#a16207", enabled: false, x: 0, y: 0, rotation: 0, kind: "generic" },
  { id: "wardrobe", name: "Wardrobe", emoji: "🚪", widthIn: 48, lengthIn: 24, color: "#475569", enabled: false, x: 0, y: 0, rotation: 0, kind: "generic" },
  { id: "dresser", name: "Dresser", emoji: "🗄️", widthIn: 60, lengthIn: 18, color: "#92400e", enabled: false, x: 0, y: 0, rotation: 0, kind: "generic" },
  { id: "armchair", name: "Armchair", emoji: "🪑", widthIn: 32, lengthIn: 32, color: "#0d9488", enabled: false, x: 0, y: 0, rotation: 0, kind: "generic" },
  { id: "coffee-table", name: "Coffee Table", emoji: "☕", widthIn: 48, lengthIn: 24, color: "#b45309", enabled: false, x: 0, y: 0, rotation: 0, kind: "generic" },
  { id: "tv-stand", name: "TV Stand", emoji: "📺", widthIn: 60, lengthIn: 18, color: "#334155", enabled: false, x: 0, y: 0, rotation: 0, kind: "generic" },
];

const SNAP_IN = 6; // grid snap step in inches when "Snap to grid" is on

// Keep an item fully inside the room when it fits; otherwise pin it to the top-left wall.
function clampToRoom(x: number, y: number, w: number, h: number, roomW: number, roomH: number) {
  return {
    x: Math.round(w <= roomW ? Math.min(Math.max(0, x), roomW - w) : 0),
    y: Math.round(h <= roomH ? Math.min(Math.max(0, y), roomH - h) : 0),
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number
) {
  if (w <= 0 || h <= 0) return;
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function RoomLayoutPlanner() {
  const [roomWidthVal, setRoomWidthVal] = useState("12");
  const [roomLengthVal, setRoomLengthVal] = useState("14");
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [furniture, setFurniture] = useState<FurnitureItem[]>(DEFAULT_FURNITURE);
  const [selectedId, setSelectedId] = useState<string | null>("queen-bed");
  const [dragging, setDragging] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [canvasPos, setCanvasPos] = useState({ scale: 1, width: 0, height: 0 });
  const [snapToGrid, setSnapToGrid] = useState(true);
  const lastRotateAt = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const roomWidth = parseFloat(roomWidthVal) || 0;
  const roomLength = parseFloat(roomLengthVal) || 0;
  const roomWidthIn = (unit === "m" ? roomWidth * 3.28084 : roomWidth) * 12;
  const roomLengthIn = (unit === "m" ? roomLength * 3.28084 : roomLength) * 12;
  const roomWidthFt = roomWidthIn / 12;
  const roomLengthFt = roomLengthIn / 12;
  const roomSqFt = roomWidthFt * roomLengthFt;

  // Memoized: this array is an effect dependency. A fresh array every render made the
  // canvas effect re-run on every render -> setCanvasPos -> render -> ... (infinite loop
  // that froze client-side navigation away from this page).
  const enabledFurniture = useMemo(() => furniture.filter((f) => f.enabled), [furniture]);
  const furnitureArea = enabledFurniture.reduce((sum, f) => sum + (f.widthIn * f.lengthIn) / 144, 0);
  const freeSpace = roomSqFt - furnitureArea;
  const freePercent = roomSqFt > 0 ? (freeSpace / roomSqFt) * 100 : 0;

  // Real-time clearance checks
  const outOfBoundsItems = enabledFurniture.filter(
    (f) => f.x < 0 || f.y < 0 || f.x + f.widthIn > roomWidthIn || f.y + f.lengthIn > roomLengthIn
  );

  // Rotation handler: rotates 90° around the item's center and keeps it inside the room.
  // A short guard stops a double-click on a Rotate button from rotating twice
  // (which would put the item straight back and look like nothing happened).
  const rotateFurniture = useCallback(
    (id: string) => {
      const now = Date.now();
      if (now - lastRotateAt.current < 300) return;
      lastRotateAt.current = now;
      setFurniture((prev) =>
        prev.map((f) => {
          if (f.id !== id) return f;
          const cx = f.x + f.widthIn / 2;
          const cy = f.y + f.lengthIn / 2;
          const w = f.lengthIn;
          const h = f.widthIn;
          const pos = clampToRoom(cx - w / 2, cy - h / 2, w, h, roomWidthIn, roomLengthIn);
          return { ...f, ...pos, widthIn: w, lengthIn: h, rotation: ((f.rotation || 0) + 90) % 360 };
        })
      );
    },
    [roomWidthIn, roomLengthIn]
  );

  const moveSelected = useCallback(
    (dx: number, dy: number) => {
      if (!selectedId) return;
      setFurniture((prev) =>
        prev.map((f) =>
          f.id === selectedId
            ? { ...f, ...clampToRoom(f.x + dx, f.y + dy, f.widthIn, f.lengthIn, roomWidthIn, roomLengthIn) }
            : f
        )
      );
    },
    [selectedId, roomWidthIn, roomLengthIn]
  );

  const centerSelected = () => {
    if (!selectedId) return;
    setFurniture((prev) =>
      prev.map((f) =>
        f.id === selectedId
          ? {
              ...f,
              ...clampToRoom(
                (roomWidthIn - f.widthIn) / 2,
                (roomLengthIn - f.lengthIn) / 2,
                f.widthIn,
                f.lengthIn,
                roomWidthIn,
                roomLengthIn
              ),
            }
          : f
      )
    );
  };

  const clearAll = () => {
    setFurniture((prev) => prev.map((f) => ({ ...f, enabled: false })));
    setSelectedId(null);
  };

  // Keyboard controls (active when the planner canvas has focus):
  // R = rotate, arrows = nudge 1″ (Shift = 1 ft), Delete/Backspace = remove, Esc = deselect.
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!selectedId) return;
    const step = e.shiftKey ? 12 : 1;
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    if (moves[e.key]) {
      e.preventDefault();
      moveSelected(...moves[e.key]);
    } else if (e.key === "r" || e.key === "R") {
      e.preventDefault();
      rotateFurniture(selectedId);
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      toggleFurniture(selectedId);
    } else if (e.key === "Escape") {
      setSelectedId(null);
    }
  };

  // Architectural CAD Drawing function for furniture objects
  const drawArchitecturalObject = (
    ctx: CanvasRenderingContext2D,
    f: FurnitureItem,
    fx: number,
    fy: number,
    fw: number,
    fh: number,
    isInBounds: boolean,
    isSelected: boolean
  ) => {
    const isLandscape = fw >= fh;

    // 1. Bed (King or Queen)
    if (f.kind === "bed") {
      // Bed Base
      drawRoundedRect(ctx, fx, fy, fw, fh, 6);
      ctx.fillStyle = isInBounds ? (isSelected ? "#f5f3ff" : "#fafafa") : "#fef2f2";
      ctx.fill();
      ctx.strokeStyle = isInBounds ? (isSelected ? "#6366f1" : "#94a3b8") : "#ef4444";
      ctx.lineWidth = isSelected ? 2 : 1.5;
      ctx.stroke();

      if (!isLandscape) {
        // Vertical Bed: Headboard at Top
        const headH = Math.max(6, Math.min(14, fh * 0.1));
        drawRoundedRect(ctx, fx, fy, fw, headH, 3);
        ctx.fillStyle = isSelected ? "#4338ca" : "#334155";
        ctx.fill();

        // Two Pillows
        const pillowW = fw * 0.38;
        const pillowH = fh * 0.18;
        const pillowY = fy + headH + 4;
        const gap = fw * 0.08;
        const p1X = fx + (fw - pillowW * 2 - gap) / 2;
        const p2X = p1X + pillowW + gap;

        // Pillow 1
        drawRoundedRect(ctx, p1X, pillowY, pillowW, pillowH, 4);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.stroke();
        // Pillow crease
        ctx.beginPath();
        ctx.moveTo(p1X + 4, pillowY + pillowH / 2);
        ctx.lineTo(p1X + pillowW - 4, pillowY + pillowH / 2);
        ctx.strokeStyle = "#e2e8f0";
        ctx.stroke();

        // Pillow 2
        drawRoundedRect(ctx, p2X, pillowY, pillowW, pillowH, 4);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.stroke();
        // Pillow crease
        ctx.beginPath();
        ctx.moveTo(p2X + 4, pillowY + pillowH / 2);
        ctx.lineTo(p2X + pillowW - 4, pillowY + pillowH / 2);
        ctx.strokeStyle = "#e2e8f0";
        ctx.stroke();

        // Folded Blanket / Duvet lines
        const blanketY = fy + fh * 0.44;
        ctx.fillStyle = f.id === "king-bed" ? "#e0e7ff" : "#ede9fe";
        ctx.beginPath();
        ctx.moveTo(fx, blanketY);
        ctx.lineTo(fx + fw, blanketY);
        ctx.lineTo(fx + fw, fy + fh - 6);
        ctx.quadraticCurveTo(fx + fw, fy + fh, fx + fw - 6, fy + fh);
        ctx.lineTo(fx + 6, fy + fh);
        ctx.quadraticCurveTo(fx, fy + fh, fx, fy + fh - 6);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = isSelected ? "#818cf8" : "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Fold line
        ctx.beginPath();
        ctx.moveTo(fx + 2, blanketY + 6);
        ctx.lineTo(fx + fw - 2, blanketY + 6);
        ctx.strokeStyle = "#94a3b8";
        ctx.stroke();
      } else {
        // Horizontal Bed: Headboard on Left
        const headW = Math.max(6, Math.min(14, fw * 0.1));
        drawRoundedRect(ctx, fx, fy, headW, fh, 3);
        ctx.fillStyle = isSelected ? "#4338ca" : "#334155";
        ctx.fill();

        // Two Pillows stacked vertically
        const pillowW = fw * 0.18;
        const pillowH = fh * 0.38;
        const pillowX = fx + headW + 4;
        const gap = fh * 0.08;
        const p1Y = fy + (fh - pillowH * 2 - gap) / 2;
        const p2Y = p1Y + pillowH + gap;

        // Pillow 1
        drawRoundedRect(ctx, pillowX, p1Y, pillowW, pillowH, 4);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Pillow 2
        drawRoundedRect(ctx, pillowX, p2Y, pillowW, pillowH, 4);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Folded Blanket lines
        const blanketX = fx + fw * 0.44;
        ctx.fillStyle = f.id === "king-bed" ? "#e0e7ff" : "#ede9fe";
        ctx.beginPath();
        ctx.moveTo(blanketX, fy);
        ctx.lineTo(fx + fw - 6, fy);
        ctx.quadraticCurveTo(fx + fw, fy, fx + fw, fy + 6);
        ctx.lineTo(fx + fw, fy + fh - 6);
        ctx.quadraticCurveTo(fx + fw, fy + fh, fx + fw - 6, fy + fh);
        ctx.lineTo(blanketX, fy + fh);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = isSelected ? "#818cf8" : "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Fold line
        ctx.beginPath();
        ctx.moveTo(blanketX + 6, fy + 2);
        ctx.lineTo(blanketX + 6, fy + fh - 2);
        ctx.strokeStyle = "#94a3b8";
        ctx.stroke();
      }
    }
    // 2. 3-Seat Sofa
    else if (f.id === "sofa") {
      // Main Frame
      drawRoundedRect(ctx, fx, fy, fw, fh, 6);
      ctx.fillStyle = isInBounds ? "#ecfdf5" : "#fef2f2";
      ctx.fill();
      ctx.strokeStyle = isInBounds ? (isSelected ? "#059669" : "#10b981") : "#ef4444";
      ctx.lineWidth = isSelected ? 2 : 1.5;
      ctx.stroke();

      if (isLandscape) {
        // Landscape Sofa: Backrest at Top, Armrests Left & Right
        const backH = Math.max(6, Math.min(14, fh * 0.28));
        const armW = Math.max(6, Math.min(14, fw * 0.1));

        // Backrest
        drawRoundedRect(ctx, fx, fy, fw, backH, 4);
        ctx.fillStyle = "#059669";
        ctx.fill();

        // Armrests
        drawRoundedRect(ctx, fx, fy, armW, fh, 4);
        ctx.fillStyle = "#10b981";
        ctx.fill();
        drawRoundedRect(ctx, fx + fw - armW, fy, armW, fh, 4);
        ctx.fillStyle = "#10b981";
        ctx.fill();

        // 3 Seat Cushions
        const cushionAreaW = fw - armW * 2 - 4;
        const cushionW = cushionAreaW / 3;
        const cushionH = fh - backH - 4;
        const cushionY = fy + backH + 2;

        for (let i = 0; i < 3; i++) {
          const cx = fx + armW + 2 + i * cushionW;
          drawRoundedRect(ctx, cx + 1, cushionY, cushionW - 2, cushionH, 3);
          ctx.fillStyle = "#d1fae5";
          ctx.fill();
          ctx.strokeStyle = "#6ee7b7";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      } else {
        // Portrait Sofa: Backrest on Left, Armrests Top & Bottom
        const backW = Math.max(6, Math.min(14, fw * 0.28));
        const armH = Math.max(6, Math.min(14, fh * 0.1));

        // Backrest
        drawRoundedRect(ctx, fx, fy, backW, fh, 4);
        ctx.fillStyle = "#059669";
        ctx.fill();

        // Armrests
        drawRoundedRect(ctx, fx, fy, fw, armH, 4);
        ctx.fillStyle = "#10b981";
        ctx.fill();
        drawRoundedRect(ctx, fx, fy + fh - armH, fw, armH, 4);
        ctx.fillStyle = "#10b981";
        ctx.fill();

        // 3 Seat Cushions vertically
        const cushionAreaH = fh - armH * 2 - 4;
        const cushionH = cushionAreaH / 3;
        const cushionW = fw - backW - 4;
        const cushionX = fx + backW + 2;

        for (let i = 0; i < 3; i++) {
          const cy = fy + armH + 2 + i * cushionH;
          drawRoundedRect(ctx, cushionX, cy + 1, cushionW, cushionH - 2, 3);
          ctx.fillStyle = "#d1fae5";
          ctx.fill();
          ctx.strokeStyle = "#6ee7b7";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    // 3. Standard Desk
    else if (f.id === "desk") {
      // Desk Surface
      drawRoundedRect(ctx, fx, fy, fw, fh, 4);
      ctx.fillStyle = isInBounds ? "#fffbeb" : "#fef2f2";
      ctx.fill();
      ctx.strokeStyle = isInBounds ? (isSelected ? "#d97706" : "#f59e0b") : "#ef4444";
      ctx.lineWidth = isSelected ? 2 : 1.5;
      ctx.stroke();

      if (isLandscape) {
        // Laptop/Monitor outline in top-center
        const monitorW = fw * 0.45;
        const monitorH = fh * 0.25;
        const monX = fx + (fw - monitorW) / 2;
        const monY = fy + 4;
        drawRoundedRect(ctx, monX, monY, monitorW, monitorH, 2);
        ctx.fillStyle = "#334155";
        ctx.fill();
        // Keyboard area
        const keyW = monitorW * 0.85;
        const keyH = fh * 0.22;
        drawRoundedRect(ctx, fx + (fw - keyW) / 2, monY + monitorH + 3, keyW, keyH, 2);
        ctx.fillStyle = "#e2e8f0";
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.stroke();

        // Tucked Office Chair (drawn at bottom edge)
        const chairR = Math.min(fw * 0.16, fh * 0.26);
        const chairX = fx + fw / 2;
        const chairY = fy + fh - 2;
        ctx.beginPath();
        ctx.arc(chairX, chairY, chairR, 0, Math.PI * 2);
        ctx.fillStyle = "#475569";
        ctx.fill();
        // Ergonomic curved backrest arc
        ctx.beginPath();
        ctx.arc(chairX, chairY + 2, chairR + 2, Math.PI * 0.15, Math.PI * 0.85);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 3;
        ctx.stroke();
      } else {
        // Rotated 90° Desk
        const monitorW = fw * 0.25;
        const monitorH = fh * 0.45;
        const monX = fx + 4;
        const monY = fy + (fh - monitorH) / 2;
        drawRoundedRect(ctx, monX, monY, monitorW, monitorH, 2);
        ctx.fillStyle = "#334155";
        ctx.fill();
        // Keyboard area
        const keyW = fw * 0.22;
        const keyH = monitorH * 0.85;
        drawRoundedRect(ctx, monX + monitorW + 3, fy + (fh - keyH) / 2, keyW, keyH, 2);
        ctx.fillStyle = "#e2e8f0";
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.stroke();

        // Tucked Office Chair (drawn at right edge)
        const chairR = Math.min(fw * 0.26, fh * 0.16);
        const chairX = fx + fw - 2;
        const chairY = fy + fh / 2;
        ctx.beginPath();
        ctx.arc(chairX, chairY, chairR, 0, Math.PI * 2);
        ctx.fillStyle = "#475569";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(chairX + 2, chairY, chairR + 2, -Math.PI * 0.35, Math.PI * 0.35);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }
    // 4. Dining Table (4p)
    else if (f.id === "dining-table") {
      // Outer zone (furniture bounds)
      ctx.strokeStyle = isInBounds ? (isSelected ? "#ea580c" : "#cbd5e1") : "#ef4444";
      ctx.lineWidth = isSelected ? 1.8 : 1;
      if (isSelected) {
        drawRoundedRect(ctx, fx, fy, fw, fh, 6);
        ctx.stroke();
      }

      // Center Dining Tabletop
      const tableW = fw * 0.65;
      const tableH = fh * 0.65;
      const tx = fx + (fw - tableW) / 2;
      const ty = fy + (fh - tableH) / 2;
      drawRoundedRect(ctx, tx, ty, tableW, tableH, 5);
      ctx.fillStyle = isInBounds ? "#ffedd5" : "#fef2f2";
      ctx.fill();
      ctx.strokeStyle = isInBounds ? "#ea580c" : "#ef4444";
      ctx.lineWidth = 2;
      ctx.stroke();

      // 4 Chairs around table
      // Top Chair
      const chairW = tableW * 0.45;
      const chairH = (fh - tableH) / 2 - 2;
      drawRoundedRect(ctx, fx + (fw - chairW) / 2, fy + 1, chairW, chairH, 3);
      ctx.fillStyle = "#78350f";
      ctx.fill();
      // Bottom Chair
      drawRoundedRect(ctx, fx + (fw - chairW) / 2, ty + tableH + 1, chairW, chairH, 3);
      ctx.fillStyle = "#78350f";
      ctx.fill();
      // Left Chair
      const sideChairW = (fw - tableW) / 2 - 2;
      const sideChairH = tableH * 0.45;
      drawRoundedRect(ctx, fx + 1, fy + (fh - sideChairH) / 2, sideChairW, sideChairH, 3);
      ctx.fillStyle = "#78350f";
      ctx.fill();
      // Right Chair
      drawRoundedRect(ctx, tx + tableW + 1, fy + (fh - sideChairH) / 2, sideChairW, sideChairH, 3);
      ctx.fillStyle = "#78350f";
      ctx.fill();
    }
    // 5. Generic furniture (nightstand, wardrobe, dresser, armchair, coffee table, TV stand)
    else {
      drawRoundedRect(ctx, fx, fy, fw, fh, 4);
      ctx.fillStyle = isInBounds ? `${f.color}22` : "#fef2f2";
      ctx.fill();
      ctx.strokeStyle = isInBounds ? (isSelected ? "#2563eb" : f.color) : "#ef4444";
      ctx.lineWidth = isSelected ? 2 : 1.5;
      ctx.stroke();
    }

    // Label Badge (skipped on items too small to hold text)
    if (fw >= 44 && fh >= 26) {
    const labelY = fy + fh / 2;
    ctx.fillStyle = isInBounds ? "#0f172a" : "#dc2626";
    ctx.font = "bold 10px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(f.name, fx + fw / 2, labelY - 4);

    ctx.font = "9px Inter, system-ui, sans-serif";
    ctx.fillStyle = isInBounds ? "#64748b" : "#b91c1c";
    ctx.fillText(`${f.widthIn}″×${f.lengthIn}″`, fx + fw / 2, labelY + 9);
    }

    // Selected highlight handles
    if (isSelected) {
      const handleSize = 6;
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(fx - handleSize / 2, fy - handleSize / 2, handleSize, handleSize);
      ctx.fillRect(fx + fw - handleSize / 2, fy - handleSize / 2, handleSize, handleSize);
      ctx.fillRect(fx - handleSize / 2, fy + fh - handleSize / 2, handleSize, handleSize);
      ctx.fillRect(fx + fw - handleSize / 2, fy + fh - handleSize / 2, handleSize, handleSize);
    }

    // Out of bounds warning tag
    if (!isInBounds) {
      ctx.fillStyle = "#ef4444";
      drawRoundedRect(ctx, fx + fw / 2 - 42, fy + 3, 84, 15, 7);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 8px Inter, system-ui, sans-serif";
      ctx.fillText("⚠ OUT OF ROOM", fx + fw / 2, fy + 14);
    }
  };

  // Canvas drawing effect
  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container || roomWidthIn <= 0 || roomLengthIn <= 0) return;

      const dpr = window.devicePixelRatio || 1;
      const containerWidth = container.clientWidth;
      const maxCanvasHeight = 520;

      // Scale to fit
      const scaleX = (containerWidth - 36) / roomWidthIn;
      const scaleY = maxCanvasHeight / roomLengthIn;
      const scale = Math.min(scaleX, scaleY) * 0.92;

      const canvasWidth = roomWidthIn * scale;
      const canvasHeight = roomLengthIn * scale;

      // Only update state when the size actually changed, so drawing never triggers a re-render loop
      setCanvasPos((prev) =>
        prev.scale === scale && prev.width === canvasWidth && prev.height === canvasHeight
          ? prev
          : { scale, width: canvasWidth, height: canvasHeight }
      );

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
      ctx.lineWidth = 0.6;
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

      // Room border (Thick architectural wall profile)
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 0, canvasWidth, canvasHeight);

      // Dimension labels
      ctx.fillStyle = "#475569";
      ctx.font = "bold 11px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${roomWidthFt.toFixed(1)}′ (${(roomWidthFt * 0.3048).toFixed(2)}m)`, canvasWidth / 2, canvasHeight - 8);

      ctx.save();
      ctx.translate(14, canvasHeight / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(`${roomLengthFt.toFixed(1)}′ (${(roomLengthFt * 0.3048).toFixed(2)}m)`, 0, 0);
      ctx.restore();

      // Render Furniture items
      enabledFurniture.forEach((f) => {
        const fx = f.x * scale;
        const fy = f.y * scale;
        const fw = f.widthIn * scale;
        const fh = f.lengthIn * scale;
        const isInBounds =
          f.x >= 0 && f.y >= 0 && f.x + f.widthIn <= roomWidthIn && f.y + f.lengthIn <= roomLengthIn;
        const isSelected = f.id === selectedId;

        drawArchitecturalObject(ctx, f, fx, fy, fw, fh, isInBounds, isSelected);
      });
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [roomWidthIn, roomLengthIn, roomWidthFt, roomLengthFt, enabledFurniture, selectedId]);

  // Pointer interactions
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scale = canvasPos.scale;
    const mx = (e.clientX - rect.left) / scale;
    const my = (e.clientY - rect.top) / scale;

    // Find which furniture is hit (reverse order for top-most)
    for (let i = enabledFurniture.length - 1; i >= 0; i--) {
      const f = enabledFurniture[i];
      if (mx >= f.x && mx <= f.x + f.widthIn && my >= f.y && my <= f.y + f.lengthIn) {
        setSelectedId(f.id);
        setDragging(f.id);
        setDragOffset({ x: mx - f.x, y: my - f.y });
        canvas.setPointerCapture(e.pointerId);
        return;
      }
    }
    // Clicked empty floor: deselect
    setSelectedId(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragging) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scale = canvasPos.scale;
    const mx = (e.clientX - rect.left) / scale;
    const my = (e.clientY - rect.top) / scale;

    const snap = (v: number) => (snapToGrid ? Math.round(v / SNAP_IN) * SNAP_IN : v);
    setFurniture((prev) =>
      prev.map((f) =>
        f.id === dragging
          ? {
              ...f,
              ...clampToRoom(
                snap(mx - dragOffset.x),
                snap(my - dragOffset.y),
                f.widthIn,
                f.lengthIn,
                roomWidthIn,
                roomLengthIn
              ),
            }
          : f
      )
    );
  };

  const handlePointerUp = () => {
    setDragging(null);
  };

  // Double click on canvas to rotate item
  const handleDoubleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scale = canvasPos.scale;
    const mx = (e.clientX - rect.left) / scale;
    const my = (e.clientY - rect.top) / scale;

    for (let i = enabledFurniture.length - 1; i >= 0; i--) {
      const f = enabledFurniture[i];
      if (mx >= f.x && mx <= f.x + f.widthIn && my >= f.y && my <= f.y + f.lengthIn) {
        setSelectedId(f.id);
        rotateFurniture(f.id);
        return;
      }
    }
  };

  const toggleFurniture = (id: string) => {
    setFurniture((prev) =>
      prev.map((f) => {
        if (f.id === id) {
          const nextEnabled = !f.enabled;
          if (nextEnabled) setSelectedId(f.id);
          else if (selectedId === f.id) setSelectedId(null);
          if (!nextEnabled) return { ...f, enabled: false };
          // Place newly added furniture in the middle of the room so it is never off-screen
          const pos = clampToRoom(
            (roomWidthIn - f.widthIn) / 2,
            (roomLengthIn - f.lengthIn) / 2,
            f.widthIn,
            f.lengthIn,
            roomWidthIn,
            roomLengthIn
          );
          return { ...f, ...pos, enabled: true };
        }
        return f;
      })
    );
  };

  const selectedItem = enabledFurniture.find((f) => f.id === selectedId);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900">
            Interactive 2D Room Layout Planner
          </h3>
          <span className="rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-700">
            2D CAD Visualizer
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Set room dimensions, toggle architectural furniture items, rotate 90°, and drag to test walking clearances.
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
        <div className="flex items-center justify-between mb-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Select Furniture to Place
          </h4>
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={snapToGrid}
                onChange={(e) => setSnapToGrid(e.target.checked)}
                className="h-3.5 w-3.5 accent-blue-600"
              />
              Snap to grid
            </label>
            {enabledFurniture.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="text-[11px] font-semibold text-slate-500 hover:text-red-600 transition-colors"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {furniture.map((f) => (
            <button
              key={f.id}
              onClick={() => toggleFurniture(f.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold border transition-all ${
                f.enabled
                  ? "border-blue-400 bg-blue-50 text-blue-900 shadow-2xs ring-1 ring-blue-300"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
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

      {/* Active Selected Item Toolbar */}
      {selectedItem && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50/90 to-indigo-50/70 p-3 shadow-2xs animate-in fade-in">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white shadow-2xs text-sm">
              {selectedItem.emoji}
            </span>
            <div>
              <p className="text-xs font-bold text-slate-900">
                {selectedItem.name}{" "}
                <span className="font-normal text-slate-600">
                  ({selectedItem.widthIn}″ × {selectedItem.lengthIn}″)
                </span>
              </p>
              <p className="text-[11px] text-slate-500">
                Orientation: {selectedItem.widthIn >= selectedItem.lengthIn ? "Horizontal / Landscape" : "Vertical / Portrait"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => rotateFurniture(selectedItem.id)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-blue-700 active:scale-95 transition-all"
              title="Rotate 90 degrees (Press 'R' or Double Click item)"
            >
              <span>↻</span>
              <span>Rotate 90°</span>
              <kbd className="hidden sm:inline-block rounded bg-blue-800/60 px-1.5 py-0.2 text-[10px] font-mono text-blue-100">
                R
              </kbd>
            </button>
            <button
              type="button"
              onClick={centerSelected}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-700 transition-colors"
              title="Move to the center of the room"
            >
              ⊕ Center
            </button>
            <button
              type="button"
              onClick={() => toggleFurniture(selectedItem.id)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-red-600 transition-colors"
              title="Remove from room"
            >
              ✕ Remove
            </button>
          </div>
        </div>
      )}

      {/* Real-time Clearance Boundary Warning Banner */}
      {outOfBoundsItems.length > 0 && (
        <div className="mb-4 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50/95 p-3 text-xs sm:text-sm font-semibold text-red-800 shadow-2xs animate-in fade-in slide-in-from-top-1">
          <span className="text-lg shrink-0">⚠️</span>
          <span>
            <strong>Clearance Warning:</strong> {outOfBoundsItems.map((i) => i.name).join(", ")}{" "}
            {outOfBoundsItems.length === 1 ? "exceeds" : "exceed"} the room boundary ({roomWidthFt.toFixed(1)}′ × {roomLengthFt.toFixed(1)}′)! Rotate 90° (press R) or drag inside.
          </span>
        </div>
      )}

      {/* Canvas Area */}
      {roomWidth > 0 && roomLength > 0 && (
        <>
          <div
            ref={containerRef}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={(e) => e.currentTarget.focus({ preventScroll: true })}
            aria-label="Room layout canvas. Arrow keys move the selected item, R rotates, Delete removes."
            className="relative bg-slate-100/60 rounded-xl border border-slate-200 p-4 mb-3 flex items-center justify-center overflow-hidden min-h-[300px] outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
          >
            <div className="relative inline-block">
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onDoubleClick={handleDoubleClick}
                className="cursor-grab active:cursor-grabbing touch-none rounded-lg shadow-sm"
                style={{ display: "block" }}
              />

              {/* On-Canvas Floating Rotate 90° Button for Selected Item */}
              {selectedItem && canvasPos.scale > 0 && (
                <div
                  className="absolute z-20 pointer-events-auto"
                  style={{
                    left: `${selectedItem.x * canvasPos.scale + (selectedItem.widthIn * canvasPos.scale) / 2}px`,
                    top: `${
                      selectedItem.y * canvasPos.scale >= 30
                        ? selectedItem.y * canvasPos.scale - 30
                        : Math.min(
                            canvasPos.height - 28,
                            (selectedItem.y + selectedItem.lengthIn) * canvasPos.scale + 6
                          )
                    }px`,
                    transform: "translateX(-50%)",
                  }}
                >
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onDoubleClick={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      rotateFurniture(selectedItem.id);
                    }}
                    className="flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-md hover:bg-blue-700 active:scale-95 transition-all border border-white/60 whitespace-nowrap"
                    title="Rotate 90 degrees (Press 'R' or Double-click)"
                  >
                    <span>↻</span>
                    <span>Rotate 90°</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-500 text-center mb-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>💡 <strong>Drag</strong> furniture to position.</span>
            <span>↻ <strong>Double-click</strong> an item or press <kbd className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[10px]">R</kbd> to rotate 90°.</span>
            <span>⌨️ <strong>Arrow keys</strong> nudge (Shift = 1 ft), <kbd className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[10px]">Del</kbd> removes.</span>
            <span>📐 Grid squares = 1 foot (12 inches).</span>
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
            <div
              className={`rounded-xl border p-3.5 ${
                outOfBoundsItems.length > 0
                  ? "bg-red-50/80 border-red-300"
                  : freePercent > 30
                  ? "bg-emerald-50/80 border-emerald-200/80"
                  : freePercent > 15
                  ? "bg-amber-50/80 border-amber-200/80"
                  : "bg-red-50/80 border-red-200/80"
              }`}
            >
              <span
                className={`text-2xs font-bold uppercase tracking-wider block mb-0.5 ${
                  outOfBoundsItems.length > 0
                    ? "text-red-700"
                    : freePercent > 30
                    ? "text-emerald-600"
                    : freePercent > 15
                    ? "text-amber-600"
                    : "text-red-600"
                }`}
              >
                {outOfBoundsItems.length > 0 ? "Boundary Alert" : "Free Floor Space"}
              </span>
              <p className="text-slate-900 font-bold text-lg">
                {freeSpace.toFixed(1)} sq ft ({freePercent.toFixed(0)}%)
              </p>
              <p className="text-xs text-slate-500">
                {outOfBoundsItems.length > 0
                  ? "⚠ Items exceed room walls"
                  : freePercent > 30
                  ? "✓ Comfortable clearance"
                  : freePercent > 15
                  ? "⚠ Snug clearance"
                  : "✗ Crowded floor plan"}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

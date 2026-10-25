"use client";

import { useState, useCallback } from "react";

interface BedSize {
  name: string;
  nameEs: string;
  widthIn: number;
  lengthIn: number;
}

const BED_SIZES: BedSize[] = [
  { name: "Twin", nameEs: "Individual (Twin)", widthIn: 38, lengthIn: 75 },
  { name: "Twin XL", nameEs: "Individual XL (Twin XL)", widthIn: 38, lengthIn: 80 },
  { name: "Full / Double", nameEs: "Matrimonial / Doble (Full)", widthIn: 54, lengthIn: 75 },
  { name: "Queen", nameEs: "Queen", widthIn: 60, lengthIn: 80 },
  { name: "King", nameEs: "King", widthIn: 76, lengthIn: 80 },
  { name: "California King", nameEs: "California King", widthIn: 72, lengthIn: 84 },
];

interface BedroomCalculatorProps {
  locale?: "en" | "es";
}

export function BedroomCalculator({ locale = "en" }: BedroomCalculatorProps) {
  const isEs = locale === "es";
  const [lengthFt, setLengthFt] = useState("12");
  const [widthFt, setWidthFt] = useState("12");
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [copied, setCopied] = useState(false);

  const length = parseFloat(lengthFt) || 0;
  const width = parseFloat(widthFt) || 0;

  // Calculate in feet internally
  const lengthInFeet = unit === "m" ? length * 3.28084 : length;
  const widthInFeet = unit === "m" ? width * 3.28084 : width;

  const sqFt = lengthInFeet * widthInFeet;
  const sqM = sqFt * 0.092903;

  // Check which beds fit (need at least 2ft clearance on sides + 3ft at foot)
  const bedFitResults = BED_SIZES.map((bed) => {
    const bedWidthFt = bed.widthIn / 12;
    const bedLengthFt = bed.lengthIn / 12;
    const minWidth = bedWidthFt + 4;
    const minLength = bedLengthFt + 3;
    const fits = widthInFeet >= minWidth && lengthInFeet >= minLength;
    const tight =
      !fits &&
      widthInFeet >= bedWidthFt + 2 &&
      lengthInFeet >= bedLengthFt + 1.5;
    return { ...bed, fits, tight };
  });

  const resultText = `${length} × ${width} ${unit} = ${sqFt.toFixed(1)} sq ft (${sqM.toFixed(1)} m²)`;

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
            {isEs
              ? "Calculadora de Medidas de Dormitorio y Cama"
              : "Room Dimensions & Bed Fit Visualizer"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isEs
              ? "Calcula los metros cuadrados y la holgura del colchón en tiempo real"
              : "Check square footage and mattress clearance in real-time"}
          </p>
        </div>

        {/* Unit toggle */}
        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80">
          <button
            onClick={() => setUnit("ft")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              unit === "ft"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {isEs ? "Pies (ft)" : "Feet (ft)"}
          </button>
          <button
            onClick={() => setUnit("m")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              unit === "m"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {isEs ? "Metros (m)" : "Meters (m)"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <div>
          <label
            htmlFor="room-length"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            {isEs ? "Largo de la habitación" : "Room Length"} ({unit})
          </label>
          <input
            id="room-length"
            type="number"
            min="0"
            step="0.1"
            value={lengthFt}
            onChange={(e) => setLengthFt(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
        </div>
        <div>
          <label
            htmlFor="room-width"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            {isEs ? "Ancho de la habitación" : "Room Width"} ({unit})
          </label>
          <input
            id="room-width"
            type="number"
            min="0"
            step="0.1"
            value={widthFt}
            onChange={(e) => setWidthFt(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
        </div>
      </div>

      {/* Calculated Area Banner */}
      {length > 0 && width > 0 && (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-blue-50/90 border border-blue-200/80 px-4 py-3.5 mb-6 shadow-2xs">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-0.5">
                {isEs ? "Área Total de la Habitación" : "Total Room Area"}
              </span>
              <p className="text-slate-900 font-bold text-base sm:text-lg">
                {resultText}
              </p>
            </div>
            <button
              onClick={handleCopy}
              className="self-start sm:self-auto shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition-colors active:scale-95"
              aria-label={isEs ? "Copiar área" : "Copy result"}
            >
              {copied ? (isEs ? "✓ Copiado" : "✓ Copied") : (isEs ? "Copiar Área" : "Copy Area")}
            </button>
          </div>

          {/* Bed Fit Analysis */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {isEs
                  ? "Compatibilidad y Holgura de Cama"
                  : "Bed Size Clearance Compatibility"}
              </h4>
              <span className="text-2xs text-slate-500">
                {isEs
                  ? "Calculado con 60 cm de paso libre estándar"
                  : "Calculated with standard 2ft walk paths"}
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {bedFitResults.map((bed) => (
                <div
                  key={bed.name}
                  className={`flex items-center justify-between gap-3 rounded-xl p-3.5 border transition-all ${
                    bed.fits
                      ? "border-emerald-200 bg-emerald-50/60"
                      : bed.tight
                        ? "border-amber-200 bg-amber-50/60"
                        : "border-slate-200 bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">
                      {bed.fits ? "✅" : bed.tight ? "⚠️" : "❌"}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {isEs ? bed.nameEs : bed.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {bed.widthIn}″ × {bed.lengthIn}″ ({(bed.widthIn / 12).toFixed(1)}′ × {(bed.lengthIn / 12).toFixed(1)}′)
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-2xs font-bold ${
                      bed.fits
                        ? "bg-emerald-100 text-emerald-800"
                        : bed.tight
                          ? "bg-amber-100 text-amber-800"
                          : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {bed.fits
                      ? (isEs ? "Entra Cómodamente" : "Fits Comfortably")
                      : bed.tight
                        ? (isEs ? "Ajustado" : "Tight Fit")
                        : (isEs ? "Demasiado Grande" : "Too Tight")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

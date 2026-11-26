"use client";

import { useState, useCallback } from "react";

interface MmToInchesCalculatorProps {
  locale?: "en" | "es" | "pt" | "de";
}

function formatFraction(inches: number): string {
  if (isNaN(inches) || inches < 0) return "";
  const whole = Math.floor(inches);
  const remainder = inches - whole;
  
  // Calculate to nearest 1/64th
  const sixtyFourths = Math.round(remainder * 64);
  if (sixtyFourths === 0) return whole > 0 ? `${whole}″` : "0″";
  if (sixtyFourths === 64) return `${whole + 1}″`;

  let num = sixtyFourths;
  let den = 64;
  while (num % 2 === 0 && den % 2 === 0) {
    num /= 2;
    den /= 2;
  }
  return whole > 0 ? `${whole} ${num}/${den}″` : `${num}/${den}″`;
}

const PRESETS = [
  { val: "3", label: "3 mm (Gap / Veneer)" },
  { val: "5", label: "5 mm (Shelf Pin)" },
  { val: "12", label: "12 mm (~1/2″ Board)" },
  { val: "19", label: "19 mm (3/4″ Cabinet Ply)" },
  { val: "25.4", label: "25.4 mm (Exact 1″)" },
  { val: "35", label: "35 mm (Cabinet Hinge Cup)" },
  { val: "50", label: "50 mm (~2″)" },
  { val: "100", label: "100 mm (~4″ Tile)" },
];

export function MmToInchesCalculator({
  locale = "en",
}: MmToInchesCalculatorProps) {
  const [mm, setMm] = useState("25.4");
  const [copied, setCopied] = useState(false);

  const numMm = parseFloat(mm);
  const isValid = mm.trim() !== "" && !isNaN(numMm) && numMm >= 0;

  // 1 mm = 1 / 25.4 inches = 0.03937007874 inches
  const decimalInches = isValid ? numMm / 25.4 : 0;
  const fractionalInches = isValid ? formatFraction(decimalInches) : "";
  const decimalFeet = isValid ? decimalInches / 12 : 0;

  const resultText = isValid
    ? `${numMm} mm = ${decimalInches.toFixed(4)}″ (${fractionalInches})`
    : "";

  const handleCopy = useCallback(() => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [resultText]);

  const labels = {
    en: {
      inputLabel: "Millimeters (mm)",
      placeholder: "e.g. 25.4",
      resultHeading: "Inches Result (Fractional & Decimal)",
      fractional: "Fractional (to 1/64″)",
      decimal: "Decimal Inches",
      decimalFeet: "In Feet",
      presets: "Hardware & Cabinetry Benchmarks:",
      copy: "Copy Result",
      copied: "✓ Copied",
    },
    es: {
      inputLabel: "Milímetros (mm)",
      placeholder: "ej. 25.4",
      resultHeading: "Resultado en Pulgadas (Fracción y Decimal)",
      fractional: "Fraccionaria (hasta 1/64″)",
      decimal: "Pulgadas Decimales",
      decimalFeet: "En Pies",
      presets: "Medidas Comunes en Ebanistería:",
      copy: "Copiar Resultado",
      copied: "✓ Copiado",
    },
    pt: {
      inputLabel: "Milímetros (mm)",
      placeholder: "ex. 25.4",
      resultHeading: "Resultado em Polegadas (Fracionária e Decimal)",
      fractional: "Fracionária (até 1/64″)",
      decimal: "Polegadas Decimais",
      decimalFeet: "Em Pés",
      presets: "Medidas Comuns em Marcenaria:",
      copy: "Copiar Resultado",
      copied: "✓ Copiado",
    },
    de: {
      inputLabel: "Millimeter (mm)",
      placeholder: "z.B. 25.4",
      resultHeading: "Zoll-Ergebnis (Bruch- & Dezimalwert)",
      fractional: "Bruchzoll (bis 1/64″)",
      decimal: "Dezimalzoll",
      decimalFeet: "In Fuß",
      presets: "Standardmaße Möbelbau & Beschläge:",
      copy: "Ergebnis kopieren",
      copied: "✓ Kopiert",
    },
  }[locale] || {
    inputLabel: "Millimeters (mm)",
    placeholder: "e.g. 25.4",
    resultHeading: "Inches Result (Fractional & Decimal)",
    fractional: "Fractional (to 1/64″)",
    decimal: "Decimal Inches",
    decimalFeet: "In Feet",
    presets: "Hardware & Cabinetry Benchmarks:",
    copy: "Copy Result",
    copied: "✓ Copied",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <label
          htmlFor="mm-input"
          className="block text-sm font-semibold text-slate-800"
        >
          {labels.inputLabel}
        </label>
        <span className="text-xs text-slate-500 font-mono">1 in = 25.4 mm (exact)</span>
      </div>

      <div className="relative mb-4">
        <input
          id="mm-input"
          type="number"
          min="0"
          step="any"
          value={mm}
          onChange={(e) => setMm(e.target.value)}
          placeholder={labels.placeholder}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs font-mono"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase text-slate-400 pointer-events-none">
          Millimeters (mm)
        </span>
      </div>

      {/* Benchmarks */}
      <div className="mb-6">
        <span className="text-2xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
          {labels.presets}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.val}
              type="button"
              onClick={() => setMm(p.val)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                mm === p.val
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {isValid && (
        <div className="rounded-xl bg-gradient-to-br from-blue-50/90 to-slate-50 border border-blue-200/80 p-5 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-blue-100 mb-4">
            <div>
              <span className="text-2xs font-extrabold uppercase tracking-wider text-blue-600 block mb-0.5">
                {labels.resultHeading}
              </span>
              <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl font-mono">
                {fractionalInches}{" "}
                <span className="text-lg font-normal text-slate-500">
                  ({decimalInches.toFixed(4)}″)
                </span>
              </p>
            </div>
            <button
              onClick={handleCopy}
              className="self-start sm:self-auto shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-bold shadow-2xs transition-all active:scale-95"
            >
              {copied ? labels.copied : labels.copy}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-lg bg-white p-3 border border-slate-100">
              <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                {labels.fractional}
              </span>
              <span className="text-sm sm:text-base font-bold text-slate-800 font-mono">
                {fractionalInches}
              </span>
            </div>
            <div className="rounded-lg bg-white p-3 border border-slate-100">
              <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                {labels.decimal}
              </span>
              <span className="text-sm sm:text-base font-bold text-slate-800 font-mono">
                {decimalInches.toFixed(4)}″
              </span>
            </div>
            <div className="rounded-lg bg-white p-3 border border-slate-100 col-span-2 sm:col-span-1">
              <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                {labels.decimalFeet}
              </span>
              <span className="text-sm sm:text-base font-bold text-slate-800 font-mono">
                {decimalFeet.toFixed(4)} ft
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


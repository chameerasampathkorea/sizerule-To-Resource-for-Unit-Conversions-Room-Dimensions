"use client";

import { useState, useCallback } from "react";

interface MetersToFeetCalculatorProps {
  locale?: "en" | "es" | "pt" | "de";
}

const PRESETS = [
  { val: "2.4", label: "2.4 m (Standard Ceiling)" },
  { val: "2.7", label: "2.7 m (9ft Ceiling)" },
  { val: "3.0", label: "3.0 m (10ft Room)" },
  { val: "4.0", label: "4.0 m (Spacious Room)" },
  { val: "5.0", label: "5.0 m (Living Room)" },
];

export function MetersToFeetCalculator({
  locale = "en",
}: MetersToFeetCalculatorProps) {
  const [meters, setMeters] = useState("2.4");
  const [copied, setCopied] = useState(false);

  const numMeters = parseFloat(meters);
  const isValid = meters.trim() !== "" && !isNaN(numMeters) && numMeters >= 0;

  // 1 meter = 3.280839895013123 feet = 39.3700787 inches
  const totalInches = isValid ? numMeters * 39.3700787 : 0;
  const totalFeet = isValid ? numMeters * 3.2808399 : 0;
  const wholeFeet = isValid ? Math.floor(totalInches / 12) : 0;
  const remainingInches = isValid ? totalInches % 12 : 0;

  const resultText = isValid
    ? `${numMeters} m = ${totalFeet.toFixed(4)} ft (${wholeFeet}′ ${remainingInches.toFixed(2)}″)`
    : "";

  const handleCopy = useCallback(() => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [resultText]);

  // Locale strings
  const labels = {
    en: {
      inputLabel: "Meters (m)",
      placeholder: "e.g. 2.4",
      resultHeading: "Converted Length",
      decimalFeet: "Decimal Feet",
      feetInches: "Feet & Inches",
      totalInches: "Total Inches",
      quickPresets: "Common Heights & Distances:",
      copy: "Copy Result",
      copied: "✓ Copied",
    },
    es: {
      inputLabel: "Metros (m)",
      placeholder: "ej. 2.4",
      resultHeading: "Longitud Convertida",
      decimalFeet: "Pies Decimales",
      feetInches: "Pies y Pulgadas",
      totalInches: "Pulgadas Totales",
      quickPresets: "Alturas y Distancias Comunes:",
      copy: "Copiar Resultado",
      copied: "✓ Copiado",
    },
    pt: {
      inputLabel: "Metros (m)",
      placeholder: "ex. 2.4",
      resultHeading: "Comprimento Convertido",
      decimalFeet: "Pés Decimais",
      feetInches: "Pés e Polegadas",
      totalInches: "Polegadas Totais",
      quickPresets: "Alturas e Distâncias Comuns:",
      copy: "Copiar Resultado",
      copied: "✓ Copiado",
    },
    de: {
      inputLabel: "Meter (m)",
      placeholder: "z.B. 2.4",
      resultHeading: "Umgerechnete Länge",
      decimalFeet: "Dezimalfuß",
      feetInches: "Fuß & Zoll",
      totalInches: "Gesamtzoll",
      quickPresets: "Gängige Decken- & Raumhöhen:",
      copy: "Ergebnis kopieren",
      copied: "✓ Kopiert",
    },
  }[locale] || {
    inputLabel: "Meters (m)",
    placeholder: "e.g. 2.4",
    resultHeading: "Converted Length",
    decimalFeet: "Decimal Feet",
    feetInches: "Feet & Inches",
    totalInches: "Total Inches",
    quickPresets: "Common Heights & Distances:",
    copy: "Copy Result",
    copied: "✓ Copied",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <label
          htmlFor="meters-input"
          className="block text-sm font-semibold text-slate-800"
        >
          {labels.inputLabel}
        </label>
        <span className="text-xs text-slate-500 font-mono">1 m = 3.28084 ft</span>
      </div>

      <div className="relative mb-4">
        <input
          id="meters-input"
          type="number"
          min="0"
          step="any"
          value={meters}
          onChange={(e) => setMeters(e.target.value)}
          placeholder={labels.placeholder}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs font-mono"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase text-slate-400 pointer-events-none">
          Meters (m)
        </span>
      </div>

      {/* Quick Presets */}
      <div className="mb-6">
        <span className="text-2xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
          {labels.quickPresets}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.val}
              type="button"
              onClick={() => setMeters(p.val)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                meters === p.val
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Display */}
      {isValid && (
        <div className="rounded-xl bg-gradient-to-br from-blue-50/90 to-slate-50 border border-blue-200/80 p-5 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-blue-100 mb-4">
            <div>
              <span className="text-2xs font-extrabold uppercase tracking-wider text-blue-600 block mb-0.5">
                {labels.resultHeading}
              </span>
              <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl font-mono">
                {wholeFeet}′ {remainingInches.toFixed(2)}″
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
                {labels.decimalFeet}
              </span>
              <span className="text-sm sm:text-base font-bold text-slate-800 font-mono">
                {totalFeet.toFixed(4)} ft
              </span>
            </div>
            <div className="rounded-lg bg-white p-3 border border-slate-100">
              <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                {labels.feetInches}
              </span>
              <span className="text-sm sm:text-base font-bold text-slate-800 font-mono">
                {wholeFeet} ft {remainingInches.toFixed(1)} in
              </span>
            </div>
            <div className="rounded-lg bg-white p-3 border border-slate-100 col-span-2 sm:col-span-1">
              <span className="text-2xs font-bold uppercase text-slate-400 block mb-1">
                {labels.totalInches}
              </span>
              <span className="text-sm sm:text-base font-bold text-slate-800 font-mono">
                {totalInches.toFixed(2)}″
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


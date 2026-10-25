"use client";

import { useState, useCallback } from "react";

interface CmToFeetCalculatorProps {
  locale?: "en" | "es";
}

export function CmToFeetCalculator({ locale = "en" }: CmToFeetCalculatorProps) {
  const [cm, setCm] = useState("");
  const [copied, setCopied] = useState(false);

  const numCm = parseFloat(cm);
  const isValid = cm !== "" && !isNaN(numCm) && numCm >= 0;

  const totalInches = isValid ? numCm / 2.54 : 0;
  const totalFeet = isValid ? numCm / 30.48 : 0;
  const wholeFeet = isValid ? Math.floor(totalInches / 12) : 0;
  const remainingInches = isValid ? totalInches % 12 : 0;

  const resultText = isValid
    ? `${numCm} cm = ${totalFeet.toFixed(4)} ft (${wholeFeet}′ ${remainingInches.toFixed(2)}″)`
    : "";

  const handleCopy = useCallback(() => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [resultText]);

  const isEs = locale === "es";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
      <label
        htmlFor="cm-feet-input"
        className="block text-sm font-semibold text-slate-800 mb-2"
      >
        {isEs ? "Valor en centímetros" : "Centimeters value"}
      </label>
      <div className="relative">
        <input
          id="cm-feet-input"
          type="number"
          min="0"
          step="any"
          value={cm}
          onChange={(e) => setCm(e.target.value)}
          placeholder={isEs ? "ej. 180" : "e.g. 180"}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase text-slate-400 pointer-events-none">
          CM
        </span>
      </div>

      {isValid && (
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-blue-50/90 border border-blue-200/80 px-4 py-3.5 shadow-2xs">
          <div className="flex-1">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-0.5">
              {isEs ? "Resultado Convertido" : "Converted Result"}
            </span>
            <p className="text-slate-900 font-semibold text-base sm:text-lg">
              {resultText}
            </p>
          </div>
          <button
            onClick={handleCopy}
            className="self-start sm:self-auto shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-semibold shadow-2xs transition-colors active:scale-95"
            aria-label={isEs ? "Copiar resultado" : "Copy result"}
          >
            {copied ? (isEs ? "✓ Copiado" : "✓ Copied") : (isEs ? "Copiar Resultado" : "Copy Result")}
          </button>
        </div>
      )}
    </div>
  );
}

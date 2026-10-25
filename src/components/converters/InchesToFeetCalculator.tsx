"use client";

import { useState, useCallback } from "react";

interface ConverterProps {
  locale?: "en" | "es";
}

export function InchesToFeetCalculator({ locale = "en" }: ConverterProps) {
  const [inches, setInches] = useState("");
  const [copied, setCopied] = useState(false);

  const numInches = parseFloat(inches);
  const isValid = inches !== "" && !isNaN(numInches) && numInches >= 0;

  const totalFeet = isValid ? numInches / 12 : 0;
  const wholeFeet = isValid ? Math.floor(numInches / 12) : 0;
  const remainingInches = isValid ? numInches % 12 : 0;

  const isEs = locale === "es";

  const resultText = isValid
    ? `${numInches} in = ${totalFeet.toFixed(4)} ft (${wholeFeet}′ ${remainingInches.toFixed(2)}″)`
    : "";

  const handleCopy = useCallback(() => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [resultText]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
      <label
        htmlFor="inches-input"
        className="block text-sm font-semibold text-slate-800 mb-2"
      >
        {isEs ? "Valor en pulgadas" : "Inches value"}
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <input
            id="inches-input"
            type="number"
            min="0"
            step="any"
            value={inches}
            onChange={(e) => setInches(e.target.value)}
            placeholder={isEs ? "ej. 72" : "e.g. 72"}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase text-slate-400 pointer-events-none">
            IN
          </span>
        </div>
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

export function FeetToInchesCalculator({ locale = "en" }: ConverterProps) {
  const [feet, setFeet] = useState("");
  const [extraInches, setExtraInches] = useState("");
  const [copied, setCopied] = useState(false);

  const numFeet = parseFloat(feet) || 0;
  const numExtraInches = parseFloat(extraInches) || 0;
  const totalInches = numFeet * 12 + numExtraInches;
  const isValid = feet !== "" && !isNaN(numFeet) && numFeet >= 0;

  const isEs = locale === "es";

  const resultText = isValid
    ? `${numFeet}′ ${numExtraInches}″ = ${totalInches.toFixed(2)} ${isEs ? "pulgadas" : "inches"}`
    : "";

  const handleCopy = useCallback(() => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [resultText]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
      <label className="block text-sm font-semibold text-slate-800 mb-2">
        {isEs ? "Valores en pies y pulgadas" : "Feet and Inches values"}
      </label>
      <div className="flex gap-3">
        <div className="relative flex-1">
          <input
            id="feet-input"
            type="number"
            min="0"
            step="any"
            value={feet}
            onChange={(e) => setFeet(e.target.value)}
            placeholder={isEs ? "Pies (ej. 6)" : "Feet (e.g. 6)"}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase text-slate-400 pointer-events-none">
            FT
          </span>
        </div>
        <div className="relative flex-1">
          <input
            id="extra-inches-input"
            type="number"
            min="0"
            max="11.99"
            step="any"
            value={extraInches}
            onChange={(e) => setExtraInches(e.target.value)}
            placeholder={isEs ? "Pulgadas (ej. 2)" : "Inches (e.g. 2)"}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase text-slate-400 pointer-events-none">
            IN
          </span>
        </div>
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

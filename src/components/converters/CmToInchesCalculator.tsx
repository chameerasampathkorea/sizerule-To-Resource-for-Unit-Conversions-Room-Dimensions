"use client";

import { useState, useCallback, useEffect } from "react";

interface CmToInchesCalculatorProps {
  locale?: "en" | "es" | "pt" | "de";
}

function formatFractionalInches(inches: number): string {
  if (isNaN(inches) || inches < 0) return "";
  const whole = Math.floor(inches);
  const remainder = inches - whole;
  const sixteenths = Math.round(remainder * 16);
  if (sixteenths === 0) return `${whole}″`;
  if (sixteenths === 16) return `${whole + 1}″`;

  let num = sixteenths;
  let den = 16;
  while (num % 2 === 0 && den % 2 === 0) {
    num /= 2;
    den /= 2;
  }
  return whole > 0 ? `${whole} ${num}/${den}″` : `${num}/${den}″`;
}

export function CmToInchesCalculator({ locale = "en" }: CmToInchesCalculatorProps) {
  const [cm, setCm] = useState("");
  const [copied, setCopied] = useState(false);

  // Listen for benchmark card click events to populate input
  useEffect(() => {
    const handleSetCm = (e: Event) => {
      const customEvent = e as CustomEvent<number | string>;
      if (customEvent.detail !== undefined) {
        setCm(String(customEvent.detail));
      }
    };
    window.addEventListener("sizerule:set-cm", handleSetCm);
    return () => window.removeEventListener("sizerule:set-cm", handleSetCm);
  }, []);

  const numCm = parseFloat(cm);
  const isValid = cm.trim() !== "" && !isNaN(numCm) && numCm >= 0;
  const isEs = locale === "es";
  const isPt = locale === "pt";
  const isDe = locale === "de";

  const t = {
    label: isEs
      ? "Valor en centímetros (cm)"
      : isPt
      ? "Valor em centímetros (cm)"
      : isDe
      ? "Wert in Zentimetern (cm)"
      : "Centimeters value (cm)",
    placeholder: "e.g. 25.4",
    resultHeading: isEs
      ? "Resultado Convertido"
      : isPt
      ? "Resultado Convertido"
      : isDe
      ? "Umgerechnetes Ergebnis"
      : "Converted Result",
    previewHeading: isEs
      ? "Vista Previa (ej. 25.4 cm)"
      : isPt
      ? "Prévia (ex. 25.4 cm)"
      : isDe
      ? "Vorschau (z.B. 25,4 cm)"
      : "Preview (e.g. 25.4 cm)",
    unitInches: isEs
      ? "pulgadas (in)"
      : isPt
      ? "polegadas (in)"
      : isDe
      ? "Zoll (in)"
      : "inches (in)",
    fractionLabel: isEs
      ? "Fracción Aprox."
      : isPt
      ? "Fração Aprox."
      : isDe
      ? "Bruch approx."
      : "Fractional Approx.",
    copied: isEs ? "Copiado" : isPt ? "Copiado" : isDe ? "Kopiert" : "Copied",
    copy: isEs ? "Copiar" : isPt ? "Copiar" : isDe ? "Kopieren" : "Copy",
  };

  // Calculation values
  const activeInches = isValid ? numCm / 2.54 : 10.0; // 25.4 cm default preview
  const displayCm = isValid ? numCm : 25.4;
  const displayDecimal = isValid ? activeInches.toFixed(2) : "10.00";
  const displayFraction = formatFractionalInches(activeInches);

  const copyText = `${displayCm} cm = ${activeInches.toFixed(4)} in (${displayFraction})`;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(copyText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }, [copyText]);

  return (
    <div
      id="cm-inches-calculator"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs scroll-mt-24"
    >
      <label
        htmlFor="cm-inches-input"
        className="block text-sm font-semibold text-slate-800 mb-2"
      >
        {t.label}
      </label>
      <div className="relative mb-3">
        <input
          id="cm-inches-input"
          type="number"
          min="0"
          step="any"
          value={cm}
          onChange={(e) => setCm(e.target.value)}
          placeholder={t.placeholder}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all shadow-2xs font-mono"
        />
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase text-slate-400 pointer-events-none">
          CM
        </span>
      </div>

      {/* Visible result preview box - renders even before typing */}
      <div
        className={`rounded-xl border p-4 transition-all shadow-2xs ${
          isValid
            ? "bg-blue-50/90 border-blue-200/90 text-slate-900"
            : "bg-slate-50/90 border-slate-200 text-slate-600"
        }`}
      >
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-block h-2 w-2 rounded-full ${
                isValid ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
              }`}
            />
            <span
              className={`text-xs font-bold uppercase tracking-wider ${
                isValid ? "text-blue-700" : "text-slate-500"
              }`}
            >
              {isValid ? t.resultHeading : t.previewHeading}
            </span>
          </div>

          {/* Compact Copy Button */}
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all active:scale-95 ${
              copied
                ? "bg-emerald-600 text-white shadow-2xs"
                : isValid
                ? "bg-blue-600 hover:bg-blue-700 text-white shadow-2xs"
                : "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs"
            }`}
            aria-label={t.copy}
          >
            {copied ? (
              <>
                <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>{t.copied}</span>
              </>
            ) : (
              <>
                <svg className="h-3.5 w-3.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>{t.copy}</span>
              </>
            )}
          </button>
        </div>

        {/* Primary & Fractional Output Display */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 pt-1">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold mb-0.5">
              Decimal
            </span>
            <p className={`font-mono font-bold text-lg sm:text-xl ${isValid ? "text-slate-900" : "text-slate-600"}`}>
              {displayDecimal} <span className="text-sm font-sans font-normal text-slate-500">{t.unitInches}</span>
            </p>
          </div>

          <div className="sm:text-right">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold mb-0.5">
              {t.fractionLabel}
            </span>
            <p className={`font-mono font-bold text-lg sm:text-xl ${isValid ? "text-blue-600" : "text-slate-500"}`}>
              {displayFraction}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

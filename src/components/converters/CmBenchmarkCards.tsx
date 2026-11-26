"use client";

interface CmBenchmarkCardsProps {
  benchmarks?: number[];
  locale?: "en" | "es";
}

export function CmBenchmarkCards({
  benchmarks = [1, 2, 5, 10, 15, 20, 25, 30, 50, 100, 150, 200],
  locale = "en",
}: CmBenchmarkCardsProps) {
  const isEs = locale === "es";

  const handleSelect = (cm: number) => {
    window.dispatchEvent(new CustomEvent("sizerule:set-cm", { detail: cm }));
    const calcEl = document.getElementById("cm-inches-calculator");
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: "smooth", block: "center" });
      const inputEl = document.getElementById("cm-inches-input") as HTMLInputElement | null;
      if (inputEl) {
        inputEl.focus();
      }
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {benchmarks.map((cm) => (
        <button
          key={cm}
          type="button"
          onClick={() => handleSelect(cm)}
          className="text-left rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-blue-400 hover:shadow-xs hover:bg-blue-50/20 active:scale-95 transition-all flex flex-col justify-between cursor-pointer group focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          aria-label={isEs ? `Convertir ${cm} cm a pulgadas` : `Convert ${cm} cm to inches`}
        >
          <div className="flex items-center justify-between w-full">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider group-hover:text-blue-600 transition-colors">
              {isEs ? "Métrico" : "Metric"}
            </span>
            <span className="text-[10px] font-semibold text-blue-600 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
              {isEs ? "Calcular ↗" : "Tap ↗"}
            </span>
          </div>
          <p className="text-base font-bold text-slate-900 mt-0.5 mb-1.5 group-hover:text-blue-600 transition-colors">
            {cm} cm
          </p>
          <div className="border-t border-slate-100 pt-1.5 flex items-baseline justify-between w-full">
            <span className="text-2xs text-slate-400">{isEs ? "Pulgadas:" : "Inches:"}</span>
            <span className="text-sm font-bold text-blue-600 font-mono">
              {(cm / 2.54).toFixed(2)}″
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

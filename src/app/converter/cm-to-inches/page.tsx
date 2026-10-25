import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { CmToInchesCalculator } from "@/components/converters/CmToInchesCalculator";

const page = getPageData("cm-to-inches");

export const metadata: Metadata = buildPageMetadata("cm-to-inches");

function generateTable() {
  const rows = [];
  for (let i = 1; i <= 300; i++) {
    rows.push({
      cm: i,
      inches: (i / 2.54).toFixed(4),
    });
  }
  return rows;
}

const tableRows = generateTable();

export default function CmToInchesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Page Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Centimeters to Inches</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Quickly convert centimeters into fractional or decimal inches. 
          Use the real-time converter below or reference the pre-rendered conversion table.
        </p>
      </header>

      {/* Calculator */}
      <div className="mb-12">
        <h2 className="text-lg font-bold text-slate-900 mb-3">
          Centimeter to Inches Calculator
        </h2>
        <CmToInchesCalculator />
      </div>

      {/* Quick Lookup Cards */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Common Centimeter to Inch Benchmarks
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {[1, 2, 5, 10, 15, 20, 25, 30, 50, 100, 150, 200].map((cm) => (
            <div
              key={cm}
              className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-blue-300 hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Metric
              </span>
              <p className="text-base font-bold text-slate-900 mt-0.5 mb-1.5">
                {cm} cm
              </p>
              <div className="border-t border-slate-100 pt-1.5 flex items-baseline justify-between">
                <span className="text-2xs text-slate-400">Inches:</span>
                <span className="text-sm font-bold text-blue-600 font-mono">
                  {(cm / 2.54).toFixed(2)}″
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Formula Explanation */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Centimeters to Inches Conversion Formula
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
              <span className="font-bold text-blue-600">Formula:</span> Inches = Centimeters ÷ 2.54
            </div>
            <p>
              By international agreement, <strong>1 inch is defined as exactly 2.54 centimeters</strong>. 
              Therefore, you can convert any length in cm to inches by dividing by 2.54 (or multiplying by 0.393701).
            </p>
            <p>
              <strong>Example calculation:</strong> Convert 50 cm to inches:
            </p>
            <div className="rounded-lg bg-slate-50 px-4 py-2 font-mono text-slate-800 text-sm">
              50 ÷ 2.54 = 19.685 inches
            </div>
            <p className="pt-2 border-t border-slate-100 text-slate-500 text-xs sm:text-sm">
              <strong>Reverse:</strong> Multiply inches by 2.54 to get centimeters (e.g., 10 inches × 2.54 = 25.4 cm).
            </p>
          </div>
        </div>
      </section>

      {/* Full Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            CM to Inches Conversion Table (1 to 300 cm)
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Pre-rendered static lookup</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs max-h-[500px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Centimeters (cm)</th>
                <th className="px-5 py-3.5">Inches (in)</th>
                <th className="px-5 py-3.5">Approx. Fractional</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableRows.map((row) => {
                const totalInches = parseFloat(row.inches);
                const whole = Math.floor(totalInches);
                const frac = totalInches - whole;
                let fractionStr = "";
                if (frac >= 0.875) fractionStr = "7/8";
                else if (frac >= 0.75) fractionStr = "3/4";
                else if (frac >= 0.625) fractionStr = "5/8";
                else if (frac >= 0.5) fractionStr = "1/2";
                else if (frac >= 0.375) fractionStr = "3/8";
                else if (frac >= 0.25) fractionStr = "1/4";
                else if (frac >= 0.125) fractionStr = "1/8";

                return (
                  <tr
                    key={row.cm}
                    className="hover:bg-blue-50/40 transition-colors"
                  >
                    <td className="px-5 py-2 font-bold text-slate-900">
                      {row.cm} cm
                    </td>
                    <td className="px-5 py-2 text-slate-600 font-mono text-xs sm:text-sm">
                      {row.inches}″
                    </td>
                    <td className="px-5 py-2 text-slate-500 text-xs">
                      {whole > 0 ? `${whole} ` : ""}{fractionStr ? `${fractionStr}″` : "exact"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <FAQSection faqs={page.faqs} />
      <RelatedTools currentPath="/converter/cm-to-inches/" />
    </div>
  );
}

import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { CmToFeetCalculator } from "@/components/converters/CmToFeetCalculator";

const page = getPageData("cm-to-feet");

export const metadata: Metadata = buildPageMetadata("cm-to-feet");

const POPULAR_HEIGHTS = [
  90, 100, 120, 150, 152, 155, 160, 165, 168, 170, 172, 175, 178, 180, 183, 185, 188, 190, 193, 195, 198, 200, 210, 213, 220, 240, 250, 260, 280, 300,
];

function cmToFeetData(cm: number) {
  const totalInches = cm / 2.54;
  const totalFeet = cm / 30.48;
  const wholeFeet = Math.floor(totalInches / 12);
  const remInches = totalInches % 12;
  return {
    cm,
    decimalFeet: totalFeet.toFixed(4),
    feetInches: `${wholeFeet}′ ${remInches.toFixed(2)}″`,
  };
}

const tableRows = POPULAR_HEIGHTS.map(cmToFeetData);

function generateFullTable() {
  const rows = [];
  for (let i = 1; i <= 300; i++) {
    rows.push(cmToFeetData(i));
  }
  return rows;
}

const fullTableRows = generateFullTable();

export default function CmToFeetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Page Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Metric to Imperial Converter</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Instantly convert centimeters to decimal feet and feet &amp; inches. 
          Ideal for human heights, interior architectural plans, and international fabric or lumber specifications.
        </p>
      </header>

      {/* Calculator */}
      <div className="mb-12">
        <h2 className="text-lg font-bold text-slate-900 mb-3">
          CM to Feet &amp; Inches Calculator
        </h2>
        <CmToFeetCalculator />
      </div>

      {/* Formula */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          How to Convert Centimeters to Feet
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
              <span className="font-bold text-blue-600">Formula:</span> Feet = Centimeters ÷ 30.48
            </div>
            <p>
              One international foot is officially defined as exactly <strong>30.48 centimeters</strong> (or 0.3048 meters). 
              To convert cm to decimal feet, divide the centimeter value by 30.48.
            </p>
            <p>
              <strong>Calculating feet and inches:</strong>
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-slate-700">
              <li>Convert cm to total inches: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">180 ÷ 2.54 = 70.866 inches</code></li>
              <li>Determine whole feet: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">70.866 ÷ 12 = 5 whole feet</code></li>
              <li>Calculate remaining inches: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">70.866 - (5 × 12) = 10.87 inches</code></li>
              <li>Final result: <strong>180 cm = 5′ 10.87″</strong></li>
            </ol>
          </div>
        </div>
      </section>

      {/* Popular Height References */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Common Human Height &amp; Standard Dimension Benchmarks
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Quick reference</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Centimeters (cm)</th>
                <th className="px-5 py-3.5">Decimal Feet (ft)</th>
                <th className="px-5 py-3.5">Feet &amp; Inches</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableRows.map((row) => {
                const isHighlight = [90, 150, 180, 213, 240, 280].includes(row.cm);
                return (
                  <tr
                    key={row.cm}
                    className={`transition-colors ${
                      isHighlight
                        ? "bg-blue-50/60 hover:bg-blue-50 font-medium"
                        : "hover:bg-slate-50/80"
                    }`}
                  >
                    <td className="px-5 py-2.5 font-bold text-slate-900">
                      {row.cm} cm
                    </td>
                    <td className="px-5 py-2.5 text-slate-600 font-mono text-xs sm:text-sm">
                      {row.decimalFeet} ft
                    </td>
                    <td className="px-5 py-2.5 text-slate-900">
                      {row.feetInches}
                    </td>
                    <td className="px-5 py-2.5">
                      {isHighlight ? (
                        <span className="inline-flex items-center rounded-md bg-blue-100 px-2 py-0.5 text-2xs font-semibold text-blue-800">
                          ★ Popular Benchmark
                        </span>
                      ) : (
                        <span className="text-2xs text-slate-400">Standard</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Full 1-300 Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Complete CM to Feet Conversion Table (1 to 300 cm)
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Full index</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs max-h-[500px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">CM</th>
                <th className="px-5 py-3.5">Decimal Feet</th>
                <th className="px-5 py-3.5">Feet &amp; Inches</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fullTableRows.map((row) => (
                <tr
                  key={row.cm}
                  className="hover:bg-blue-50/40 transition-colors"
                >
                  <td className="px-5 py-2 font-bold text-slate-900">
                    {row.cm} cm
                  </td>
                  <td className="px-5 py-2 text-slate-600 font-mono text-xs sm:text-sm">
                    {row.decimalFeet} ft
                  </td>
                  <td className="px-5 py-2 text-slate-800 font-medium">
                    {row.feetInches}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FAQSection faqs={page.faqs} />
      <RelatedTools currentPath="/converter/cm-to-feet/" />
    </div>
  );
}

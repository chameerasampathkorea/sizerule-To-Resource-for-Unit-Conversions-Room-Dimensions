import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { CmToInchesCalculator } from "@/components/converters/CmToInchesCalculator";
import { CmBenchmarkCards } from "@/components/converters/CmBenchmarkCards";

const page = getPageData("cm-to-inches");

export const metadata: Metadata = buildPageMetadata("cm-to-inches");

function generateTable() {
  const rows = [];
  for (let i = 1; i <= 200; i++) {
    rows.push({
      cm: i,
      inches: (i / 2.54).toFixed(4),
    });
  }
  return rows;
}

const tableRows = generateTable();

const MINI_RANGE_10_20 = [
  { cm: 10, inDec: "3.9370″", inFrac: "3 15/16″" },
  { cm: 11, inDec: "4.3307″", inFrac: "4 5/16″" },
  { cm: 12, inDec: "4.7244″", inFrac: "4 3/4″" },
  { cm: 13, inDec: "5.1181″", inFrac: "5 1/8″" },
  { cm: 14, inDec: "5.5118″", inFrac: "5 1/2″" },
  { cm: 15, inDec: "5.9055″", inFrac: "5 7/8″" },
  { cm: 16, inDec: "6.2992″", inFrac: "6 5/16″" },
  { cm: 17, inDec: "6.6929″", inFrac: "6 11/16″" },
  { cm: 18, inDec: "7.0866″", inFrac: "7 1/16″" },
  { cm: 19, inDec: "7.4803″", inFrac: "7 1/2″" },
  { cm: 20, inDec: "7.8740″", inFrac: "7 7/8″" },
];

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
        <CmBenchmarkCards />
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

      {/* Popular CM to Inches Conversions (Exact & Fractional) Section */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 mb-1 border border-emerald-200/60">
              <span>★ Frequent Conversions</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Popular CM to Inches Conversions (Exact &amp; Fractional)
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">High-volume benchmark lookup</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* Card 1: 7.8 cm & 7-8 cm */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                7.8 cm in inches
              </span>
              <span className="text-xs text-slate-500 font-mono">7 - 8 cm Range</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              7.8 cm in Inches &amp; 7 - 8 cm Bracket
            </h3>
            <p className="text-sm text-slate-600 mb-3 leading-relaxed">
              Searching for <strong>7.8 cm in inches</strong> or <strong>7 - 8 cm in inches</strong>? 
              Here is the exact decimal and fraction breakdown:
            </p>
            <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 rounded-xl p-3 border border-slate-200 font-mono text-xs sm:text-sm">
              <div className="border-r border-slate-200 pr-1">
                <span className="block text-2xs text-slate-500 font-sans">7 cm</span>
                <span className="font-bold text-slate-800">2.76″</span>
                <span className="block text-2xs text-slate-400 font-sans">2 3/4″</span>
              </div>
              <div className="border-r border-slate-200 px-1 bg-blue-50/80 rounded-md py-0.5">
                <span className="block text-2xs text-blue-700 font-sans font-bold">7.8 cm</span>
                <span className="font-bold text-blue-600">3.07″</span>
                <span className="block text-2xs text-blue-700 font-sans font-semibold">3 1/16″</span>
              </div>
              <div className="pl-1">
                <span className="block text-2xs text-slate-500 font-sans">8 cm</span>
                <span className="font-bold text-slate-800">3.15″</span>
                <span className="block text-2xs text-slate-400 font-sans">3 1/8″</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              7.8 centimeters is exactly <strong>3.0709 inches</strong>, which rounds to approximately <strong>3 1/16 inches</strong> in carpentry tape measure notation.
            </p>
          </div>

          {/* Card 2: 82 cm */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                  82 cm in inches
                </span>
                <span className="text-xs text-slate-500 font-mono">32.28″</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                82 cm in Inches (~2 ft 8.3 in)
              </h3>
              <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                <strong>82 cm in inches</strong> converts to exactly <strong>32.2835 inches</strong> (approx. <strong>32 1/4 inches</strong> or <strong>2 feet 8.3 inches</strong>).
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200 text-xs text-slate-600 space-y-1">
              <div className="flex justify-between font-mono">
                <span>Decimal inches:</span>
                <strong className="text-slate-900">32.28″</strong>
              </div>
              <div className="flex justify-between font-mono">
                <span>Feet &amp; Inches:</span>
                <strong className="text-blue-600">2 ft 8.28 in (2′ 8 1/4″)</strong>
              </div>
              <p className="text-2xs text-slate-500 pt-1 border-t border-slate-200">
                Standard dimension for European kitchen base cabinets, desk heights, and bathroom vanity tops.
              </p>
            </div>
          </div>

          {/* Card 3: 120 cm */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 transition-all">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-purple-700 uppercase tracking-wider bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                120 cm in inches
              </span>
              <span className="text-xs text-slate-500 font-mono">47.24″</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              What&apos;s 120 Centimeters in Inches?
            </h3>
            <p className="text-sm text-slate-600 mb-3 leading-relaxed">
              Wondering <strong>what&apos;s 120 centimeters in inches</strong>? 120 cm equals <strong>47.24 inches</strong> (47.2441″, approx. <strong>47 1/4 inches</strong> or <strong>3 feet 11.24 inches</strong> — almost 4 full feet).
            </p>
            <div className="rounded-xl bg-purple-50/60 p-3 border border-purple-200/80 text-xs text-slate-700 space-y-1">
              <div className="flex justify-between font-mono">
                <span>120 cm ÷ 2.54 =</span>
                <strong className="text-purple-900">47.2441 inches</strong>
              </div>
              <div className="flex justify-between font-mono">
                <span>Imperial height / width:</span>
                <strong className="text-purple-700">3 ft 11.24 in (~4 ft)</strong>
              </div>
              <p className="text-2xs text-purple-800 pt-1 border-t border-purple-200/80">
                Universal benchmark width for home office study desks, small dining tables, and double vanity mirrors.
              </p>
            </div>
          </div>

          {/* Card 4: 150 cm */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wider bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                  150 cm in inches
                </span>
                <span className="text-xs text-slate-500 font-mono">59.06″</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                150 cm in Inches (~4 ft 11 in)
              </h3>
              <p className="text-sm text-slate-600 mb-3 leading-relaxed">
                <strong>150 cm in inches</strong> converts to exactly <strong>59.06 inches</strong> (59.0551″, approx. <strong>59 1/16 inches</strong>).
              </p>
            </div>
            <div className="rounded-xl bg-amber-50/60 p-3 border border-amber-200/80 text-xs text-slate-700 space-y-1">
              <div className="flex justify-between font-mono">
                <span>150 cm ÷ 2.54 =</span>
                <strong className="text-amber-900">59.0551 inches</strong>
              </div>
              <div className="flex justify-between font-mono">
                <span>Feet &amp; Inches:</span>
                <strong className="text-amber-800">4 ft 11.06 in (~5 feet)</strong>
              </div>
              <p className="text-2xs text-amber-800 pt-1 border-t border-amber-200/80">
                Just 1 inch shy of 5 feet; the global standard length for bathtubs, dining credenzas, and bedroom dressers.
              </p>
            </div>
          </div>
        </div>

        {/* 10 - 20 cm in inches Mini-Range Table */}
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-3">
            <h3 className="text-base font-bold text-slate-900">
              10 - 20 cm in Inches (Quick Mini-Range Breakdown)
            </h3>
            <span className="text-xs text-slate-500">From ~4 inches to ~8 inches</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed">
            Need a rapid lookup for the <strong>10 - 20 cm in inches</strong> range? Reference every centimeter from 10 to 20 cm with fractional carpentry equivalents below:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-2xs">
                <tr>
                  <th className="px-3 py-2">Centimeters</th>
                  {MINI_RANGE_10_20.map((item) => (
                    <th key={item.cm} className="px-2.5 py-2 text-center text-slate-800 font-bold">
                      {item.cm} cm
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-3 py-2 font-semibold text-slate-600 text-2xs uppercase">Decimal Inches</td>
                  {MINI_RANGE_10_20.map((item) => (
                    <td key={item.cm} className="px-2.5 py-2 text-center font-mono font-medium text-blue-600 text-xs">
                      {item.inDec}
                    </td>
                  ))}
                </tr>
                <tr className="bg-slate-50/50">
                  <td className="px-3 py-2 font-semibold text-slate-600 text-2xs uppercase">Fractional (Approx)</td>
                  {MINI_RANGE_10_20.map((item) => (
                    <td key={item.cm} className="px-2.5 py-2 text-center font-medium text-slate-700 text-xs">
                      {item.inFrac}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Full Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            CM Conversion to Inches Table (1 to 200 cm)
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

import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { MetersToFeetCalculator } from "@/components/converters/MetersToFeetCalculator";

const page = getPageData("meters-to-feet");

export const metadata: Metadata = buildPageMetadata("meters-to-feet");

const CEILING_AND_ROOM_BENCHMARKS = [
  { m: 2.1, desc: "2.1 m (6′ 10.7″): Standard interior door frame height" },
  { m: 2.4, desc: "2.4 m (7′ 10.5″): Standard residential ceiling height (8 ft equivalent)" },
  { m: 2.7, desc: "2.7 m (8′ 10.3″): Modern high ceiling (9 ft equivalent)" },
  { m: 3.0, desc: "3.0 m (9′ 10.1″): Luxury high ceiling / Standard room length" },
  { m: 3.5, desc: "3.5 m (11′ 5.8″): Medium bedroom / Kitchen dimension" },
  { m: 4.0, desc: "4.0 m (13′ 1.5″): Master bedroom length / Double-garage width" },
  { m: 4.5, desc: "4.5 m (14′ 9.2″): Spacious family room dimension" },
  { m: 5.0, desc: "5.0 m (16′ 4.9″): Large open-concept living room" },
  { m: 6.0, desc: "6.0 m (19′ 8.2″): Great room / Standard 2-car garage depth" },
];

function metersToFeetData(m: number) {
  const totalInches = m * 39.3700787;
  const totalFeet = m * 3.2808399;
  const wholeFeet = Math.floor(totalInches / 12);
  const remainingInches = totalInches % 12;
  return {
    m,
    decimalFeet: totalFeet.toFixed(4),
    feetInches: `${wholeFeet}′ ${remainingInches.toFixed(2)}″`,
  };
}

function generateFullTable() {
  const rows = [];
  for (let i = 1; i <= 100; i++) {
    rows.push(metersToFeetData(i));
  }
  return rows;
}

const fullTableRows = generateFullTable();

export default function MetersToFeetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Metric to Imperial Length Converter</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Instantly convert meters (m) to decimal feet (ft) and feet &amp; inches. 
          Includes standard ceiling height presets (2.4m, 2.7m, 3.0m), formula breakdowns, and a complete pre-rendered 1 to 100 meter conversion table.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <MetersToFeetCalculator />
      </section>

      {/* Architectural Ceiling & Room Benchmarks */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Common Measurements</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Standard Ceiling Heights &amp; Room Dimensions in Feet
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Architectural Reference</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CEILING_AND_ROOM_BENCHMARKS.map((b) => (
            <div
              key={b.m}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {b.m} Meters
                </span>
                <span className="text-xs font-mono font-semibold text-slate-600">
                  {metersToFeetData(b.m).decimalFeet} ft
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Formula & Explanation */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          How to Convert Meters to Feet and Inches
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
              <span className="font-bold text-blue-600">Formula:</span> Feet = Meters × 3.28084 (or Meters ÷ 0.3048)
            </div>
            <p>
              By international agreement established in 1959, one international foot equals exactly <strong>0.3048 meters</strong>. 
              Therefore, one meter equals approximately <strong>3.2808399 feet</strong> (or 39.3700787 inches).
            </p>
            <p className="font-semibold text-slate-900">
              Step-by-step example: Convert 3 meters to feet and inches:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
              <li>
                Convert meters to total inches: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">3 × 39.3701 = 118.11 inches</code>
              </li>
              <li>
                Divide total inches by 12 to find whole feet: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">118.11 ÷ 12 = 9.8425 → 9 whole feet</code>
              </li>
              <li>
                Calculate the remaining inches: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">118.11 - (9 × 12) = 10.11 inches</code>
              </li>
              <li>
                Final exact result: <strong>3 meters = 9′ 10.11″ (or 9.8425 decimal feet)</strong>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Pre-rendered 1 to 100 Meters Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Meters to Feet Conversion Table (1 to 100 m)
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Pre-rendered HTML conversion table for rapid architectural reference and offline printing.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="max-h-96 overflow-y-auto overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-2xs z-10">
                <tr>
                  <th className="px-4 py-3">Meters (m)</th>
                  <th className="px-4 py-3">Decimal Feet (ft)</th>
                  <th className="px-4 py-3">Feet &amp; Inches (ft &amp; in)</th>
                  <th className="px-4 py-3">Total Inches</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-mono">
                {fullTableRows.map((row) => (
                  <tr key={row.m} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-2 font-bold text-slate-900">{row.m} m</td>
                    <td className="px-4 py-2 text-blue-600">{row.decimalFeet} ft</td>
                    <td className="px-4 py-2 text-slate-800">{row.feetInches}</td>
                    <td className="px-4 py-2 text-slate-500">{(row.m * 39.3701).toFixed(2)}″</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} />

      {/* Related Tools */}
      <RelatedTools currentPath="/converter/meters-to-feet/" />
    </div>
  );
}


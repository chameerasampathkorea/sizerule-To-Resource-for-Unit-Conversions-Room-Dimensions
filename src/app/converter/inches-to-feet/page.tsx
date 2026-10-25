import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import {
  InchesToFeetCalculator,
  FeetToInchesCalculator,
} from "@/components/converters/InchesToFeetCalculator";

const page = getPageData("inches-to-feet");

export const metadata: Metadata = buildPageMetadata("inches-to-feet");

function generateTable() {
  const rows: { inches: number; feet: string; feetInches: string }[] = [];
  for (let i = 1; i <= 200; i++) {
    const totalFeet = i / 12;
    const wholeFeet = Math.floor(i / 12);
    const rem = i % 12;
    rows.push({
      inches: i,
      feet: totalFeet.toFixed(4),
      feetInches: `${wholeFeet}′ ${rem}″`,
    });
  }
  return rows;
}

const tableRows = generateTable();

export default function InchesToFeetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Page Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Length Converter</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Instantly convert between inches and feet with high accuracy. 
          Use the client-side calculator below or refer to the complete pre-rendered conversion chart from 1 to 200 inches.
        </p>
      </header>

      {/* Interactive Calculators */}
      <div className="space-y-6 mb-12">
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
            <span>Inches to Feet & Inches Calculator</span>
          </h2>
          <InchesToFeetCalculator />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
            <span>Feet & Inches to Total Inches Calculator</span>
          </h2>
          <FeetToInchesCalculator />
        </div>
      </div>

      {/* Formula & Explanation */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          How to Convert Inches to Feet
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
          <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
              <span className="font-bold text-blue-600">Formula:</span> Feet = Inches ÷ 12
            </div>
            <p>
              Because there are exactly <strong>12 inches in 1 standard foot</strong>, you convert any inch measurement to decimal feet by dividing the number of inches by 12.
            </p>
            <p>
              <strong>Step-by-step example:</strong> To convert 75 inches to feet:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-slate-700">
              <li>Divide 75 by 12: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">75 ÷ 12 = 6.25 feet</code></li>
              <li>Or express as feet and whole inches: 75 ÷ 12 = 6 whole feet with a remainder of 3 inches, which equals <strong>6′ 3″</strong>.</li>
            </ol>
            <p className="pt-2 border-t border-slate-100 text-slate-500 text-xs sm:text-sm">
              <strong>Reverse conversion:</strong> To convert feet back into inches, multiply the number of feet by 12 (e.g., 6 ft × 12 = 72 in).
            </p>
          </div>
        </div>
      </section>

      {/* Pre-rendered Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Inches to Feet Conversion Chart (1 to 200 in)
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Pre-rendered static lookup</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs max-h-[520px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Inches (&quot;)</th>
                <th className="px-5 py-3.5">Decimal Feet (ft)</th>
                <th className="px-5 py-3.5">Feet & Inches (ft &amp; in)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableRows.map((row) => (
                <tr
                  key={row.inches}
                  className="hover:bg-blue-50/50 transition-colors"
                >
                  <td className="px-5 py-2.5 font-bold text-slate-900">
                    {row.inches}″
                  </td>
                  <td className="px-5 py-2.5 text-slate-600 font-mono text-xs sm:text-sm">
                    {row.feet} ft
                  </td>
                  <td className="px-5 py-2.5 text-slate-800 font-medium">
                    {row.feetInches}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <FAQSection faqs={page.faqs} />
      <RelatedTools currentPath="/converter/inches-to-feet/" />
    </div>
  );
}

import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { PaintCalculator } from "@/components/calculators/PaintCalculator";

const page = getPageData("paint-calculator");

export const metadata: Metadata = buildPageMetadata("paint-calculator");

const PAINT_SHEEN_GUIDE = [
  { sheen: "Flat / Matte", use: "Ceilings & low-traffic bedrooms", coverage: "350–400 sq ft/gal", feature: "Hides drywall imperfections and glare" },
  { sheen: "Eggshell", use: "Living rooms, master bedrooms, hallways", coverage: "350–400 sq ft/gal", feature: "Soft low-luster sheen with wipeable durability" },
  { sheen: "Satin", use: "Kitchens, bathrooms, laundry rooms", coverage: "350–380 sq ft/gal", feature: "Resists moisture and frequent cleaning" },
  { sheen: "Semi-Gloss", use: "Baseboards, interior doors, window casings", coverage: "350–400 sq ft/gal", feature: "Hardened protective shell for high-contact trim" },
];

export default function PaintCalculatorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🎨 Wall &amp; Ceiling Paint Estimator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Accurately calculate how many gallons and liters of paint you need for interior walls and ceilings. 
          Automatically deducts standard doors and windows, and calculates 1 vs 2 coat coverage.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <PaintCalculator />
      </section>

      {/* Paint Sheen Guide */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Paint Finishes</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Interior Paint Sheen &amp; Room Application Guide
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Coverage Standards</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {PAINT_SHEEN_GUIDE.map((item) => (
            <div
              key={item.sheen}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-slate-900">
                  {item.sheen}
                </span>
                <span className="text-2xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                  {item.coverage}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Best For:</strong> {item.use}
              </p>
              <p className="text-2xs text-slate-500 mt-1">
                {item.feature}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Educational Guide */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          How to Calculate Paintable Surface Area
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
            <span className="font-bold text-blue-600">Net Area Formula:</span> [2 × (Length + Width) × Ceiling Height] - Doors - Windows
          </div>

          <h3 className="text-base font-bold text-slate-900 pt-2">
            Standard Architectural Deductions:
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li>
              <strong>Standard Interior Door:</strong> 21 square feet (3′ wide × 7′ high / 2 m²).
            </li>
            <li>
              <strong>Standard Window:</strong> 15 square feet (3′ wide × 5′ high / 1.4 m²).
            </li>
            <li>
              <strong>Double Sliding Patio Door:</strong> 42 square feet (6′ wide × 7′ high / 3.9 m²).
            </li>
          </ul>

          <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-xs sm:text-sm text-blue-900 leading-relaxed mt-4">
            💡 <strong>1 Gallon vs 5 Gallon Buckets:</strong> If your project requires 4 or more gallons of the same paint, buying a single 5-gallon contractor bucket typically saves 15% to 25% over individual 1-gallon cans and guarantees uniform pigment mixing.
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} />

      {/* Related Tools */}
      <RelatedTools currentPath="/calculator/paint-calculator/" />
    </div>
  );
}


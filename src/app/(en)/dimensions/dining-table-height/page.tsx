import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { DiningTableCalculator } from "@/components/calculators/DiningTableCalculator";
import { SeoDiagram } from "@/components/SeoDiagram";

const page = getPageData("dining-table-height");

export const metadata: Metadata = buildPageMetadata("dining-table-height");

const tableTypes = [
  {
    name: "Standard Dining Table",
    height: "28–30″ (71–76 cm)",
    chairHeight: "17–19″ seat",
    emoji: "🍽️",
    desc: "Traditional dining height for seated meals. The most common and versatile height, compatible with standard dining chairs.",
    bestFor: "Everyday family dining, formal dining rooms, kitchen eat-in areas",
  },
  {
    name: "Counter-Height Table",
    height: "34–36″ (86–91 cm)",
    chairHeight: "24–26″ stool seat",
    emoji: "🪑",
    desc: "Slightly taller than standard, matching kitchen counter height. Creates a casual, contemporary dining feel.",
    bestFor: "Casual dining, small spaces (visually lighter), kitchen islands, breakfast bars",
  },
  {
    name: "Bar-Height Table",
    height: "40–42″ (102–107 cm)",
    chairHeight: "28–30″ bar stool seat",
    emoji: "🍺",
    desc: "The tallest dining option, ideal for pub-style socializing. Works well in entertainment areas and open-plan kitchens.",
    bestFor: "Home bars, entertainment rooms, game rooms, standing-compatible areas",
  },
];

const commonSizes = [
  { seats: "2–4", shape: "Round", size: "36–44″ dia", room: "8 × 8 ft min" },
  { seats: "4–6", shape: "Round", size: "44–54″ dia", room: "10 × 10 ft min" },
  { seats: "4", shape: "Rectangular", size: "36 × 48″", room: "9 × 10 ft min" },
  { seats: "6", shape: "Rectangular", size: "36 × 60″", room: "10 × 12 ft min" },
  { seats: "8", shape: "Rectangular", size: "36 × 78″", room: "10 × 14 ft min" },
  { seats: "10–12", shape: "Rectangular", size: "42 × 96″", room: "12 × 16 ft min" },
  { seats: "4", shape: "Square", size: "36 × 36″", room: "9 × 9 ft min" },
  { seats: "8", shape: "Square", size: "48 × 48″", room: "10 × 10 ft min" },
];

export default function DiningTableHeightPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🍽️ Dining Dimensions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Your complete guide to dining table heights, shapes, sizes, and seating capacity.
          Learn the differences between standard, counter-height, and bar-height tables, then use our calculator to find the perfect table for your room.
        </p>
      </header>

      {/* Table Heights */}
      <section className="mb-12 space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Dining Table Height Comparison
        </h2>
        {tableTypes.map((t) => (
          <div key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:border-blue-200 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>{t.emoji}</span>
                {t.name}
              </h3>
              <div className="flex gap-2">
                <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700 border border-blue-200/60">
                  Table: {t.height}
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  Chair: {t.chairHeight}
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-2">{t.desc}</p>
            <p className="text-xs text-slate-500">
              <strong className="text-slate-700">Best for:</strong> {t.bestFor}
            </p>
          </div>
        ))}
      </section>

      {/* Common Table Sizes */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Common Table Sizes & Minimum Room Requirements
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">36″ clearance included</span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Seats</th>
                <th className="px-5 py-3.5">Shape</th>
                <th className="px-5 py-3.5">Table Size</th>
                <th className="px-5 py-3.5">Min. Room</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {commonSizes.map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{row.seats}</td>
                  <td className="px-5 py-3 text-slate-600">{row.shape}</td>
                  <td className="px-5 py-3 font-semibold text-blue-600">{row.size}</td>
                  <td className="px-5 py-3 text-slate-700">{row.room}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Visual Diagram */}
      <SeoDiagram type="dining-table" />

      {/* Clearance Rules */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Essential Dining Room Clearance Rules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🪑</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Chair Pull-Out Space</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Allow <strong>36 inches (91 cm)</strong> from the table edge to the nearest wall or furniture for pulling out chairs and walking behind seated diners.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">👤</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Per-Person Width</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Allocate <strong>24 inches (61 cm)</strong> of table width per person for comfortable elbow-room. For formal dining, allow 28–30 inches per person.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">📏</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Seat-to-Table Gap</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Maintain <strong>10–12 inches</strong> between the chair seat and the table underside. This ensures comfortable leg clearance for dining and standing.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">💡</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Chandelier Height</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Hang pendant lights or chandeliers <strong>30–36 inches</strong> above the tabletop for standard 8-foot ceilings. Add 3 inches per extra foot of ceiling height.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Interactive Table Size & Seating Calculator
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Enter your dining room dimensions and table shape to find the maximum table size and seating capacity.
        </p>
        <DiningTableCalculator />
      </section>

      <FAQSection faqs={page.faqs} />
      <RelatedTools currentPath="/dimensions/dining-table-height/" />
    </div>
  );
}

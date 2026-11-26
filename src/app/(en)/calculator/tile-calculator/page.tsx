import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { TileCalculator } from "@/components/calculators/TileCalculator";

const page = getPageData("tile-calculator");

export const metadata: Metadata = buildPageMetadata("tile-calculator");

const COMMON_TILE_SIZES = [
  { size: "12″ × 12″ (30×30 cm)", sqFt: "1.00 sq ft", use: "Classic floor tile, utility rooms, patios" },
  { size: "12″ × 24″ (30×60 cm)", sqFt: "2.00 sq ft", use: "Modern bathroom floors, shower walls, kitchens" },
  { size: "24″ × 24″ (60×60 cm)", sqFt: "4.00 sq ft", use: "Open-concept living rooms, commercial entryways" },
  { size: "6″ × 24″ (15×60 cm)", sqFt: "1.00 sq ft", use: "Wood-look porcelain plank flooring" },
  { size: "3″ × 6″ (7.5×15 cm)", sqFt: "0.125 sq ft", use: "Kitchen backsplashes, traditional subway tile" },
  { size: "4″ × 4″ (10×10 cm)", sqFt: "0.111 sq ft", use: "Decorative mosaics, shower pans, accent borders" },
];

export default function TileCalculatorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🧱 Flooring &amp; Wall Tile Estimator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Calculate the exact number of tiles, total square footage, and boxes needed for floors and walls. 
          Supports customizable grout gaps, 10% to 20% pattern wastage, and box packaging rounding.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <TileCalculator />
      </section>

      {/* Popular Tile Sizes Guide */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Tile Sizing Chart</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Standard Tile Dimensions &amp; Square Footage Coverage
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Coverage Per Tile</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMMON_TILE_SIZES.map((t) => (
            <div
              key={t.size}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-900">
                  {t.size}
                </span>
                <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                  {t.sqFt}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {t.use}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Educational Guide */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          How to Calculate Tile Quantity &amp; Wastage
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
            <span className="font-bold text-blue-600">Tile Count Formula:</span> Tiles = (Room Sq Ft ÷ Single Tile Sq Ft) × (1 + Wastage %)
          </div>

          <h3 className="text-base font-bold text-slate-900 pt-2">
            Wastage Guidelines by Pattern Style:
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li>
              <strong>Standard Straight Grid (10% Waste):</strong> The simplest layout. Edge cuts can often be reused on opposing perimeter walls.
            </li>
            <li>
              <strong>Diagonal / 45° Angle (15% Waste):</strong> Every border tile requires a 45-degree angle slice, creating higher scrap rates.
            </li>
            <li>
              <strong>Herringbone or Chevron (15%–20% Waste):</strong> Involves continuous 45° or 90° precision cuts at all borders, alcoves, and transitions.
            </li>
            <li>
              <strong>Mosaic / Irregular Rooms (20% Waste):</strong> Curved walls, multiple doorways, and plumbing penetrations create significant off-cuts.
            </li>
          </ul>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-900 leading-relaxed mt-4">
            ⚠️ <strong>Always Buy by the Box:</strong> Tile manufacturers produce tiles in color batches called "dye lots". If you run short by even 3 tiles during installation, buying extra tiles later may result in noticeable shade differences. Keep 1 unopened box stored for future plumbing repairs.
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} />

      {/* Related Tools */}
      <RelatedTools currentPath="/calculator/tile-calculator/" />
    </div>
  );
}


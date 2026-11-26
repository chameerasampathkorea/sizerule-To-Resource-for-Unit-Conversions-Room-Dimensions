import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { SeoDiagram } from "@/components/SeoDiagram";
import { KitchenCalculator } from "@/components/calculators/KitchenCalculator";

const page = getPageData("standard-kitchen-counter-height");

export const metadata: Metadata = buildPageMetadata("standard-kitchen-counter-height");

const heightStandards = [
  { element: "Base Cabinet", heightIn: 34.5, heightCm: 87.6, notes: "Without countertop slab" },
  { element: "Countertop (Standard)", heightIn: 36, heightCm: 91.4, notes: "Including 1.5″ slab" },
  { element: "Kitchen Island (Work)", heightIn: 36, heightCm: 91.4, notes: "Matches counter height" },
  { element: "Kitchen Island (Bar)", heightIn: 42, heightCm: 106.7, notes: "Raised eating bar" },
  { element: "Upper Cabinet (Bottom)", heightIn: 54, heightCm: 137.2, notes: "18″ above counter" },
  { element: "Upper Cabinet (Top)", heightIn: 84, heightCm: 213.4, notes: "Standard 30″ cabinet" },
  { element: "Range Hood Clearance", heightIn: 60, heightCm: 152.4, notes: "Min 24″ above cooktop" },
  { element: "ADA Counter", heightIn: 34, heightCm: 86.4, notes: "28–34″ range for accessibility" },
];

export default function KitchenCounterHeightPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🍳 Kitchen Dimensions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Everything you need to know about standard kitchen countertop heights, island configurations, and wall cabinet placement.
          Plus an interactive calculator for personalized ergonomic heights and work triangle validation.
        </p>
      </header>

      {/* Height Reference Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Kitchen Height Standards Quick Reference
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">From floor to element</span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Element</th>
                <th className="px-5 py-3.5">Height (inches)</th>
                <th className="px-5 py-3.5">Height (cm)</th>
                <th className="px-5 py-3.5">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {heightStandards.map((item) => (
                <tr key={item.element} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{item.element}</td>
                  <td className="px-5 py-3 font-semibold text-blue-600">{item.heightIn}″</td>
                  <td className="px-5 py-3 text-slate-600">{item.heightCm} cm</td>
                  <td className="px-5 py-3 text-slate-500 text-xs">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Counter Height Guide */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Understanding Kitchen Counter Heights
        </h2>
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-2">📐 Standard Countertop Height: 36 Inches</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The industry-standard kitchen countertop height is <strong>36 inches (91.4 cm)</strong> from the finished floor.
              This measurement includes the base cabinet (34.5″) plus the countertop surface (typically 1–1.5″ for granite, quartz, or laminate).
              This height is ergonomically designed to be comfortable for adults between 5′ 4″ and 5′ 10″ tall when standing.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-2">🏝️ Kitchen Island Heights</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              Kitchen islands can be built at different heights depending on their primary function:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-blue-50/60 border border-blue-200/60 p-4">
                <p className="font-bold text-sm text-slate-900">Work-Height Island — 36″</p>
                <p className="text-xs text-slate-600 mt-1">Matches the countertop for food prep. Pairs with 24–26″ counter stools.</p>
              </div>
              <div className="rounded-xl bg-amber-50/60 border border-amber-200/60 p-4">
                <p className="font-bold text-sm text-slate-900">Bar-Height Island — 42″</p>
                <p className="text-xs text-slate-600 mt-1">Raised eating/socializing bar. Pairs with 28–30″ bar stools.</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-2">🗄️ Upper Cabinet Placement</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Upper (wall) cabinets should have their <strong>bottom edge 18 inches above the countertop</strong> (54″ from the floor).
              Standard upper cabinets are 30 inches tall, placing the top at 84 inches (7 feet).
              Above a range, maintain <strong>24–30 inches of clearance</strong> between the cooktop surface and the bottom of any cabinet or range hood for fire safety.
            </p>
          </div>
        </div>
      </section>

      {/* SEO Architectural Diagram */}
      <SeoDiagram type="kitchen" />

      {/* Work Triangle Explanation */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          The Kitchen Work Triangle
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            The kitchen work triangle connects the three most-used areas: the <strong>sink</strong>, <strong>refrigerator</strong>, and <strong>cooktop/range</strong>.
            Following NKBA guidelines ensures maximum cooking efficiency:
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <p className="font-bold text-sm text-slate-900 mb-1">Each Leg</p>
              <p className="text-blue-600 font-extrabold text-xl">4–9 ft</p>
              <p className="text-xs text-slate-500 mt-1">Distance between any two points</p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <p className="font-bold text-sm text-slate-900 mb-1">Total Perimeter</p>
              <p className="text-blue-600 font-extrabold text-xl">13–26 ft</p>
              <p className="text-xs text-slate-500 mt-1">Sum of all three legs</p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <p className="font-bold text-sm text-slate-900 mb-1">Traffic Rule</p>
              <p className="text-blue-600 font-extrabold text-xl">No crossing</p>
              <p className="text-xs text-slate-500 mt-1">No major traffic path through triangle</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Interactive Kitchen Calculator
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Get personalized counter height recommendations based on your height and validate your kitchen work triangle.
        </p>
        <KitchenCalculator />
      </section>

      <FAQSection faqs={page.faqs} />
      <RelatedTools currentPath="/dimensions/standard-kitchen-counter-height/" />
    </div>
  );
}

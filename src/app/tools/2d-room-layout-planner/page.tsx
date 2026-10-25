import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { RoomLayoutPlanner } from "@/components/calculators/RoomLayoutPlanner";

const page = getPageData("2d-room-layout-planner");

export const metadata: Metadata = buildPageMetadata("2d-room-layout-planner");

const clearanceRules = [
  { item: "Bed Sides & Foot", minClearance: "24–30 inches (61–76 cm)", idealClearance: "36 inches (91 cm)", notes: "Allows easy bed making and walking path" },
  { item: "Dresser / Wardrobe Front", minClearance: "36 inches (91 cm)", idealClearance: "42–48 inches (107–122 cm)", notes: "Space to fully pull out drawers and stand in front" },
  { item: "Desk Chair Pull-Out", minClearance: "32 inches (81 cm)", idealClearance: "36–42 inches (91–107 cm)", notes: "Pushing back chair comfortably without hitting walls" },
  { item: "Coffee Table to Sofa", minClearance: "14–18 inches (36–46 cm)", idealClearance: "18 inches (46 cm)", notes: "Close enough to reach drinks, far enough for leg room" },
  { item: "Dining Chair Pull-Out", minClearance: "36 inches (91 cm)", idealClearance: "42–48 inches (107–122 cm)", notes: "Allows passing behind seated diners" },
  { item: "Major Hallways & Traffic Paths", minClearance: "36 inches (91 cm)", idealClearance: "42–48 inches (107–122 cm)", notes: "Standard accessibility and natural flow" },
];

export default function RoomLayoutPlannerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🏠 Interactive 2D Visualizer</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Visual floor planning tool to check scale, floor coverage, and clearances. Enter your room dimensions,
          toggle standard furniture items, and drag them around to see if your furniture fits.
        </p>
      </header>

      {/* Interactive 2D Planner Tool */}
      <section className="mb-12">
        <RoomLayoutPlanner />
      </section>

      {/* Clearance Guidelines Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Interior Design Clearance Rules
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Standard architectural guidelines</span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Zone / Furniture</th>
                <th className="px-5 py-3.5">Minimum Clearance</th>
                <th className="px-5 py-3.5">Ideal Clearance</th>
                <th className="px-5 py-3.5">Design Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clearanceRules.map((rule) => (
                <tr key={rule.item} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900">{rule.item}</td>
                  <td className="px-5 py-3.5 font-mono text-slate-700">{rule.minClearance}</td>
                  <td className="px-5 py-3.5 font-mono font-medium text-blue-600">{rule.idealClearance}</td>
                  <td className="px-5 py-3.5 text-slate-600 text-xs leading-relaxed">{rule.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Planning Tips Guide */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Key Steps to Planning Your Room Layout
        </h2>
        <div className="grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold mb-3">1</div>
            <h3 className="font-bold text-slate-900 mb-1.5">Anchor the Focal Point</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Identify the main anchor piece: a bed against an unbroken wall, a sofa facing a window or fireplace, or a dining table centered under light fixtures.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold mb-3">2</div>
            <h3 className="font-bold text-slate-900 mb-1.5">Protect Walkways</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Maintain straight, unobstructed walking paths at least 36 inches wide from door entryways to closets, bathrooms, and windows.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-bold mb-3">3</div>
            <h3 className="font-bold text-slate-900 mb-1.5">Balance Floor Coverage</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              As a general rule, furniture should cover no more than 40% to 50% of the total floor area. Anything above 60% feels cramped and cluttered.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} />

      {/* Internal Linking Engine */}
      <RelatedTools currentPath="/tools/2d-room-layout-planner/" />
    </div>
  );
}

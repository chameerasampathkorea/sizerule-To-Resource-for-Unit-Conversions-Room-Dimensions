import type { Metadata } from "next";
import Link from "next/link";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("calculator");

export const metadata: Metadata = buildPageMetadata("calculator");

const calculatorTools: ToolItem[] = [
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Floor Plan Estimator & Room Square Footage Calculator",
    desc: "Calculate area for rectangular rooms, L-shaped floor plans, and bay windows. Instant square feet (sq ft), square meters (sq m), plus flooring box, baseboard trim, and paint gallon estimates.",
    tag: "Floor Plan Estimator",
    stats: "Supports: Rectangles, L-Shapes, Bay Windows",
  },
  {
    href: "/calculator/tile-calculator/",
    icon: "🧱",
    title: "Room Tile Calculator & Estimator",
    desc: "Calculate exact floor & wall tiles needed, grout lines, 10% wastage buffer, and total boxes to order for any room size in feet or meters.",
    tag: "Flooring & Walls",
    stats: "Supports: Grout Gaps, Wastage %, Box Packaging",
  },
  {
    href: "/calculator/paint-calculator/",
    icon: "🎨",
    title: "Wall & Ceiling Paint Calculator",
    desc: "Calculate paintable wall area minus doors and windows. Outputs exact gallons and liters needed for 1 or 2 coats plus ceiling option.",
    tag: "Painting & Renovation",
    stats: "Supports: Gallons & Liters, 1 or 2 Coats, Deductions",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "Interactive 2D Room Layout Planner",
    desc: "Free visual HTML5 canvas floor planner. Drag, position, and rotate 90° King/Queen beds, 3-seat sofas, desks, and dining tables with real-time clearance warnings.",
    tag: "Interactive 2D",
    stats: "Features: 90° Rotation, Architectural CAD, Clearances",
  },
];

export default function CalculatorHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>🧮</span>
            <span>Space &amp; Area Planning Tools</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Free space planning calculators designed to help homeowners, interior designers, and flooring installers calculate floor area, estimate materials, and test 2D furniture layouts.
          </p>
        </div>

        {/* Featured 2D Planner Banner */}
        <div className="mb-10 relative overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white shadow-md">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-100 mb-3">
              ★ Featured Tool
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Interactive 2D Room Layout Planner
            </h2>
            <p className="mt-2 text-sm sm:text-base text-blue-100 leading-relaxed">
              Plan your furniture layout before lifting a finger. Enter room dimensions, rotate items 90° with a click or pressing &quot;R&quot;, and view architectural CAD top-down previews.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/tools/2d-room-layout-planner/"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50 active:scale-95 transition-all"
              >
                <span>Launch 2D Planner</span>
                <span>→</span>
              </Link>
              <span className="text-xs text-blue-200">
                100% Free • No signup required
              </span>
            </div>
          </div>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={calculatorTools}
          searchPlaceholder="Search calculators (square footage, floor plan estimator, 2D planner, paint, flooring)..."
          actionText="Launch Calculator"
        />

        {/* Floor Plan Estimator & Room Square Footage Guide */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
            <span>📐 Floor Plan Estimator Guide</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-3">
            Floor Plan Estimator &amp; Room Square Footage Calculator
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
            Whether preparing for a whole-house flooring replacement, purchasing paint, or drafting an interior remodeling project, our free <strong>floor plan estimator</strong> and <strong>room square footage calculator</strong> provides accurate area calculations for both simple rectangular spaces and complex multi-wall floor plans.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 mb-8">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <h3 className="text-base font-bold text-slate-900 mb-2">
                1. Rectangular &amp; L-Shaped Floor Plans
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                Standard rectangular spaces use <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200 font-mono text-slate-800">Length × Width</code>. For irregular L-shaped floor plans, our estimator splits the geometry into two interconnected rectangles:
              </p>
              <div className="bg-white rounded-lg p-3 border border-slate-200 font-mono text-xs text-blue-700">
                Total Floor Area = (Length A × Width A) + (Length B × Width B)
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
              <h3 className="text-base font-bold text-slate-900 mb-2">
                2. Flooring &amp; Renovation Waste Factors
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                Professional contractors add an overage margin to ensure seamless pattern matching and cut-offs at room perimeter walls:
              </p>
              <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside">
                <li><strong>Rectangular rooms:</strong> Add <strong>10%</strong> overage for standard plank and carpet rolls.</li>
                <li><strong>L-shaped &amp; angled plans:</strong> Add <strong>15%</strong> overage for diagonal cuts and door jambs.</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-blue-50/60 border border-blue-200/70">
            <div>
              <h4 className="text-sm font-bold text-blue-950">
                Ready to estimate your room or full floor plan?
              </h4>
              <p className="text-xs text-blue-800/80 mt-0.5">
                Calculate square feet, square meters, flooring boxes, and paint gallons instantly.
              </p>
            </div>
            <Link
              href="/calculator/room-square-footage/"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-all shrink-0"
            >
              <span>Launch Floor Plan Estimator</span>
              <span>→</span>
            </Link>
          </div>
        </section>

        {/* Material Estimation Guide */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Standard Renovation Material Estimators
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Helpful industry formulas to estimate materials needed based on your room square footage.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="text-2xl mb-2">🪵</div>
              <h3 className="text-sm font-bold text-slate-900">Hardwood &amp; Laminate</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                Add <strong>10%</strong> waste factor for standard rectangular rooms, or <strong>15%</strong> for diagonal layouts. Standard plank boxes cover 20–25 sq ft.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="text-2xl mb-2">🎨</div>
              <h3 className="text-sm font-bold text-slate-900">Interior Wall Paint</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                One gallon of paint covers roughly <strong>350–400 sq ft</strong> with one coat. Two coats are recommended for optimal durability and uniform sheen.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="text-2xl mb-2">🧱</div>
              <h3 className="text-sm font-bold text-slate-900">Ceramic &amp; Porcelain Tile</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                Add <strong>15%</strong> waste factor to account for corner tile cuts, edge trim, and potential transit breakage.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <div className="mt-12">
          <FAQSection faqs={page.faqs} />
        </div>
      </main>
    </>
  );
}

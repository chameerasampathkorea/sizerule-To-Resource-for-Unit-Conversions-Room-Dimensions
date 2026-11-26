import type { Metadata } from "next";
import Link from "next/link";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { FAQSection } from "@/components/FAQSection";

const page = getPageData("home");

export const metadata: Metadata = buildPageMetadata("home");

const converters = [
  {
    href: "/converter/inches-to-feet/",
    icon: "📏",
    title: "Inches to Feet Converter",
    desc: "Convert inches to decimal feet and feet & inches. Includes a pre-rendered reference table from 1 to 200 inches.",
    tag: "High Traffic",
  },
  {
    href: "/converter/cm-to-feet/",
    icon: "📐",
    title: "CM to Feet & Inches",
    desc: "Convert centimeters to feet and inches with popular height presets (90cm, 150cm, 180cm, 213cm, etc.).",
    tag: "Popular",
  },
  {
    href: "/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM to Inches Converter",
    desc: "Accurate centimeter to inch calculator with formula explanation and quick lookup chart.",
    tag: "Essential",
  },
];

const dimensionGuides = [
  {
    href: "/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Standard Bedroom Sizes",
    desc: "Master, medium, small & kids bedroom dimensions with interactive Bed Fit Visualizer.",
    tag: "Interactive Tool",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Small Bathroom Dimensions",
    desc: "Clearances and floor layouts for half baths, 3/4 baths, and full master baths with clearance checker.",
    tag: "Remodel Guide",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Kitchen Counter Heights",
    desc: "Standard countertop, kitchen island, and wall cabinet heights with work triangle calculator.",
    tag: "NKBA Standards",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Bedroom TV Size Guide",
    desc: "Viewing distance to ideal TV size calculator (SMPTE/THX standards) and wall mounting height.",
    tag: "Distance Calc",
  },
  {
    href: "/dimensions/dining-table-height/",
    icon: "🍽️",
    title: "Dining Table Height & Sizes",
    desc: "Standard table heights, bar vs counter comparison, and seating capacity calculator.",
    tag: "Seating Calc",
  },
];

const spaceCalculators = [
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Room Square Footage Calculator",
    desc: "Calculate rectangular, L-shaped, and bay window areas with instant flooring, tile, and paint estimates.",
    tag: "Multi-Shape",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "2D Room Layout Planner",
    desc: "Interactive HTML5 canvas floor planner. Drag and drop furniture to test walking clearance in real time.",
    tag: "Featured Tool",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd page={page} />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-blue-50/70 via-slate-50 to-slate-50">
        <div className="relative mx-auto max-w-5xl px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-2xs mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
            </span>
            Instant Web Calculators • Zero Signup • 100% Free
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            High-precision unit converters, architectural room dimension guides, and interactive space-planning tools.
            Pre-rendered conversion tables for quick lookup and client-side calculators.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/tools/2d-room-layout-planner/"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 hover:shadow-sm transition-all active:scale-[0.98]"
            >
              <span>Try 2D Room Planner</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/calculator/room-square-footage/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900 transition-all active:scale-[0.98]"
            >
              Square Footage Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-16">
        
        {/* Featured 2D Planner Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-600 to-indigo-700 p-8 sm:p-10 text-white shadow-lg">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white mb-4">
              <span>✨ Interactive Web Application</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">
              Plan Your Room with the 2D Layout Planner
            </h2>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6">
              Enter custom room dimensions, toggle standard furniture pieces (King/Queen bed, sofa, desk, dining table),
              and drag them in real time to calculate remaining walking clearance and floor space.
            </p>
            <Link
              href="/tools/2d-room-layout-planner/"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50 transition-all active:scale-[0.98]"
            >
              <span>Launch Room Visualizer</span>
              <span>→</span>
            </Link>
          </div>
          <div className="absolute -right-8 -bottom-10 opacity-10 text-9xl select-none pointer-events-none hidden md:block">
            🏠
          </div>
        </section>

        {/* Space Calculators Section */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Spatial Planning</span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                Room Calculators & Planners
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-1 sm:mt-0">
              Interactive tools for floor plans and remodeling
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {spaceCalculators.map((calc) => (
              <Link
                key={calc.href}
                href={calc.href}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-2xl group-hover:bg-blue-50 transition-colors">
                      {calc.icon}
                    </span>
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-2xs font-semibold uppercase tracking-wider text-blue-700">
                      {calc.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {calc.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {calc.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>Open Calculator</span>
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Dimension Guides Section */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Architectural Standards</span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                Room Dimension Guides & Clearances
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-1 sm:mt-0">
              Industry codes and ergonomic minimum clearances
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dimensionGuides.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-2xl group-hover:bg-blue-50 transition-colors">
                      {d.icon}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-2xs font-semibold uppercase tracking-wider text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      {d.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {d.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>Read Guide & Try Tool</span>
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Converters Section */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Measurement Tools</span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                Unit Converters
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-1 sm:mt-0">
              Instant formulas & pre-rendered charts
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {converters.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-2xl group-hover:bg-blue-50 transition-colors">
                      {c.icon}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-2xs font-semibold uppercase tracking-wider text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      {c.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {c.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>Open Calculator</span>
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection faqs={page.faqs} />
      </div>
    </>
  );
}

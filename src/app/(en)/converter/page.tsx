import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("converter");

export const metadata: Metadata = buildPageMetadata("converter");

const converterTools: ToolItem[] = [
  {
    href: "/converter/inches-to-feet/",
    icon: "📏",
    title: "Inches to Feet Converter",
    desc: "Convert inches to decimal feet and feet & inches. Includes instant calculator, copy button, and reference table from 1 to 200 inches.",
    tag: "High Traffic",
    stats: "Formula: Feet = Inches ÷ 12",
  },
  {
    href: "/converter/cm-to-feet/",
    icon: "📐",
    title: "CM to Feet & Inches Converter",
    desc: "Convert centimeters to feet and fractional inches with preset body & door heights (90cm, 150cm, 180cm, 213cm, etc.).",
    tag: "Popular",
    stats: "Formula: Feet = CM ÷ 30.48",
  },
  {
    href: "/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM to Inches Converter",
    desc: "Precise centimeter to inch calculator with common carpentry fractions (1/2, 1/4, 1/8, 1/16) and a 1–200 cm quick lookup table.",
    tag: "Carpentry",
    stats: "Formula: Inches = CM ÷ 2.54",
  },
  {
    href: "/converter/meters-to-feet/",
    icon: "⚡",
    title: "Meters to Feet & Inches Converter",
    desc: "Convert meters to feet and inches instantly with decimal and fractional precision. Includes pre-rendered 1 to 100 meter table.",
    tag: "Ceilings & Rooms",
    stats: "Formula: Feet = Meters × 3.28084",
  },
  {
    href: "/converter/mm-to-inches/",
    icon: "🔬",
    title: "Millimeters to Inches Converter",
    desc: "Convert mm to decimal & fractional inches (1/16, 1/32, 1/64). Includes 1–1000 mm table for hardware, cabinetry, and tile thickness.",
    tag: "Hardware & Tile",
    stats: "Formula: Inches = MM ÷ 25.4",
  },
];

export default function ConvertersHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>📐</span>
            <span>Length &amp; Distance Converters</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Fast, mathematically exact unit converters engineered for carpenters, DIY home renovators, architects, and interior designers. Easily translate between imperial feet and inches and metric centimeters.
          </p>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={converterTools}
          searchPlaceholder="Search converters (e.g. inches, feet, cm, fractions)..."
          actionText="Open Converter"
        />

        {/* Educational / SEO Quick Reference Table */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Standard Unit Conversion Formulas
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Quick mathematical reference values used by professional architectural standards and construction codes.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-2xs">
                <tr>
                  <th className="px-4 py-3">Conversion</th>
                  <th className="px-4 py-3">Mathematical Formula</th>
                  <th className="px-4 py-3">Quick Example</th>
                  <th className="px-4 py-3">Common Application</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Inches to Feet</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Feet = Inches ÷ 12</td>
                  <td className="px-4 py-3">36 in = 3 ft 0 in</td>
                  <td className="px-4 py-3">Cabinet heights &amp; room dimensions</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">CM to Feet</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Feet = CM ÷ 30.48</td>
                  <td className="px-4 py-3">180 cm = 5.91 ft (5′ 11″)</td>
                  <td className="px-4 py-3">Human height &amp; ceiling clearances</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">CM to Inches</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Inches = CM ÷ 2.54</td>
                  <td className="px-4 py-3">50 cm = 19.685 in (19 11/16″)</td>
                  <td className="px-4 py-3">Furniture width &amp; lumber cuts</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Feet to Inches</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Inches = Feet × 12</td>
                  <td className="px-4 py-3">8 ft = 96 in</td>
                  <td className="px-4 py-3">Drywall &amp; standard ceiling height</td>
                </tr>
              </tbody>
            </table>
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

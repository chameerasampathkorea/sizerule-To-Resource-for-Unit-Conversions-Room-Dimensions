import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { SeoDiagram } from "@/components/SeoDiagram";
import { BathroomCalculator } from "@/components/calculators/BathroomCalculator";

const page = getPageData("small-bathroom-dimensions");

export const metadata: Metadata = buildPageMetadata("small-bathroom-dimensions");

const bathroomTypes = [
  {
    name: "Half Bath / Powder Room",
    emoji: "🚽",
    badge: "Smallest",
    badgeStyle: "bg-slate-100 text-slate-700 border-slate-200",
    cardStyle: "border-slate-200 hover:border-slate-300",
    sizeFt: "3 × 6 ft",
    sizeM: "0.9 × 1.8 m",
    sqFt: 18,
    features: ["Toilet", "Wall-mounted or pedestal sink"],
    desc: "The most compact bathroom type, containing only a toilet and sink. Found near entryways and living areas for guest convenience. No bathing facilities.",
  },
  {
    name: "Three-Quarter (¾) Bath",
    emoji: "🚿",
    badge: "Popular",
    badgeStyle: "bg-blue-100 text-blue-700 border-blue-200",
    cardStyle: "border-slate-200 hover:border-blue-300",
    sizeFt: "6 × 6 ft",
    sizeM: "1.8 × 1.8 m",
    sqFt: 36,
    features: ["Toilet", "Vanity sink", "Standing shower stall (30–36″ min)"],
    desc: "Contains a toilet, sink, and standing shower—no bathtub. Common in guest suites, secondary bedrooms, and basement finishes.",
  },
  {
    name: "Standard Full Bath",
    emoji: "🛁",
    badge: "Most Common",
    badgeStyle: "bg-emerald-100 text-emerald-700 border-emerald-200",
    cardStyle: "border-slate-200 hover:border-emerald-300",
    sizeFt: "5 × 8 ft",
    sizeM: "1.5 × 2.4 m",
    sqFt: 40,
    features: ["Toilet", "Single vanity sink", "Bathtub/shower combo (60″ tub)"],
    desc: "The standard residential bathroom with all three fixtures. The 5 × 8 ft layout is the most common in U.S. homes built after 1950.",
  },
  {
    name: "Master Bath / Luxury",
    emoji: "👑",
    badge: "Premium",
    badgeStyle: "bg-amber-100 text-amber-700 border-amber-200",
    cardStyle: "border-slate-200 hover:border-amber-300",
    sizeFt: "8 × 10 ft – 10 × 14 ft",
    sizeM: "2.4 × 3.0 – 3.0 × 4.3 m",
    sqFt: 80,
    features: ["Toilet (private room)", "Double vanity", "Walk-in shower", "Freestanding tub", "Linen storage"],
    desc: "Large en-suite bathroom attached to the primary bedroom. Features dual sinks, separate shower and tub, and often includes a private water closet.",
  },
];

export default function SmallBathroomDimensionsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🚿 Bathroom Dimensions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Complete guide to average and small bathroom sizes for every type—half bath, three-quarter bath, full bath, and master bath.
          Plus an interactive clearance checker to validate your layout meets building codes.
        </p>
      </header>

      {/* Summary Table */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Bathroom Size Quick Reference
        </h2>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Type</th>
                <th className="px-5 py-3.5">Typical Size</th>
                <th className="px-5 py-3.5">Metric</th>
                <th className="px-5 py-3.5">Fixtures</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bathroomTypes.map((bt) => (
                <tr key={bt.name} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">
                    <span className="mr-1.5">{bt.emoji}</span>{bt.name}
                  </td>
                  <td className="px-5 py-3 font-semibold text-blue-600">{bt.sizeFt}</td>
                  <td className="px-5 py-3 text-slate-600">{bt.sizeM}</td>
                  <td className="px-5 py-3 text-slate-600 text-xs">{bt.features.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Cards */}
      <section className="mb-12 space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Bathroom Types & Fixture Requirements
        </h2>
        {bathroomTypes.map((bt) => (
          <div key={bt.name} className={`rounded-2xl border bg-white p-6 sm:p-7 shadow-xs transition-all ${bt.cardStyle}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{bt.emoji}</span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">{bt.name}</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-md border px-2.5 py-0.5 text-2xs font-bold uppercase tracking-wider ${bt.badgeStyle}`}>{bt.badge}</span>
                <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">{bt.sizeFt} (~{bt.sqFt} sq ft)</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">{bt.desc}</p>
            <div className="rounded-xl bg-slate-50/80 border border-slate-100 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Required Fixtures</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
                {bt.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Code Clearance Reference */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Bathroom Building Code Clearances (IRC & NKBA)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚽</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Toilet Side Clearance</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              IRC minimum: <strong>15 inches</strong> from center of toilet to side wall or fixture.
              NKBA recommended: <strong>18 inches</strong> from center.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚶</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Front Clearance</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              IRC minimum: <strong>21 inches</strong> of clear floor in front of toilet/vanity.
              NKBA recommended: <strong>24 inches</strong> minimum for comfort.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚿</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Shower Stall Minimum</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              IRC minimum: <strong>30 × 30 inches</strong> interior shower dimensions.
              NKBA recommended: <strong>36 × 36 inches</strong> for comfortable use.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚪</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Door Width</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Standard bathroom door: <strong>24–28 inches</strong> wide. ADA accessible: minimum <strong>32 inches</strong> clear opening.
            </p>
          </div>
        </div>
      </section>

      {/* SEO Architectural Diagram */}
      <SeoDiagram type="bathroom" />

      {/* Interactive Calculator */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Interactive Bathroom Layout Checker
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Enter your bathroom dimensions to check which layouts fit and whether clearances meet building codes.
        </p>
        <BathroomCalculator />
      </section>

      <FAQSection faqs={page.faqs} />
      <RelatedTools currentPath="/dimensions/small-bathroom-dimensions/" />
    </div>
  );
}

import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { SeoDiagram } from "@/components/SeoDiagram";
import { BedroomCalculator } from "@/components/calculators/BedroomCalculator";

const page = getPageData("standard-bedroom-size");

export const metadata: Metadata = buildPageMetadata("standard-bedroom-size");

interface RoomType {
  name: string;
  emoji: string;
  badge: string;
  badgeStyle: string;
  cardStyle: string;
  sizeFt: string;
  sizeM: string;
  sqFt: number;
  sqM: number;
  description: string;
  fits: string[];
}

const roomTypes: RoomType[] = [
  {
    name: "Master Bedroom",
    emoji: "👑",
    badge: "Primary Suite",
    badgeStyle: "bg-amber-100 text-amber-800 border-amber-200",
    cardStyle: "border-slate-200 hover:border-amber-300",
    sizeFt: "14 × 16 ft",
    sizeM: "4.27 × 4.88 m",
    sqFt: 224,
    sqM: 20.8,
    description:
      "The primary and most spacious bedroom in a residential home. Accommodates King size furniture, two full-sized nightstands, large dressers, and optional reading chairs or vanity desks.",
    fits: [
      "King or California King bed with large headboard",
      "Two 28″–32″ nightstands",
      "6-drawer or 8-drawer dresser",
      "Accent armchair or reading nook",
      "Direct en-suite bathroom & walk-in closet passage",
    ],
  },
  {
    name: "Medium / Standard Bedroom",
    emoji: "🏠",
    badge: "Most Common",
    badgeStyle: "bg-blue-100 text-blue-800 border-blue-200",
    cardStyle: "border-slate-200 hover:border-blue-300",
    sizeFt: "12 × 12 ft",
    sizeM: "3.66 × 3.66 m",
    sqFt: 144,
    sqM: 13.4,
    description:
      "The typical secondary bedroom found in modern houses and apartments. Perfect for adults, guest suites, or teenagers wanting a Queen bed setup.",
    fits: [
      "Queen size or Full/Double bed",
      "One or two standard nightstands",
      "Standard dresser (48″ wide)",
      "Compact work desk or media console",
    ],
  },
  {
    name: "Small Bedroom / Guest Room",
    emoji: "📦",
    badge: "Compact",
    badgeStyle: "bg-emerald-100 text-emerald-800 border-emerald-200",
    cardStyle: "border-slate-200 hover:border-emerald-300",
    sizeFt: "10 × 10 ft",
    sizeM: "3.05 × 3.05 m",
    sqFt: 100,
    sqM: 9.3,
    description:
      "A compact room conforming to standard building codes. Ideal for guest rooms, home office hybrid setups, nursery spaces, or single adult bedrooms.",
    fits: [
      "Twin, Twin XL, or Full/Double bed",
      "Single 18″–22″ nightstand",
      "Tall chest of drawers (vertical storage)",
      "Compact reach-in closet layout",
    ],
  },
  {
    name: "Kids Bedroom / Shared Room",
    emoji: "🧸",
    badge: "Multi-Functional",
    badgeStyle: "bg-purple-100 text-purple-800 border-purple-200",
    cardStyle: "border-slate-200 hover:border-purple-300",
    sizeFt: "10 × 12 ft",
    sizeM: "3.05 × 3.66 m",
    sqFt: 120,
    sqM: 11.1,
    description:
      "Versatile bedroom dimension designed for children and students. Allows space for sleeping, homework study desks, and dedicated floor area for toy storage.",
    fits: [
      "Twin bed or Twin-over-Twin bunk bed",
      "Study desk with chair & task lamp",
      "Bookshelf or toy cubby shelving",
      "Play rug or activity space",
    ],
  },
];

export default function StandardBedroomSizePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Page Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Architectural Room Standards</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Architectural guidelines for standard master, medium, small, and kids bedroom dimensions. 
          Includes square footage benchmarks in feet and meters, plus an interactive Bed Fit Visualizer.
        </p>
      </header>

      {/* Summary Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Bedroom Dimensions Quick Summary
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Imperial &amp; Metric standards</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Bedroom Type</th>
                <th className="px-5 py-3.5">Dimensions (ft)</th>
                <th className="px-5 py-3.5">Dimensions (m)</th>
                <th className="px-5 py-3.5">Floor Area</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {roomTypes.map((room) => (
                <tr key={room.name} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900 flex items-center gap-2">
                    <span>{room.emoji}</span>
                    <span>{room.name}</span>
                  </td>
                  <td className="px-5 py-3 font-semibold text-blue-600">
                    {room.sizeFt}
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {room.sizeM}
                  </td>
                  <td className="px-5 py-3 text-slate-700 font-medium">
                    {room.sqFt} ft² <span className="text-slate-400 font-normal">({room.sqM} m²)</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Room Cards */}
      <section className="mb-12 space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Room Specifications &amp; Furniture Allowances
        </h2>
        {roomTypes.map((room) => (
          <div
            key={room.name}
            className={`rounded-2xl border bg-white p-6 sm:p-7 shadow-xs transition-all ${room.cardStyle}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{room.emoji}</span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {room.name}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-md border px-2.5 py-0.5 text-2xs font-bold uppercase tracking-wider ${room.badgeStyle}`}>
                  {room.badge}
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {room.sizeFt} ({room.sqFt} sq ft)
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
              {room.description}
            </p>

            <div className="rounded-xl bg-slate-50/80 border border-slate-100 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Standard Furniture Fits
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-700">
                {room.fits.map((fit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{fit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Bed Sizes Reference */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Mattress Dimensions &amp; Minimum Room Sizing
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Clearance benchmark</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Mattress Size</th>
                <th className="px-5 py-3.5">Inches (W × L)</th>
                <th className="px-5 py-3.5">Centimeters (W × L)</th>
                <th className="px-5 py-3.5">Recommended Min. Room</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: "Twin", w: 38, l: 75, minRoom: "7 × 10 ft (70 sq ft)" },
                { name: "Twin XL", w: 38, l: 80, minRoom: "7 × 10 ft (70 sq ft)" },
                { name: "Full / Double", w: 54, l: 75, minRoom: "9 × 10 ft (90 sq ft)" },
                { name: "Queen", w: 60, l: 80, minRoom: "10 × 10 ft (100 sq ft)" },
                { name: "King", w: 76, l: 80, minRoom: "12 × 12 ft (144 sq ft)" },
                { name: "California King", w: 72, l: 84, minRoom: "12 × 12 ft (144 sq ft)" },
              ].map((bed) => (
                <tr key={bed.name} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{bed.name}</td>
                  <td className="px-5 py-3 text-slate-600 font-mono text-xs sm:text-sm">{bed.w}″ × {bed.l}″</td>
                  <td className="px-5 py-3 text-slate-600 font-mono text-xs sm:text-sm">
                    {Math.round(bed.w * 2.54)} × {Math.round(bed.l * 2.54)} cm
                  </td>
                  <td className="px-5 py-3 font-semibold text-blue-700">{bed.minRoom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* SEO Architectural Diagram */}
      <SeoDiagram type="bedroom" />

      {/* Interactive Bed Fit Visualizer Calculator */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Interactive Room Area &amp; Bed Fit Calculator
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Enter custom room dimensions in feet or meters to verify square footage and instantly test mattress clearance.
        </p>
        <BedroomCalculator />
      </section>

      {/* Architectural Clearance Best Practices */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Key Bedroom Clearance Rules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚶</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Walking Path Clearance</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Maintain a minimum of 24 inches (61 cm) of unobstructed walking space around both sides of the bed; 30 to 36 inches is ideal for master suites.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚪</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Door &amp; Wardrobe Clearance</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Leave at least 36 inches (91 cm) in front of hinged wardrobe doors and bedroom entryways to prevent furniture obstruction.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🗄️</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Dresser Pull-Out Space</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Allow 36 inches in front of dressers so you can fully open drawers and comfortably stand in front of them without bumping into the bed frame.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🪟</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Window Placement Rule</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Place the bed on a solid wall whenever possible. Positioning a headboard under low window sills blocks natural light and can create cold drafts.
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={page.faqs} />
      <RelatedTools currentPath="/dimensions/standard-bedroom-size/" />
    </div>
  );
}

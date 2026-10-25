import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { SquareFootageCalculator } from "@/components/calculators/SquareFootageCalculator";

const page = getPageData("room-square-footage");

export const metadata: Metadata = buildPageMetadata("room-square-footage");

const commonRoomSizes = [
  { roomType: "Powder Room / Half Bath", imperial: "4 × 5 ft", sqFt: "20 sq ft", metric: "1.2 × 1.5 m", sqM: "1.8 m²" },
  { roomType: "Full Bathroom", imperial: "5 × 8 ft", sqFt: "40 sq ft", metric: "1.5 × 2.4 m", sqM: "3.7 m²" },
  { roomType: "Small Bedroom / Nursery", imperial: "9 × 10 ft", sqFt: "90 sq ft", metric: "2.7 × 3.0 m", sqM: "8.4 m²" },
  { roomType: "Standard Bedroom", imperial: "10 × 12 ft", sqFt: "120 sq ft", metric: "3.0 × 3.7 m", sqM: "11.1 m²" },
  { roomType: "Master Bedroom", imperial: "14 × 16 ft", sqFt: "224 sq ft", metric: "4.3 × 4.9 m", sqM: "20.8 m²" },
  { roomType: "Living Room (Medium)", imperial: "12 × 18 ft", sqFt: "216 sq ft", metric: "3.7 × 5.5 m", sqM: "20.1 m²" },
  { roomType: "Dining Room (Seats 6-8)", imperial: "12 × 14 ft", sqFt: "168 sq ft", metric: "3.7 × 4.3 m", sqM: "15.6 m²" },
  { roomType: "Kitchen (Medium)", imperial: "10 × 14 ft", sqFt: "140 sq ft", metric: "3.0 × 4.3 m", sqM: "13.0 m²" },
];

export default function RoomSquareFootagePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Area Calculator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Calculate the square footage and square meters of any room. Supports rectangular spaces,
          L-shaped layouts, and bay windows. Includes instant material estimations for flooring, tiles, and paint.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <SquareFootageCalculator />
      </section>

      {/* Quick Reference Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Common Room Sizes & Square Footage Reference
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Standard residential floor areas</span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Room Type</th>
                <th className="px-5 py-3.5">Dimensions (ft)</th>
                <th className="px-5 py-3.5">Area (sq ft)</th>
                <th className="px-5 py-3.5">Dimensions (m)</th>
                <th className="px-5 py-3.5">Area (m²)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {commonRoomSizes.map((row) => (
                <tr key={row.roomType} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-900">{row.roomType}</td>
                  <td className="px-5 py-3.5 text-slate-700">{row.imperial}</td>
                  <td className="px-5 py-3.5 font-mono font-medium text-blue-600">{row.sqFt}</td>
                  <td className="px-5 py-3.5 text-slate-700">{row.metric}</td>
                  <td className="px-5 py-3.5 font-mono text-slate-600">{row.sqM}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Guide Content */}
      <section className="mb-12 prose prose-slate max-w-none">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
          How to Measure and Calculate Square Footage Accurately
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 not-prose mb-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="text-blue-600">1.</span> Rectangular Rooms
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Measure the length and width of the room in feet along the baseboards. Multiply the two numbers together.
              For example, 12 ft × 15 ft = 180 sq ft. For metric, measure in meters to get m² directly.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="text-blue-600">2.</span> L-Shaped & Irregular Rooms
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Break complex shapes down into separate rectangular sections. Measure Section A (length × width) and Section B (length × width),
              then sum the areas together to obtain the total square footage.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="text-blue-600">3.</span> Adding the 10% Waste Factor
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              When ordering materials like hardwood, laminate, vinyl planks, or tile, always add 10% for cutting waste,
              edge trimming, and future repairs (use 15% for diagonal tile or herringbone patterns).
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="text-blue-600">4.</span> Estimating Wall Paint
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Calculate total wall area: (Perimeter of Room) × (Ceiling Height). Subtract doors (~21 sq ft) and windows (~15 sq ft).
              Divide net area by 375 sq ft per gallon to determine required paint cans per coat.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} />

      {/* Internal Linking Engine */}
      <RelatedTools currentPath="/calculator/room-square-footage/" />
    </div>
  );
}

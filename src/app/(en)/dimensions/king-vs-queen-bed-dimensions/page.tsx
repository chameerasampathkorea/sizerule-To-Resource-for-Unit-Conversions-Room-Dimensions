import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { SeoDiagram } from "@/components/SeoDiagram";
import { BedComparisonTool } from "@/components/calculators/BedComparisonTool";

const page = getPageData("king-vs-queen-bed-dimensions");

export const metadata: Metadata = buildPageMetadata("king-vs-queen-bed-dimensions");

const MATTRESS_COMPARISON_TABLE = [
  { name: "Standard King", in: "76″ × 80″", ft: "6.33′ × 6.67′", cm: "193 × 203 cm", sqFt: "42.2 sq ft", minRoom: "12 × 12 ft (144 sq ft)", bestFor: "Couples wanting maximum space & co-sleeping with pets" },
  { name: "California King", in: "72″ × 84″", ft: "6.00′ × 7.00′", cm: "183 × 213 cm", sqFt: "42.0 sq ft", minRoom: "12 × 13 ft (156 sq ft)", bestFor: "Tall sleepers (> 6′2″) and narrower, longer primary bedrooms" },
  { name: "Queen", in: "60″ × 80″", ft: "5.00′ × 6.67′", cm: "152 × 203 cm", sqFt: "33.3 sq ft", minRoom: "10 × 10 ft (100 sq ft)", bestFor: "Average couples & spacious solo sleeping (#1 popular size)" },
  { name: "Full / Double", in: "54″ × 75″", ft: "4.50′ × 6.25′", cm: "137 × 191 cm", sqFt: "28.1 sq ft", minRoom: "9.5 × 10 ft (95 sq ft)", bestFor: "Single adults, teenagers & compact guest bedrooms" },
  { name: "Twin / Single", in: "38″ × 75″", ft: "3.17′ × 6.25′", cm: "97 × 191 cm", sqFt: "19.8 sq ft", minRoom: "8 × 10 ft (80 sq ft)", bestFor: "Children, bunk beds, daybeds & small guest spaces" },
];

export default function KingVsQueenPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>👑 Bedroom Architecture &amp; Mattress Dimensions</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Compare King vs Queen bed dimensions in inches, feet, and centimeters. 
          Use our interactive comparison tool to simulate walkway clearances, examine bedroom room fit, and decide between a King, Cal King, or Queen bed.
        </p>
      </header>

      {/* Interactive Tool */}
      <section className="mb-12">
        <BedComparisonTool />
      </section>

      {/* Architectural Diagram */}
      <SeoDiagram type="mattress" />

      {/* Complete Comparison Chart */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Dimensions Overview</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Standard Mattress Dimensions in Inches, Feet &amp; Centimeters
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">ISPA &amp; Architectural Standards</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-2xs">
                <tr>
                  <th className="px-4 py-3">Bed Size</th>
                  <th className="px-4 py-3">Dimensions (Inches)</th>
                  <th className="px-4 py-3">Metric (CM)</th>
                  <th className="px-4 py-3">Surface Area</th>
                  <th className="px-4 py-3">Min. Bedroom Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {MATTRESS_COMPARISON_TABLE.map((row) => (
                  <tr key={row.name} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 font-bold text-slate-900">{row.name}</td>
                    <td className="px-4 py-3 font-mono text-blue-600 font-semibold">{row.in}</td>
                    <td className="px-4 py-3 font-mono">{row.cm}</td>
                    <td className="px-4 py-3 font-mono">{row.sqFt}</td>
                    <td className="px-4 py-3 font-semibold text-slate-800">{row.minRoom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* In-depth Analysis Section */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          King vs Queen Bed: What is the Real Difference?
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <p>
            When deciding between a King and Queen mattress, the single biggest factor is <strong>width</strong>. 
            A King bed is <strong>76 inches wide</strong>, whereas a Queen bed is <strong>60 inches wide</strong>. 
            Both mattresses share the exact same <strong>80-inch length (6′ 8″)</strong>.
          </p>

          <h3 className="text-base font-bold text-slate-900 pt-2">
            Key Comparison Points:
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li>
              <strong>Sleeping Width per Person:</strong> On a Queen bed, each partner has 30 inches of width (less than a Twin bed). On a King bed, each person enjoys 38 inches of personal space (the equivalent of sleeping on their own Twin XL bed side-by-side).
            </li>
            <li>
              <strong>Minimum Room Size:</strong> A Queen bed requires a minimum 10×10 ft room (100 sq ft) for comfortable movement. A King bed demands at least 12×12 ft (144 sq ft) or 13×13 ft so bedside nightstands and dressers fit without cramping pathways.
            </li>
            <li>
              <strong>Walkway Clearance Standards:</strong> Maintain at least <strong>30 to 36 inches (76 to 91 cm)</strong> of clearance on both sides and at the foot of the bed. If your side clearance drops below 24 inches (61 cm), choose a Queen bed.
            </li>
            <li>
              <strong>Doorway &amp; Stairwell Navigation:</strong> King box springs come split into two halves (Split King foundations) specifically so they can navigate tight 90-degree stairwell landings and 30-to-32-inch residential interior doorways.
            </li>
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} />

      {/* Related Tools */}
      <RelatedTools currentPath="/dimensions/king-vs-queen-bed-dimensions/" />
    </div>
  );
}


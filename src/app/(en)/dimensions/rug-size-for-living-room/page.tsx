import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { SeoDiagram } from "@/components/SeoDiagram";
import { RugVisualizer } from "@/components/calculators/RugVisualizer";

const page = getPageData("rug-size-for-living-room");

export const metadata: Metadata = buildPageMetadata("rug-size-for-living-room");

const STANDARD_RUG_SIZES = [
  { size: "5′ × 8′ (152 × 244 cm)", sqFt: "40 sq ft", room: "Small living rooms (< 150 sq ft)", rule: "All Legs Off: Only coffee table rests on the rug." },
  { size: "8′ × 10′ (244 × 305 cm)", sqFt: "80 sq ft", room: "Average living rooms (150–250 sq ft)", rule: "Front Legs Only: Front feet of sofa & chairs sit 6–8″ on rug." },
  { size: "9′ × 12′ (274 × 366 cm)", sqFt: "108 sq ft", room: "Large open-concept rooms (> 250 sq ft)", rule: "All Legs On: All seating furniture sits fully on the rug." },
  { size: "10′ × 14′ (305 × 427 cm)", sqFt: "140 sq ft", room: "Great rooms & large sectionals", rule: "All Legs On with expansive perimeter border." },
];

export default function LivingRoomRugSizePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🛋️ Interior Design Dimension Guide</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Learn how to choose the right area rug size for your living room. 
          Discover the 3 golden placement rules (All-Legs-On, Front-Legs-Only, All-Legs-Off) and test your sofa dimensions with our interactive visualizer.
        </p>
      </header>

      {/* Interactive Visualizer */}
      <section className="mb-12">
        <RugVisualizer />
      </section>

      {/* Architectural Diagram */}
      <SeoDiagram type="rug" />

      {/* Standard Rug Sizes Chart */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Sizing Guidelines</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Standard Living Room Rug Dimensions &amp; Layout Styles
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Design Standards</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {STANDARD_RUG_SIZES.map((r) => (
            <div
              key={r.size}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-slate-900">
                  {r.size}
                </span>
                <span className="text-2xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                  {r.sqFt}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Ideal Room:</strong> {r.room}
              </p>
              <p className="text-2xs text-slate-500 mt-1">
                {r.rule}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interior Designer Rules of Thumb */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Interior Designer Rules for Living Room Rugs
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <p>
            An area rug is the anchor of a living room. Choosing a rug that is too small (often called a "postage stamp rug") visually fragments the room and makes the entire space feel constricted.
          </p>

          <h3 className="text-base font-bold text-slate-900 pt-2">
            The 4 Essential Rug Placement Rules:
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-slate-700">
            <li>
              <strong>The 6″ to 8″ Overhang Rule:</strong> The rug should extend past the left and right sides of your sofa by at least 6 to 8 inches (15 to 20 cm) so the seating looks grounded rather than squeezed.
            </li>
            <li>
              <strong>The 18-Inch Wall Border Rule:</strong> Leave 14 to 24 inches (35 to 60 cm) of bare flooring visible between the perimeter of the rug and the walls. In smaller rooms or apartments, a 10-to-12-inch border is acceptable.
            </li>
            <li>
              <strong>The Front-Legs-On Standard:</strong> When using an 8×10 rug with a standard 84-inch sofa, place the front legs 6 to 8 inches onto the rug, and let the back legs sit on the bare floor.
            </li>
            <li>
              <strong>Coffee Table Clearance:</strong> Maintain 14 to 18 inches (35 to 45 cm) between the front edge of the sofa cushions and the coffee table.
            </li>
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} />

      {/* Related Tools */}
      <RelatedTools currentPath="/dimensions/rug-size-for-living-room/" />
    </div>
  );
}


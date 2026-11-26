import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("dimensions");

export const metadata: Metadata = buildPageMetadata("dimensions");

const dimensionTools: ToolItem[] = [
  {
    href: "/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Standard Bedroom Sizes Guide",
    desc: "Master (14×16 ft), medium (12×12 ft), small (10×10 ft), and kids room dimensions. Includes interactive bed fit visualizer for King, Queen, and Full beds.",
    tag: "Bedroom",
    stats: "Master: 224 sq ft | Medium: 144 sq ft",
  },
  {
    href: "/dimensions/rug-size-for-living-room/",
    icon: "🛋️",
    title: "Living Room Rug Size Guide",
    desc: "Placement rules for 5×8, 8×10, and 9×12 ft area rugs. Interactive sofa-to-rug visualizer and bare floor perimeter clearances.",
    tag: "Living Room",
    stats: "Rules: 6″–8″ sofa overhang | 18″ bare floor",
  },
  {
    href: "/dimensions/king-vs-queen-bed-dimensions/",
    icon: "👑",
    title: "King vs Queen Bed Dimensions",
    desc: "Complete mattress comparison (King, Cal King, Queen, Full, Twin) in inches, feet, cm, and room fit clearances.",
    tag: "Mattress Guide",
    stats: "Difference: King is 16″ wider than Queen",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Small Bathroom Dimensions & Clearances",
    desc: "Layout guidelines for half baths (powder rooms), 3/4 baths, and full master baths. Interactive clearance checker for toilet, sink, and walk-in shower.",
    tag: "Bathroom",
    stats: "Toilet clearance: 15″ side / 21″ front",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Kitchen Counter & Cabinet Height Guide",
    desc: "Standard 36-inch countertop height, kitchen island levels, and 18-inch upper cabinet backsplash gaps. Includes the ergonomic kitchen work triangle calculator.",
    tag: "Kitchen",
    stats: "Base: 36″ | Island: 36″–42″ | Upper: 54″",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Bedroom TV Size & Viewing Distance Guide",
    desc: "Calculate the ideal TV screen diagonal based on viewing distance using SMPTE 30° and THX standards, plus optimal 42-inch seated eye-level mounting heights.",
    tag: "Living & Media",
    stats: "Ideal ratio: Distance (in) ÷ 1.6",
  },
  {
    href: "/dimensions/dining-table-height/",
    icon: "🍽️",
    title: "Dining Table Height & Seating Capacity",
    desc: "Standard dining height (28–30 in) vs counter-height (34–36 in) and bar-height (40–42 in) tables. Calculator for seating capacity and room clearance.",
    tag: "Dining",
    stats: "Chair clearance: 36″ pull-out perimeter",
  },
];

export default function DimensionsHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>📏</span>
            <span>Room Dimensions &amp; Clearance Standards</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Detailed architectural size standards, clearance guidelines, and interactive space calculators for bedrooms, bathrooms, kitchens, TVs, and dining rooms. Compliant with IRC codes and NKBA design standards.
          </p>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={dimensionTools}
          searchPlaceholder="Search dimension guides (bedroom, bathroom, kitchen, dining, TV)..."
          actionText="View Guide"
        />

        {/* Quick Clearance Reference Summary */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Key Architectural Clearances at a Glance
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Essential minimum clearance dimensions every homeowner and remodel contractor should maintain.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Main Walkways
              </span>
              <p className="text-xl font-bold text-slate-900">36″ (91 cm)</p>
              <p className="mt-1 text-xs text-slate-500">
                Minimum hallway and primary traffic pathway between furniture and walls.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Bed Perimeter
              </span>
              <p className="text-xl font-bold text-slate-900">24″–30″ (61–76 cm)</p>
              <p className="mt-1 text-xs text-slate-500">
                Comfortable walking space on both sides and foot of King, Queen, or Full beds.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Dining Chair Pushback
              </span>
              <p className="text-xl font-bold text-slate-900">36″ (91 cm)</p>
              <p className="mt-1 text-xs text-slate-500">
                Perimeter clearance from dining table edge to wall for pulling out chairs.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Toilet Front Clearance
              </span>
              <p className="text-xl font-bold text-slate-900">21″–30″ (53–76 cm)</p>
              <p className="mt-1 text-xs text-slate-500">
                IRC code requires min 21″ in front of toilet bowl; NKBA recommends 24″–30″.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Kitchen Backsplash
              </span>
              <p className="text-xl font-bold text-slate-900">18″ (46 cm)</p>
              <p className="mt-1 text-xs text-slate-500">
                Vertical gap between finished countertop and bottom of upper wall cabinets.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Seated TV Eye Level
              </span>
              <p className="text-xl font-bold text-slate-900">40″–42″ (105 cm)</p>
              <p className="mt-1 text-xs text-slate-500">
                Optimal center of screen mounting height from floor for comfortable viewing.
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

import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { MmToInchesCalculator } from "@/components/converters/MmToInchesCalculator";

const page = getPageData("mm-to-inches");

export const metadata: Metadata = buildPageMetadata("mm-to-inches");

const HARDWARE_BENCHMARKS = [
  { mm: 3, desc: "3 mm (~1/8″): Glass reveal & cabinet reveal gap" },
  { mm: 5, desc: "5 mm (~3/16″): System 32 shelf pin hole diameter" },
  { mm: 10, desc: "10 mm (~3/8″): Backer board & thinset tile layer" },
  { mm: 12, desc: "12 mm (~1/2″): Half-inch nominal lumber / tile thickness" },
  { mm: 18, desc: "18 mm (~0.71″): Standard European cabinet carcass board" },
  { mm: 19, desc: "19 mm (~3/4″): Standard US 3/4″ cabinet-grade plywood" },
  { mm: 25.4, desc: "25.4 mm (1″ exact): Standard 1-inch benchmark" },
  { mm: 35, desc: "35 mm (~1 3/8″): European concealed hinge cup bore hole" },
  { mm: 50, desc: "50 mm (~2″): Framing lumber nominal thickness (2x4)" },
  { mm: 100, desc: "100 mm (~4″): Standard 4×4 tile width / 4-inch baseboard" },
  { mm: 150, desc: "150 mm (~6″): Standard 6-inch tile / ducting diameter" },
  { mm: 300, desc: "300 mm (~11.81″): Standard 12-inch wall cabinet depth" },
  { mm: 600, desc: "600 mm (~23.62″): Standard European 60cm appliance / base depth" },
  { mm: 1000, desc: "1000 mm (~39.37″): Exactly 1 meter / 3.28 feet" },
];

function formatFractional(inches: number): string {
  if (isNaN(inches) || inches < 0) return "";
  const whole = Math.floor(inches);
  const remainder = inches - whole;
  const sixteenths = Math.round(remainder * 16);
  if (sixteenths === 0) return whole > 0 ? `${whole}″` : "0″";
  if (sixteenths === 16) return `${whole + 1}″`;

  let num = sixteenths;
  let den = 16;
  while (num % 2 === 0 && den % 2 === 0) {
    num /= 2;
    den /= 2;
  }
  return whole > 0 ? `${whole} ${num}/${den}″` : `${num}/${den}″`;
}

// Generate stepped 1 to 1000 mm table
const TABLE_VALUES = [
  ...Array.from({ length: 50 }, (_, i) => i + 1), // 1 to 50
  ...Array.from({ length: 15 }, (_, i) => 50 + (i + 1) * 10), // 60, 70, ..., 200
  ...Array.from({ length: 16 }, (_, i) => 200 + (i + 1) * 50), // 250, 300, ..., 1000
];

export default function MmToInchesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      {/* Header */}
      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🔬 Precision Metric to Fractional Inches</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Instantly convert millimeters (mm) to decimal and fractional inches (1/16, 1/32, 1/64). 
          Engineered for cabinetry, woodworking, tile thickness, and European hardware installation.
        </p>
      </header>

      {/* Calculator */}
      <section className="mb-12">
        <MmToInchesCalculator />
      </section>

      {/* Cabinetry & Hardware Presets */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Hardware Standards</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Common Woodworking, Hardware &amp; Tile Benchmarks
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Industry Specifications</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HARDWARE_BENCHMARKS.map((h) => (
            <div
              key={h.mm}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {h.mm} mm
                </span>
                <span className="text-xs font-mono font-bold text-slate-900">
                  {(h.mm / 25.4).toFixed(3)}″
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {h.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Formula & Woodworking fractions */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          How to Convert Millimeters to Inches &amp; Fractions
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
            <span className="font-bold text-blue-600">Formula:</span> Inches = Millimeters ÷ 25.4
          </div>
          <p>
            One inch is officially defined as exactly <strong>25.4 millimeters</strong>. 
            To convert mm to inches, divide your millimeter measurement by 25.4.
          </p>
          <p className="font-semibold text-slate-900">
            Converting to 1/16″ carpentry fractions:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
            <li>Divide mm by 25.4 to get decimal inches: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">35 mm ÷ 25.4 = 1.37795″</code></li>
            <li>Take the decimal remainder: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">0.37795</code></li>
            <li>Multiply by 16: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">0.37795 × 16 = 6.047 → 6/16</code></li>
            <li>Simplify fraction: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">6/16 = 3/8″</code></li>
            <li>Final result: <strong>35 mm = 1 3/8″ (approx.)</strong></li>
          </ol>
        </div>
      </section>

      {/* Pre-rendered 1 to 1000 mm Table */}
      <section className="mb-12">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Millimeters to Inches Conversion Table (1 to 1000 mm)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Pre-rendered HTML conversion table with both decimal and fractional inches.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="max-h-96 overflow-y-auto overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-2xs z-10">
                <tr>
                  <th className="px-4 py-3">Millimeters (mm)</th>
                  <th className="px-4 py-3">Decimal Inches</th>
                  <th className="px-4 py-3">Fractional Inches (1/16″)</th>
                  <th className="px-4 py-3">Feet &amp; Inches</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-mono">
                {TABLE_VALUES.map((mmVal) => {
                  const decIn = mmVal / 25.4;
                  const frac = formatFractional(decIn);
                  const ft = Math.floor(decIn / 12);
                  const remIn = decIn % 12;
                  return (
                    <tr key={mmVal} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-2 font-bold text-slate-900">{mmVal} mm</td>
                      <td className="px-4 py-2 text-blue-600">{decIn.toFixed(4)}″</td>
                      <td className="px-4 py-2 text-slate-800">{frac}</td>
                      <td className="px-4 py-2 text-slate-500">
                        {ft > 0 ? `${ft}′ ${remIn.toFixed(1)}″` : `${remIn.toFixed(2)}″`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} />

      {/* Related Tools */}
      <RelatedTools currentPath="/converter/mm-to-inches/" />
    </div>
  );
}


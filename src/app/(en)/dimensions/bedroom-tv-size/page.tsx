import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { TvSizeCalculator } from "@/components/calculators/TvSizeCalculator";
import { SeoDiagram } from "@/components/SeoDiagram";

const page = getPageData("bedroom-tv-size");

export const metadata: Metadata = buildPageMetadata("bedroom-tv-size");

const tvGuide = [
  { roomSize: "8 × 8 ft", viewDist: "5–6 ft", idealTv: "32–40″", resolution: "1080p/4K" },
  { roomSize: "10 × 10 ft", viewDist: "6–7 ft", idealTv: "40–43″", resolution: "4K" },
  { roomSize: "10 × 12 ft", viewDist: "7–8 ft", idealTv: "43–50″", resolution: "4K" },
  { roomSize: "12 × 12 ft", viewDist: "8–9 ft", idealTv: "50–55″", resolution: "4K" },
  { roomSize: "12 × 14 ft", viewDist: "9–10 ft", idealTv: "55–65″", resolution: "4K" },
  { roomSize: "14 × 16 ft+", viewDist: "10–12 ft", idealTv: "65–75″", resolution: "4K" },
];

export default function BedroomTvSizePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📺 TV Sizing Guide</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Find the perfect TV size for your bedroom based on viewing distance, room dimensions, and screen resolution.
          Use our interactive calculator below for personalized recommendations.
        </p>
      </header>

      {/* Quick Reference Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            TV Size by Bedroom Size — Quick Reference
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">SMPTE 30° standard</span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Bedroom Size</th>
                <th className="px-5 py-3.5">Viewing Distance</th>
                <th className="px-5 py-3.5">Ideal TV Size</th>
                <th className="px-5 py-3.5">Recommended Res.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tvGuide.map((row) => (
                <tr key={row.roomSize} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{row.roomSize}</td>
                  <td className="px-5 py-3 text-slate-600">{row.viewDist}</td>
                  <td className="px-5 py-3 font-semibold text-blue-600">{row.idealTv}</td>
                  <td className="px-5 py-3 text-slate-600">{row.resolution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Guide Content */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          How to Choose the Right TV Size for Your Bedroom
        </h2>
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-2">📐 The Viewing Distance Formula</h3>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm mb-3">
              <span className="font-bold text-blue-600">SMPTE 30°:</span> TV Size (inches) = Viewing Distance (inches) ÷ 1.6
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The SMPTE (Society of Motion Picture and Television Engineers) recommends a 30° viewing angle for the optimal cinematic experience.
              Divide your viewing distance in inches by 1.6 to get the ideal screen diagonal.
              For a more immersive experience, THX suggests dividing by 1.2 (for the maximum) and 2.5 (for the minimum).
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-2">📏 Optimal Mounting Height for Bedrooms</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              Unlike living rooms where you sit upright, bedroom TVs are often watched from a reclined position.
              The center of the screen should align with your eye level when propped up in bed:
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <p className="font-bold text-sm text-slate-900">Standard Bed</p>
                <p className="text-blue-600 font-extrabold text-lg">40–44″</p>
                <p className="text-xs text-slate-500">Center of TV from floor</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <p className="font-bold text-sm text-slate-900">High-Platform Bed</p>
                <p className="text-blue-600 font-extrabold text-lg">44–48″</p>
                <p className="text-xs text-slate-500">Center of TV from floor</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <p className="font-bold text-sm text-slate-900">Low/Futon Bed</p>
                <p className="text-blue-600 font-extrabold text-lg">36–40″</p>
                <p className="text-xs text-slate-500">Center of TV from floor</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-2">🖥️ Resolution & Viewing Distance</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-3">
              Higher resolution TVs allow closer viewing without visible pixels:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-emerald-50/60 border border-emerald-200/60 p-4">
                <p className="font-bold text-sm text-slate-900">4K UHD (3840 × 2160)</p>
                <p className="text-xs text-slate-600 mt-1">
                  Minimum distance: <strong>1× the screen diagonal</strong>.
                  You can sit much closer without seeing individual pixels.
                </p>
              </div>
              <div className="rounded-xl bg-amber-50/60 border border-amber-200/60 p-4">
                <p className="font-bold text-sm text-slate-900">1080p Full HD (1920 × 1080)</p>
                <p className="text-xs text-slate-600 mt-1">
                  Minimum distance: <strong>1.5× the screen diagonal</strong>.
                  Sitting too close reveals a screen-door effect on larger panels.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Diagram */}
      <SeoDiagram type="tv-size" />

      {/* Interactive Calculator */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Interactive TV Size Calculator
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Enter your viewing distance to get a personalized TV size recommendation with mounting height.
        </p>
        <TvSizeCalculator />
      </section>

      <FAQSection faqs={page.faqs} />
      <RelatedTools currentPath="/dimensions/bedroom-tv-size/" />
    </div>
  );
}

import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("de-converter");

export const metadata: Metadata = buildPageMetadata("de-converter");

const converterTools: ToolItem[] = [
  {
    href: "/de/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM in Zoll (Inches) Umrechnen",
    desc: "Zentimeter präzise in Zoll umrechnen mit echten Holzwerker-Brüchen (1/2, 1/4, 1/8, 1/16) und vollständiger Tabelle von 1 bis 200 cm.",
    tag: "Sehr Beliebt",
    stats: "Formel: Zoll = cm ÷ 2,54",
  },
  {
    href: "/de/converter/cm-to-feet/",
    icon: "📐",
    title: "CM in Fuß & Zoll",
    desc: "Zentimeter blitzschnell in Fuß (Feet) und Rest-Zoll umrechnen mit Körpergrößen- und Raumhöhen-Presets (150 bis 300 cm).",
    tag: "Raumhöhen",
    stats: "Formel: Fuß = cm ÷ 30,48",
  },
  {
    href: "/de/converter/inches-to-feet/",
    icon: "📏",
    title: "Zoll in Fuß",
    desc: "Zoll (Inches) in Dezimalfuß und Fuß mit Rest-Zoll umrechnen inklusive Schnellübersicht von 1 bis 200 Zoll.",
    tag: "Schnell",
    stats: "Formel: Fuß = Zoll ÷ 12",
  },
  {
    href: "/converter/meters-to-feet/",
    icon: "⚡",
    title: "Meter in Fuß & Zoll",
    desc: "Instant Meter-in-Fuß-Rechner mit vorgerenderter Tabelle von 1 bis 100 Meter und Deckenhöhen (2,4m, 2,7m, 3m).",
    tag: "Architektur",
    stats: "Formel: Fuß = Meter × 3,28084",
  },
  {
    href: "/converter/mm-to-inches/",
    icon: "🔬",
    title: "Millimeter in Zoll",
    desc: "Millimeter in Dezimalzoll und Zoll-Brüche (1/16, 1/32, 1/64) für Beschläge, Scharniere und Holzstärken.",
    tag: "Beschläge",
    stats: "Formel: Zoll = mm ÷ 25,4",
  },
];

export default function GermanConvertersHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>📐</span>
            <span>Einheitenrechner für Längen & Maße</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Mathematisch exakte Einheitenumrechner für Holzbearbeitung, Architektur, Innenausbau und Bauplanung.
            Rechnen Sie mühelos zwischen metrischen Maßen (cm, mm, m) und dem angloamerikanischen Maßsystem (Zoll, Fuß) um.
          </p>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={converterTools}
          searchPlaceholder="Rechner suchen (z. B. Zoll, Fuß, Zentimeter, Brüche)..."
          actionText="Rechner öffnen"
          allLabel="Alle Einheitenrechner"
          emptyStateText="Kein passender Rechner gefunden."
        />

        {/* Educational Reference Table */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Mathematische Standard-Umrechnungsformeln
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Offizielle internationale Umrechnungsfaktoren gemäß DIN und ISO-Normen.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-2xs">
                <tr>
                  <th className="px-4 py-3">Umrechnung</th>
                  <th className="px-4 py-3">Mathematische Formel</th>
                  <th className="px-4 py-3">Beispiel</th>
                  <th className="px-4 py-3">Häufige Anwendung</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Zoll in Fuß</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Fuß = Zoll ÷ 12</td>
                  <td className="px-4 py-3">36 Zoll = 3,0 ft (3′ 0″)</td>
                  <td className="px-4 py-3">Küchenkorpusse & Arbeitsplatten</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">CM in Fuß</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Fuß = CM ÷ 30,48</td>
                  <td className="px-4 py-3">180 cm = 5,91 ft (5′ 11″)</td>
                  <td className="px-4 py-3">Körpergröße & lichte Durchgangshöhe</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">CM in Zoll</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Zoll = CM ÷ 2,54</td>
                  <td className="px-4 py-3">25,4 cm = 10,0 Zoll</td>
                  <td className="px-4 py-3">Möbelbau, Bildschirme, Werkzeug</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Meter in Fuß</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Fuß = Meter × 3,28084</td>
                  <td className="px-4 py-3">2,4 m = 7,87 ft (7′ 10,5″)</td>
                  <td className="px-4 py-3">Raum- und Deckenhöhen</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <FAQSection faqs={page.faqs} locale="de" />
      </main>
    </>
  );
}


import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { CmToFeetCalculator } from "@/components/converters/CmToFeetCalculator";

const page = getPageData("de-cm-to-feet");

export const metadata: Metadata = buildPageMetadata("de-cm-to-feet");

const ALTURAS_POPULARES = [
  { cm: 60, desc: "60 cm in Fuß: Standardtiefe von Küchenarbeitsplatten (1′ 11,6″)" },
  { cm: 90, desc: "90 cm in Fuß: Ergonomische Standardhöhe für Küchenarbeitsplatten (2′ 11,4″)" },
  { cm: 150, desc: "150 cm in Fuß: Kompakte Badewannenlänge / 4′ 11″" },
  { cm: 160, desc: "160 cm in Fuß: Typische Körpergröße (Damen) / 5′ 3″" },
  { cm: 165, desc: "165 cm in Fuß: Internationale Durchschnittsgröße / 5′ 5″" },
  { cm: 170, desc: "170 cm in Fuß: Häufige Richtgröße / 5′ 7″" },
  { cm: 175, desc: "175 cm in Fuß: Durchschnittliche Körpergröße (Herren) / 5′ 9″" },
  { cm: 180, desc: "180 cm in Fuß: Große Richtgröße / 5′ 11″ (knapp 6 Fuß)" },
  { cm: 185, desc: "185 cm in Fuß: Überdurchschnittlich groß / 6′ 1″" },
  { cm: 190, desc: "190 cm in Fuß: Sportlergröße / 6′ 3″" },
  { cm: 200, desc: "200 cm in Fuß: Standard-Matratzenlänge / Türdurchgang (6′ 6,7″)" },
  { cm: 213, desc: "213 cm in Fuß: US-Standard-Türhöhe (exakt 7 Fuß)" },
  { cm: 240, desc: "240 cm in Fuß: Standard-Deckenhöhe in Neubauwohnungen (7′ 10,5″ / ~8 ft)" },
  { cm: 280, desc: "280 cm in Fuß: Großzügige Altbau-Deckenhöhe / 9′ 2,2″" },
];

function generateTable() {
  const rows = [];
  for (let i = 1; i <= 300; i++) {
    const totalInches = i / 2.54;
    const decimalFeet = (i / 30.48).toFixed(4);
    const wholeFeet = Math.floor(totalInches / 12);
    const remainingInches = totalInches % 12;
    rows.push({
      cm: i,
      decimalFeet,
      feetInches: `${wholeFeet}′ ${remainingInches.toFixed(2)}″`,
    });
  }
  return rows;
}

const fullTableRows = generateTable();

export default function GermanCmToFeetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Metrisch-Imperiale Längenumrechnung</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Rechnen Sie Zentimeter (cm) in Dezimalfuß (ft) sowie Fuß und Rest-Zoll (Feet &amp; Inches) mit maximaler Genauigkeit um.
          Inklusive Körpergrößen-Richtwerten und vollständiger Tabelle von 1 bis 300 cm.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <CmToFeetCalculator locale="de" />
      </section>

      {/* Gängige Höhen & Maße */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Häufige Höhen</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Zentimeter in Fuß umrechnen (Häufige Körper- &amp; Deckenhöhen)
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Beliebte Umrechnungen</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ALTURAS_POPULARES.map((item) => (
            <div
              key={item.cm}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {item.cm} cm in Fuß
                </span>
                <span className="text-xs font-mono font-semibold text-slate-600">
                  {(item.cm / 30.48).toFixed(2)} ft
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Formel und Rechenweg */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Wie rechnet man Zentimeter in Fuß und Zoll um?
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
            <span className="font-bold text-blue-600">Formel:</span> Fuß = Zentimeter ÷ 30,48
          </div>
          <p>
            Ein internationaler Fuß (Foot) entspricht exakt <strong>30,48 Zentimetern</strong> (oder 12 Zoll).
            Um Zentimeter in Dezimalfuß umzurechnen, dividieren Sie die Zentimeterzahl einfach durch 30,48.
          </p>
          <p className="font-semibold text-slate-900">
            Schritt-für-Schritt-Anleitung: 180 cm in Fuß und Zoll umrechnen:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
            <li>cm in Gesamtzoll umrechnen: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">180 ÷ 2,54 = 70,866 Zoll</code></li>
            <li>Volle Fuß berechnen: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">70,866 ÷ 12 = 5 volle Fuß (60 Zoll)</code></li>
            <li>Rest-Zoll ermitteln: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">70,866 - 60 = 10,87 Zoll</code></li>
            <li>Endergebnis: <strong>180 cm = 5′ 10,87″ (oder ca. 5,91 Fuß)</strong></li>
          </ol>
        </div>
      </section>

      {/* Pre-rendered Table 1 to 300 cm */}
      <section className="mb-12">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Umrechnungstabelle von CM in Fuß &amp; Zoll (1 bis 300 cm)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Vollständig vorgerenderte Referenztabelle für Bauplanung, Architektur und Modellbau.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="max-h-96 overflow-y-auto overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-2xs z-10">
                <tr>
                  <th className="px-4 py-3">Zentimeter (cm)</th>
                  <th className="px-4 py-3">Dezimalfuß (ft)</th>
                  <th className="px-4 py-3">Fuß und Zoll (ft &amp; in)</th>
                  <th className="px-4 py-3">Gesamtzoll (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-mono">
                {fullTableRows.map((row) => (
                  <tr key={row.cm} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-2 font-bold text-slate-900">{row.cm} cm</td>
                    <td className="px-4 py-2 text-blue-600">{row.decimalFeet} ft</td>
                    <td className="px-4 py-2 text-slate-800">{row.feetInches}</td>
                    <td className="px-4 py-2 text-slate-500">{(row.cm / 2.54).toFixed(2)}″</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} locale="de" />

      {/* Related Tools */}
      <RelatedTools currentPath="/de/converter/cm-to-feet/" locale="de" />
    </div>
  );
}


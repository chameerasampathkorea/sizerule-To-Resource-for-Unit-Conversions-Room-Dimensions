import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import {
  InchesToFeetCalculator,
  FeetToInchesCalculator,
} from "@/components/converters/InchesToFeetCalculator";

const page = getPageData("de-inches-to-feet");

export const metadata: Metadata = buildPageMetadata("de-inches-to-feet");

const ZOLL_BENCHMARKS = [
  { in: 1, desc: "1 Zoll = 0,0833 Fuß (1/12 Fuß / 2,54 cm)" },
  { in: 2, desc: "2 Zoll = 0,1667 Fuß (1/6 Fuß / 5,08 cm)" },
  { in: 12, desc: "12 Zoll = Exakt 1 Fuß (1′ 0″ / 30,48 cm)" },
  { in: 24, desc: "24 Zoll = Exakt 2 Fuß (2′ 0″ / 60,96 cm)" },
  { in: 36, desc: "36 Zoll = Exakt 3 Fuß (3′ 0″ / 1 Yard / 91,44 cm)" },
  { in: 48, desc: "48 Zoll = Exakt 4 Fuß (4′ 0″ / 121,92 cm)" },
  { in: 60, desc: "60 Zoll = Exakt 5 Fuß (5′ 0″ / Queen-Bett-Breite)" },
  { in: 72, desc: "72 Zoll = Exakt 6 Fuß (6′ 0″ / 182,88 cm)" },
  { in: 76, desc: "76 Zoll = 6,33 Fuß (6′ 4″ / King-Bett-Breite)" },
  { in: 80, desc: "80 Zoll = 6,67 Fuß (6′ 8″ / Standard-Matratzenlänge)" },
  { in: 84, desc: "84 Zoll = Exakt 7 Fuß (7′ 0″ / US-Standard-Türhöhe)" },
  { in: 96, desc: "96 Zoll = Exakt 8 Fuß (8′ 0″ / Standard-Deckenhöhe)" },
  { in: 100, desc: "100 Zoll = 8,33 Fuß (8′ 4″ / 254 cm)" },
  { in: 108, desc: "108 Zoll = Exakt 9 Fuß (9′ 0″ / Großzügige Raumhöhe)" },
];

function generateInchesTable() {
  const rows = [];
  for (let i = 1; i <= 200; i++) {
    const totalFeet = i / 12;
    const wholeFeet = Math.floor(i / 12);
    const remInches = i % 12;
    rows.push({
      inches: i,
      decimal: totalFeet.toFixed(4),
      feetInches: `${wholeFeet}′ ${remInches}″`,
      cm: (i * 2.54).toFixed(2),
    });
  }
  return rows;
}

const tableRows = generateInchesTable();

export default function GermanInchesToFeetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📏 Imperialer Einheitenrechner</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Rechnen Sie Zoll (Inches) blitzschnell in Dezimalfuß und Fuß mit Rest-Zoll (Feet &amp; Inches) um.
          Inklusive praktischer Schnellübersicht für gängige Maße und vollständiger Tabelle von 1 bis 200 Zoll.
        </p>
      </header>

      {/* Calculators */}
      <section className="mb-12 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3">
            Zoll in Fuß umrechnen
          </h2>
          <InchesToFeetCalculator locale="de" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3">
            Umgekehrter Rechner: Fuß und Zoll in Zoll
          </h2>
          <FeetToInchesCalculator locale="de" />
        </div>
      </section>

      {/* Beliebte Zoll-Werte */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Häufige Maße</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Zoll in Fuß (Gängige Richtwerte)
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Schnellreferenz</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ZOLL_BENCHMARKS.map((item) => (
            <div
              key={item.in}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {item.in} Zoll
                </span>
                <span className="text-xs font-mono font-bold text-slate-900">
                  {(item.in / 12).toFixed(2)} ft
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
          Wie rechnet man Zoll in Fuß um?
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
            <span className="font-bold text-blue-600">Formel:</span> Fuß = Zoll ÷ 12
          </div>
          <p>
            Ein Fuß besteht aus exakt <strong>12 Zoll</strong>. Um eine beliebige Anzahl von Zoll in Dezimalfuß umzurechnen, teilen Sie den Wert einfach durch 12.
          </p>
          <p className="font-semibold text-slate-900">
            Ergebnis in Fuß und Rest-Zoll (Feet &amp; Inches) angeben:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
            <li>Teilen Sie die Gesamtzoll durch 12: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">75 ÷ 12 = 6 Rest 3</code></li>
            <li>Der ganzzahlige Anteil (6) entspricht den <strong>Fuß</strong>.</li>
            <li>Der verbleibende Rest (3) entspricht den <strong>Rest-Zoll</strong>.</li>
            <li>Endergebnis: <strong>75 Zoll = 6 Fuß und 3 Zoll (6′ 3″ oder 6,25 ft)</strong></li>
          </ol>
        </div>
      </section>

      {/* Pre-rendered Table 1 to 200 in */}
      <section className="mb-12">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Umrechnungstabelle von Zoll in Fuß (1 bis 200 Zoll)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Vollständig vorgerenderte Tabelle für schnelle Werkstattkontrollen, Maßstabsumrechnungen und Importmaße.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="max-h-96 overflow-y-auto overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-2xs z-10">
                <tr>
                  <th className="px-4 py-3">Zoll (in)</th>
                  <th className="px-4 py-3">Dezimalfuß (ft)</th>
                  <th className="px-4 py-3">Fuß &amp; Zoll (ft &amp; in)</th>
                  <th className="px-4 py-3">Zentimeter (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-mono">
                {tableRows.map((row) => (
                  <tr key={row.inches} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-2 font-bold text-slate-900">{row.inches}″</td>
                    <td className="px-4 py-2 text-blue-600">{row.decimal} ft</td>
                    <td className="px-4 py-2 text-slate-800">{row.feetInches}</td>
                    <td className="px-4 py-2 text-slate-500">{row.cm} cm</td>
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
      <RelatedTools currentPath="/de/converter/inches-to-feet/" locale="de" />
    </div>
  );
}


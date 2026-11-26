import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { CmToInchesCalculator } from "@/components/converters/CmToInchesCalculator";

const page = getPageData("de-cm-to-inches");

export const metadata: Metadata = buildPageMetadata("de-cm-to-inches");

const CM_BENCHMARKS = [
  { cm: 2.54, desc: "2,54 cm = Exakt 1 ganzes Zoll (1″ / 1 Inch)" },
  { cm: 5, desc: "5 cm = 1,97″ (ca. 2 Zoll)" },
  { cm: 10, desc: "10 cm = 3,94″ (ca. 4 Zoll)" },
  { cm: 15, desc: "15 cm = 5,91″ (ca. 6 Zoll)" },
  { cm: 20, desc: "20 cm = 7,87″ (knapp 8 Zoll)" },
  { cm: 30, desc: "30 cm = 11,81″ (ca. 1 Fuß / 30-cm-Lineal)" },
  { cm: 50, desc: "50 cm = 19,69″ (knapp 20 Zoll)" },
  { cm: 80, desc: "80 cm = 31,50″ (Standardbreite einer Innentür)" },
  { cm: 100, desc: "100 cm = 39,37″ (1 Meter exakt / ~39 3/8″)" },
  { cm: 120, desc: "120 cm = 47,24″ (~47 1/4″ / Standard-Schreibtisch)" },
  { cm: 150, desc: "150 cm = 59,06″ (~59 1/16″ / Standard-Badewanne)" },
  { cm: 200, desc: "200 cm = 78,74″ (~78 3/4″ / Standard-Bettlänge)" },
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

function generateCmTable() {
  const rows = [];
  for (let i = 1; i <= 200; i++) {
    const inches = i / 2.54;
    rows.push({
      cm: i,
      decimal: inches.toFixed(4),
      fraction: formatFractional(inches),
    });
  }
  return rows;
}

const tableRows = generateCmTable();

export default function GermanCmToInchesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🔄 Metrischer Einheitenrechner für Zoll</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Rechnen Sie Zentimeter präzise in Dezimalzoll und handwerkliche Zoll-Brüche (1/2, 1/4, 1/8, 1/16) um.
          Ideal für Schreinerei, Heimwerker, Bildschirmdiagonalen und Modellbau.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <CmToInchesCalculator locale="de" />
      </section>

      {/* Beliebte Richtwerte */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Häufige Maße</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Zentimeter in Zoll Umrechnen (Gängige Richtwerte)
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Schnellreferenz</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CM_BENCHMARKS.map((item) => (
            <div
              key={item.cm}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {item.cm} cm
                </span>
                <span className="text-xs font-mono font-bold text-slate-900">
                  {(item.cm / 2.54).toFixed(2)}″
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
          Wie rechnet man Zentimeter in Zoll um?
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
            <span className="font-bold text-blue-600">Formel:</span> Zoll = Zentimeter ÷ 2,54
          </div>
          <p>
            Ein internationales Zoll (Inch) ist per Definition exakt <strong>2,54 Zentimeter</strong> lang.
            Um cm in Zoll umzurechnen, teilen Sie den Wert durch 2,54 (oder multiplizieren mit 0,393701).
          </p>
          <p className="font-semibold text-slate-900">
            Praxis-Rechenbeispiel für Holzzuschnitt (50 cm in Zoll umrechnen):
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
            <li>Teilen Sie 50 durch 2,54: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">50 ÷ 2,54 = 19,685 Zoll</code></li>
            <li>Ganze Zahl notieren: <strong>19 Zoll</strong></li>
            <li>Rest in 1/16-Brüche umrechnen: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">0,685 × 16 = 10,96 → 11/16″</code></li>
            <li>Endergebnis mit Bruch: <strong>50 cm = 19 11/16″ (oder 19,685″ Dezimal)</strong></li>
          </ol>
        </div>
      </section>

      {/* Pre-rendered Table 1 to 200 cm */}
      <section className="mb-12">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Umrechnungstabelle von CM in Zoll (1 bis 200 cm)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Vollständig vorgerenderte Dezimalwerte und gebräuchliche Schreiner-Brüche zur schnellen Werkstatt-Kontrolle.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="max-h-96 overflow-y-auto overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-2xs z-10">
                <tr>
                  <th className="px-4 py-3">Zentimeter (cm)</th>
                  <th className="px-4 py-3">Dezimalzoll (in)</th>
                  <th className="px-4 py-3">Zoll-Bruch (1/16″)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-mono">
                {tableRows.map((row) => (
                  <tr key={row.cm} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-2 font-bold text-slate-900">{row.cm} cm</td>
                    <td className="px-4 py-2 text-blue-600">{row.decimal}″</td>
                    <td className="px-4 py-2 text-slate-800">{row.fraction}</td>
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
      <RelatedTools currentPath="/de/converter/cm-to-inches/" locale="de" />
    </div>
  );
}


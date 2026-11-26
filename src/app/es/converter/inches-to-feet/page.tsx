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

const page = getPageData("es-inches-to-feet");

export const metadata: Metadata = buildPageMetadata("es-inches-to-feet");

function generateTable() {
  const rows: { inches: number; feet: string; feetInches: string }[] = [];
  for (let i = 1; i <= 200; i++) {
    const totalFeet = i / 12;
    const wholeFeet = Math.floor(i / 12);
    const rem = i % 12;
    rows.push({
      inches: i,
      feet: totalFeet.toFixed(4),
      feetInches: `${wholeFeet}′ ${rem}″`,
    });
  }
  return rows;
}

const tableRows = generateTable();

const PULGADAS_COMUNES = [
  { inVal: 1, ftDec: "0.0833 ft", ftIn: "0′ 1″", desc: "¿Cuánto es 1 pulgada en pies? (1/12 de pie)" },
  { inVal: 2, ftDec: "0.1667 ft", ftIn: "0′ 2″", desc: "2 pulgadas en pies (1/6 de pie)" },
  { inVal: 12, ftDec: "1.0000 ft", ftIn: "1′ 0″", desc: "1 pie exacto" },
  { inVal: 13, ftDec: "1.0833 ft", ftIn: "1′ 1″", desc: "13 pulgadas en pies (1 pie y 1 pulgada)" },
  { inVal: 24, ftDec: "2.0000 ft", ftIn: "2′ 0″", desc: "2 pies (ancho mínimo de puerta interior)" },
  { inVal: 30, ftDec: "2.5000 ft", ftIn: "2′ 6″", desc: "2.5 pies (ancho común de puerta de recámara)" },
  { inVal: 36, ftDec: "3.0000 ft", ftIn: "3′ 0″", desc: "3 pies (1 yarda / paso libre estándar)" },
  { inVal: 48, ftDec: "4.0000 ft", ftIn: "4′ 0″", desc: "4 pies (ancho de tablero estándar de madera)" },
  { inVal: 60, ftDec: "5.0000 ft", ftIn: "5′ 0″", desc: "5 pies (ancho de cama Queen: 60″ × 80″)" },
  { inVal: 72, ftDec: "6.0000 ft", ftIn: "6′ 0″", desc: "6 pies (estatura humana estándar de 183 cm)" },
  { inVal: 76, ftDec: "6.3333 ft", ftIn: "6′ 4″", desc: "Ancho de cama King estándar" },
  { inVal: 84, ftDec: "7.0000 ft", ftIn: "7′ 0″", desc: "7 pies (altura estándar de puerta residencial)" },
  { inVal: 96, ftDec: "8.0000 ft", ftIn: "8′ 0″", desc: "8 pies (altura estándar de techos residenciales)" },
  { inVal: 100, ftDec: "8.3333 ft", ftIn: "8′ 4″", desc: "100 pulgadas a pies (8 pies y 4 pulgadas)" },
];

export default function SpanishInchesToFeetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📏 Conversor Imperial</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Convierte pulgadas a pies y pies a pulgadas al instante. Incluye dos calculadoras interactivas bidireccionales,
          fórmula explicada y tabla de referencia completa de 1 a 200 pulgadas.
        </p>
      </header>

      {/* Interactive Calculators */}
      <section className="mb-12 space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-800 mb-3">
            Convertir Pulgadas a Pies (in → ft)
          </h2>
          <InchesToFeetCalculator locale="es" />
        </div>

        <div>
          <h2 className="text-base font-bold text-slate-800 mb-3">
            Convertir Pies y Pulgadas a Solo Pulgadas (ft &amp; in → in)
          </h2>
          <FeetToInchesCalculator locale="es" />
        </div>
      </section>

      {/* Popular Benchmarks */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Pulgadas a pies (Convertir pulgadas a pies y pulgadas)
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Dimensiones habituales en planos y carpintería</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Pulgadas (in)</th>
                <th className="px-5 py-3.5">Pies Decimales</th>
                <th className="px-5 py-3.5">Pies y Pulgadas</th>
                <th className="px-5 py-3.5">Uso Habitual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PULGADAS_COMUNES.map((item) => (
                <tr key={item.inVal} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{item.inVal}″</td>
                  <td className="px-5 py-3 font-mono text-slate-600">{item.ftDec}</td>
                  <td className="px-5 py-3 font-medium text-blue-600">{item.ftIn}</td>
                  <td className="px-5 py-3 text-xs text-slate-500">{item.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Formula Explanation */}
      <section className="mb-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-3">
            ¿Cómo Convertir Pulgadas a Pies y Pulgadas?
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Un pie contiene exactamente <strong>12 pulgadas</strong>. Para calcular cuántos pies corresponden a un número de pulgadas, simplemente divide entre 12:
          </p>
          <div className="grid gap-3 sm:grid-cols-2 mb-4">
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 font-mono text-center text-slate-900 text-sm">
              Pies Decimales = Pulgadas ÷ 12
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 font-mono text-center text-slate-900 text-sm">
              Pulgadas Totales = (Pies × 12) + Pulgadas
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ejemplo: 42 pulgadas ÷ 12 = 3,5 pies (3 pies y 6 pulgadas). Para 1 pulgada: 1 ÷ 12 = 0,0833 pies. Para 13 pulgadas: 13 ÷ 12 = 1 pie y 1 pulgada (1,0833 pies).
          </p>
        </div>
      </section>

      {/* Complete Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Tabla Completa de Pulgadas a Pies (1 a 200 in)
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Tabla pre-renderizada</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs max-h-[500px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Pulgadas</th>
                <th className="px-5 py-3.5">Pies Decimales</th>
                <th className="px-5 py-3.5">Pies y Pulgadas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableRows.map((row) => (
                <tr key={row.inches} className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-5 py-2 font-bold text-slate-900">{row.inches}″</td>
                  <td className="px-5 py-2 text-slate-600 font-mono text-xs sm:text-sm">{row.feet} ft</td>
                  <td className="px-5 py-2 text-slate-800 font-medium">{row.feetInches}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection
        faqs={page.faqs}
        title="Preguntas Frecuentes: Pulgadas a pies (Convertir pulgadas a pies y pulgadas)"
        subtitle="Respuestas claras a dudas habituales sobre medidas imperiales y conversión a pies."
      />

      {/* Internal Linking Engine */}
      <RelatedTools currentPath="/es/converter/inches-to-feet/" locale="es" />
    </div>
  );
}

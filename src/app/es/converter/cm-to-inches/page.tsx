import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { CmToInchesCalculator } from "@/components/converters/CmToInchesCalculator";
import { CmBenchmarkCards } from "@/components/converters/CmBenchmarkCards";

const page = getPageData("es-cm-to-inches");

export const metadata: Metadata = buildPageMetadata("es-cm-to-inches");

function generateTable() {
  const rows: { cm: number; inches: string; fraction: string }[] = [];
  for (let i = 1; i <= 200; i++) {
    const totalInches = i / 2.54;
    const whole = Math.floor(totalInches);
    const frac = totalInches - whole;
    let fractionStr = "";
    if (frac >= 0.875) fractionStr = "7/8";
    else if (frac >= 0.75) fractionStr = "3/4";
    else if (frac >= 0.625) fractionStr = "5/8";
    else if (frac >= 0.5) fractionStr = "1/2";
    else if (frac >= 0.375) fractionStr = "3/8";
    else if (frac >= 0.25) fractionStr = "1/4";
    else if (frac >= 0.125) fractionStr = "1/8";

    const fractionDisplay = whole > 0 ? `${whole} ` : "";
    rows.push({
      cm: i,
      inches: totalInches.toFixed(4),
      fraction: fractionStr ? `${fractionDisplay}${fractionStr}″` : "exacto",
    });
  }
  return rows;
}

const tableRows = generateTable();

const MEDIDAS_FRECUENTES = [
  { cm: 2.54, inExact: "1.0000″", inFrac: "1″", nota: "Definición exacta de 1 pulgada" },
  { cm: 5, inExact: "1.9685″", inFrac: "2″ aprox", nota: "Ancho estándar de listón" },
  { cm: 10, inExact: "3.9370″", inFrac: "4″ aprox", nota: "Grosor de ladrillo / muro interior" },
  { cm: 15, inExact: "5.9055″", inFrac: "5 7/8″", nota: "Regla pequeña estándar" },
  { cm: 20, inExact: "7.8740″", inFrac: "7 7/8″", nota: "Diámetro de plato o sartén" },
  { cm: 25.4, inExact: "10.0000″", inFrac: "10″", nota: "10 pulgadas exactas" },
  { cm: 30, inExact: "11.8110″", inFrac: "11 3/4″", nota: "Regla escolar de 30 cm (~1 pie)" },
  { cm: 50, inExact: "19.6850″", inFrac: "19 5/8″", nota: "Profundidad de mueble bajo" },
  { cm: 100, inExact: "39.3701″", inFrac: "39 3/8″", nota: "1 metro completo en pulgadas" },
  { cm: 120, inExact: "47.2441″", inFrac: "47 1/4″", nota: "120 cm a pulgadas: Ancho de escritorio estándar (~4 pies)" },
  { cm: 150, inExact: "59.0551″", inFrac: "59 1/16″", nota: "¿Cuántas pulgadas son 150 cm?: Bañera o mesa (~5 pies)" },
];

export default function SpanishCmToInchesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🔄 Conversor Métrico a Imperial</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Convierte centímetros a pulgadas al instante. Calcula valores exactos con decimales y consulta las fracciones
          habituales de carpintería (1/2, 1/4, 1/8) en nuestra tabla de conversión completa de 1 a 200 cm.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <CmToInchesCalculator locale="es" />
      </section>

      {/* Featured Box: 150 cm y 120 cm a Pulgadas */}
      <section className="mb-12">
        <div className="rounded-2xl border-2 border-blue-500/30 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50 p-6 sm:p-7 shadow-xs">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-bold text-white mb-3 shadow-2xs">
            <span>★ Consultas Frecuentes Destacadas</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
            ¿Cuántas pulgadas son 150 cm? y 120 cm a Pulgadas
          </h2>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            Respuestas directas y exactas a las conversiones más buscadas en carpintería, reformas y diseño de interiores:
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* 150 cm box */}
            <div className="rounded-xl border border-blue-200 bg-white p-5 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                  ¿Cuántas pulgadas son 150 cm?
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-2 mb-1">
                  150 cm = 59,06 Pulgadas
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed">
                  <strong>150 centímetros son exactamente 59,0551 pulgadas</strong> (aproximadamente <strong>59 y 1/16 pulgadas</strong> o <strong>4 pies y 11,06 pulgadas</strong>).
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-800 space-y-1 border border-slate-200">
                <div>Operación: 150 ÷ 2,54 = <strong>59,0551 in</strong></div>
                <div>Equivalente en pies: <strong>4′ 11,06″ (~5 pies)</strong></div>
                <div className="text-2xs text-slate-500 font-sans pt-1 border-t border-slate-200">
                  Medida habitual en bañeras residenciales de 1,50 m, cómodas y mesas de comedor.
                </div>
              </div>
            </div>

            {/* 120 cm box */}
            <div className="rounded-xl border border-indigo-200 bg-white p-5 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                  120 cm a pulgadas
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-2 mb-1">
                  120 cm = 47,24 Pulgadas
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed">
                  <strong>120 centímetros a pulgadas son 47,2441 pulgadas</strong> (aproximadamente <strong>47 y 1/4 pulgadas</strong> o <strong>3 pies y 11,24 pulgadas</strong> — casi 4 pies).
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-800 space-y-1 border border-slate-200">
                <div>Operación: 120 ÷ 2,54 = <strong>47,2441 in</strong></div>
                <div>Equivalente en pies: <strong>3′ 11,24″ (~4 pies)</strong></div>
                <div className="text-2xs text-slate-500 font-sans pt-1 border-t border-slate-200">
                  Ancho estándar mundial para escritorios de estudio, mesas de oficina y espejos de tocador.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Benchmark Cards */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Valores Frecuentes de Centímetros a Pulgadas
        </h2>
        <CmBenchmarkCards locale="es" />
      </section>

      {/* Quick Reference Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Medidas Clave de Centímetros a Pulgadas
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Valores de uso habitual en diseño y bricolaje</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Centímetros</th>
                <th className="px-5 py-3.5">Pulgadas Decimales</th>
                <th className="px-5 py-3.5">Fracción Carpintería</th>
                <th className="px-5 py-3.5">Referencia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MEDIDAS_FRECUENTES.map((item) => (
                <tr key={item.cm} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{item.cm} cm</td>
                  <td className="px-5 py-3 font-mono text-blue-600">{item.inExact}</td>
                  <td className="px-5 py-3 font-medium text-slate-800">{item.inFrac}</td>
                  <td className="px-5 py-3 text-xs text-slate-500">{item.nota}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Formula Guide */}
      <section className="mb-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-3">
            Fórmula para Convertir de Centímetros a Pulgadas
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Por acuerdo internacional, 1 pulgada mide exactamente <strong>2,54 centímetros</strong>. Por tanto, para transformar cualquier medida en centímetros a pulgadas, se divide entre 2,54:
          </p>
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 font-mono text-sm sm:text-base text-slate-900 mb-4 text-center">
            Pulgadas (in) = Centímetros (cm) ÷ 2,54
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ejemplo: Si deseas convertir 50 cm a pulgadas, la operación es 50 ÷ 2,54 = 19,685 pulgadas (aproximadamente 19 y 11/16 pulgadas).
          </p>
        </div>
      </section>

      {/* Complete Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Tabla de Conversión de CM a Pulgadas (1 a 200 cm)
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Tabla pre-renderizada</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs max-h-[500px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">CM</th>
                <th className="px-5 py-3.5">Pulgadas Decimales</th>
                <th className="px-5 py-3.5">Fracción Aproximada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tableRows.map((row) => (
                <tr key={row.cm} className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-5 py-2 font-bold text-slate-900">{row.cm} cm</td>
                  <td className="px-5 py-2 text-slate-600 font-mono text-xs sm:text-sm">{row.inches}″</td>
                  <td className="px-5 py-2 text-slate-500 text-xs">{row.fraction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection
        faqs={page.faqs}
        title="Preguntas Frecuentes sobre la Conversión de CM a Pulgadas"
        subtitle="Respuestas claras a dudas frecuentes sobre pulgadas, centímetros y fracciones."
      />

      {/* Internal Linking Engine */}
      <RelatedTools currentPath="/es/converter/cm-to-inches/" locale="es" />
    </div>
  );
}

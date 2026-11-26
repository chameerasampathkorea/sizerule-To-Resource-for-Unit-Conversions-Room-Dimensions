import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { CmToFeetCalculator } from "@/components/converters/CmToFeetCalculator";

const page = getPageData("es-cm-to-feet");

export const metadata: Metadata = buildPageMetadata("es-cm-to-feet");

const ALTURAS_POPULARES = [
  { cm: 60, desc: "60 cm a pies: Fondo estándar de encimera y lavabo (1′ 11,6″)" },
  { cm: 90, desc: "Altura estándar de encimera de cocina" },
  { cm: 150, desc: "150 cm a pies: Largo de bañera / Estatura baja de referencia (4′ 11″)" },
  { cm: 160, desc: "Estatura promedio femenina" },
  { cm: 165, desc: "Estatura media femenina internacional" },
  { cm: 170, desc: "Estatura de referencia común (5′ 7″)" },
  { cm: 175, desc: "Estatura promedio masculina" },
  { cm: 180, desc: "180 cm a pies: Estatura alta estándar (5′ 11″)" },
  { cm: 185, desc: "Estatura muy alta (6′ 1″)" },
  { cm: 190, desc: "Estatura deportiva / Atletas (6′ 3″)" },
  { cm: 200, desc: "200 cm a pies: Largo estándar de colchón / Marco de puerta (6′ 7″)" },
  { cm: 213, desc: "Altura estándar de puerta (7 pies exactos)" },
  { cm: 240, desc: "Altura mínima estándar de techo (8 pies)" },
  { cm: 280, desc: "Altura de techo alto / Techo moderno (9′ 2″)" },
];

function generateTable() {
  const rows: {
    cm: number;
    decimalFeet: string;
    feetInches: string;
  }[] = [];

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

export default function SpanishCmToFeetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Conversor Métrico a Imperial</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Convierte de centímetros a pies decimales y pies con pulgadas con máxima precisión.
          Utiliza la calculadora instantánea, consulta las estaturas de referencia o revisa la tabla completa de 1 a 300 cm.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <CmToFeetCalculator locale="es" />
      </section>

      {/* Dedicated Section: Convertir centímetros a pies y pulgadas */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Medidas Clave</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Convertir centímetros a pies y pulgadas (Tabla de CM a Pies y Pulgadas)
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Conversiones más consultadas</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: 60 cm a pies */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  60 cm a pies
                </span>
                <span className="text-xs text-slate-500 font-mono">1.97 ft</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                60 cm a Pies
              </h3>
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                <strong>60 cm a pies</strong> equivale a <strong>1,97 pies</strong> (1,9685 ft), lo que corresponde a <strong>1 pie y 11,6 pulgadas (1′ 11,6″)</strong> — prácticamente 2 pies.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-700 border border-slate-200">
              <div className="font-bold text-blue-700">1,97 ft (1′ 11,6″)</div>
              <div className="text-2xs text-slate-500 font-sans mt-0.5">Fondo estándar de encimera</div>
            </div>
          </div>

          {/* Card 2: 150 cm a pies */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                  150 cm a pies
                </span>
                <span className="text-xs text-slate-500 font-mono">4.92 ft</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                150 cm a Pies
              </h3>
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                <strong>150 cm a pies</strong> equivale a <strong>4,92 pies</strong> (4,9213 ft), o <strong>4 pies y 11,06 pulgadas (4′ 11″)</strong> — casi 5 pies exactos.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-700 border border-slate-200">
              <div className="font-bold text-indigo-700">4,92 ft (4′ 11,06″)</div>
              <div className="text-2xs text-slate-500 font-sans mt-0.5">Largo de bañera / Estatura baja</div>
            </div>
          </div>

          {/* Card 3: 180 cm a pies */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                  180 cm a pies
                </span>
                <span className="text-xs text-slate-500 font-mono">5.91 ft</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                180 cm a Pies
              </h3>
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                <strong>180 cm a pies</strong> equivale a <strong>5,91 pies</strong> (5,9055 ft), o exactamente <strong>5 pies y 10,87 pulgadas (5′ 11″)</strong>.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-700 border border-slate-200">
              <div className="font-bold text-purple-700">5,91 ft (5′ 10,87″)</div>
              <div className="text-2xs text-slate-500 font-sans mt-0.5">Estatura alta estándar (~5′ 11″)</div>
            </div>
          </div>

          {/* Card 4: 200 cm a pies */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  200 cm a pies
                </span>
                <span className="text-xs text-slate-500 font-mono">6.56 ft</span>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">
                200 cm a Pies
              </h3>
              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                <strong>200 cm a pies</strong> equivale a <strong>6,56 pies</strong> (6,5617 ft), o <strong>6 pies y 6,74 pulgadas (6′ 6 3/4″)</strong>. 2 metros completos.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5 font-mono text-xs text-slate-700 border border-slate-200">
              <div className="font-bold text-emerald-700">6,56 ft (6′ 6,74″)</div>
              <div className="text-2xs text-slate-500 font-sans mt-0.5">Largo de colchón / Altura puerta</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Benchmarks Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Alturas Populares: de CM a Pies y Pulgadas
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Valores frecuentes de estatura y arquitectura</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Centímetros (cm)</th>
                <th className="px-5 py-3.5">Pies Decimales</th>
                <th className="px-5 py-3.5">Pies y Pulgadas</th>
                <th className="px-5 py-3.5">Uso / Referencia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ALTURAS_POPULARES.map((item) => {
                const totalInches = item.cm / 2.54;
                const decimalFeet = (item.cm / 30.48).toFixed(4);
                const wholeFeet = Math.floor(totalInches / 12);
                const remainingInches = totalInches % 12;
                return (
                  <tr key={item.cm} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-3 font-bold text-slate-900">{item.cm} cm</td>
                    <td className="px-5 py-3 font-mono text-slate-600">{decimalFeet} ft</td>
                    <td className="px-5 py-3 font-medium text-blue-600">
                      {wholeFeet}′ {remainingInches.toFixed(2)}″
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500">{item.desc}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Formula & Explanation */}
      <section className="mb-12 prose prose-slate max-w-none">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
          ¿Cómo Convertir Centímetros a Pies y Pulgadas?
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 not-prose mb-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="font-bold text-slate-900 mb-2">Fórmula Decimal Directa</h3>
            <div className="font-mono text-sm bg-slate-50 rounded-lg p-3 text-slate-800 border border-slate-200 mb-2">
              Pies = Centímetros ÷ 30,48
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Como un pie equivale exactamente a 30,48 centímetros, basta con dividir cualquier valor entre 30,48.
              Por ejemplo: 180 cm ÷ 30,48 = 5,9055 pies.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <h3 className="font-bold text-slate-900 mb-2">Paso a Pies y Pulgadas (ft &amp; in)</h3>
            <div className="font-mono text-sm bg-slate-50 rounded-lg p-3 text-slate-800 border border-slate-200 mb-2">
              Pulgadas = cm ÷ 2,54 | Pies = Pulgadas ÷ 12
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              1. Divide entre 2,54 para obtener pulgadas totales (180 cm = 70,866″).
              <br />
              2. Divide entre 12: 70 ÷ 12 = 5 pies enteros con 10,87 pulgadas restantes (5′ 11″).
            </p>
          </div>
        </div>
      </section>

      {/* Full 1-300 Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Tabla Completa de Centímetros a Pies (1 a 300 cm)
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Índice completo pre-renderizado</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs max-h-[500px] overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">CM</th>
                <th className="px-5 py-3.5">Pies Decimales</th>
                <th className="px-5 py-3.5">Pies y Pulgadas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fullTableRows.map((row) => (
                <tr key={row.cm} className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-5 py-2 font-bold text-slate-900">{row.cm} cm</td>
                  <td className="px-5 py-2 text-slate-600 font-mono text-xs sm:text-sm">{row.decimalFeet} ft</td>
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
        title="Preguntas Frecuentes sobre la Conversión de CM a Pies"
        subtitle="Dudas habituales sobre cómo pasar de centímetros a pies y estaturas comunes."
      />

      {/* Internal Linking Engine */}
      <RelatedTools currentPath="/es/converter/cm-to-feet/" locale="es" />
    </div>
  );
}

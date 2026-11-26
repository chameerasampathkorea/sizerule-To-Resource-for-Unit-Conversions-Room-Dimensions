import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("es-converter");

export const metadata: Metadata = buildPageMetadata("es-converter");

const converterTools: ToolItem[] = [
  {
    href: "/es/converter/cm-to-feet/",
    icon: "📐",
    title: "CM a Pies y Pulgadas",
    desc: "Convierte centímetros a pies y pulgadas al instante con alturas populares (90cm, 150cm, 180cm, 213cm) y tabla de referencia completa de 1 a 300 cm.",
    tag: "Muy Popular",
    stats: "Fórmula: Pies = CM ÷ 30,48",
  },
  {
    href: "/es/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM a Pulgadas",
    desc: "Calculadora precisa de centímetros a pulgadas con desglose en fracciones de pulgada (1/2, 1/4, 1/8) y fórmula detallada para cortes de carpintería.",
    tag: "Carpintería",
    stats: "Fórmula: Pulgadas = CM ÷ 2,54",
  },
  {
    href: "/es/converter/inches-to-feet/",
    icon: "📏",
    title: "Pulgadas a Pies",
    desc: "Convierte pulgadas a pies decimales y pies y pulgadas. Incluye botón de copia rápida y tabla de referencia de 1 a 200 pulgadas.",
    tag: "Rápido",
    stats: "Fórmula: Pies = Pulgadas ÷ 12",
  },
];

export default function SpanishConvertersHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>📐</span>
            <span>Conversores de Longitud y Distancia</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Conversores de medidas exactos diseñados para albañilería, carpintería, reformas del hogar, diseño interior y planos arquitectónicos. Transforma unidades métricas e imperiales al instante.
          </p>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={converterTools}
          searchPlaceholder="Buscar conversores (cm, pies, pulgadas, fracciones)..."
          allLabel="Todos los Conversores"
          actionText="Abrir Conversor"
          emptyStateText="No se encontraron conversores con ese criterio."
        />

        {/* Educational / SEO Quick Reference Table */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Fórmulas de Conversión de Medidas
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Valores matemáticos oficiales utilizados en normas de construcción y arquitectura internacional.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-2xs">
                <tr>
                  <th className="px-4 py-3">Conversión</th>
                  <th className="px-4 py-3">Fórmula Matemática</th>
                  <th className="px-4 py-3">Ejemplo Rápido</th>
                  <th className="px-4 py-3">Uso Frecuente</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">CM a Pies</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Pies = CM ÷ 30,48</td>
                  <td className="px-4 py-3">180 cm = 5,91 pies (5′ 11″)</td>
                  <td className="px-4 py-3">Estatura humana y altura de puertas</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">CM a Pulgadas</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Pulgadas = CM ÷ 2,54</td>
                  <td className="px-4 py-3">50 cm = 19,685″ (19 11/16″)</td>
                  <td className="px-4 py-3">Medidas de muebles y pantallas</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Pulgadas a Pies</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Pies = Pulgadas ÷ 12</td>
                  <td className="px-4 py-3">36 in = 3 pies 0 pulg.</td>
                  <td className="px-4 py-3">Alturas de encimeras y cajones</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Pies a CM</td>
                  <td className="px-4 py-3 font-mono text-blue-600">CM = Pies × 30,48</td>
                  <td className="px-4 py-3">8 pies = 243,84 cm</td>
                  <td className="px-4 py-3">Altura estándar de techos residenciales</td>
                </tr>
              </tbody>
            </table>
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

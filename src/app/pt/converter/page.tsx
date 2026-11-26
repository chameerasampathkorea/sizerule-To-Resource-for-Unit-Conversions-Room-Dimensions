import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("pt-converter");

export const metadata: Metadata = buildPageMetadata("pt-converter");

const converterTools: ToolItem[] = [
  {
    href: "/pt/converter/cm-to-feet/",
    icon: "📐",
    title: "CM para Pés e Polegadas",
    desc: "Converta centímetros em pés e polegadas ao instante com alturas de referência (90cm, 150cm, 180cm, 200cm) e tabela de 1 a 300 cm.",
    tag: "Muito Popular",
    stats: "Fórmula: Pés = CM ÷ 30,48",
  },
  {
    href: "/pt/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM para Polegadas",
    desc: "Calculadora precisa de centímetros para polegadas com frações de marcenaria (1/2, 1/4, 1/8, 1/16) e fórmula explicada.",
    tag: "Marcenaria",
    stats: "Fórmula: Polegadas = CM ÷ 2,54",
  },
  {
    href: "/pt/converter/inches-to-feet/",
    icon: "📏",
    title: "Polegadas para Pés",
    desc: "Converta polegadas para pés decimais e pés com polegadas. Inclui botão de cópia e tabela pré-renderizada de 1 a 200 polegadas.",
    tag: "Rápido",
    stats: "Fórmula: Pés = Polegadas ÷ 12",
  },
  {
    href: "/converter/meters-to-feet/",
    icon: "⚡",
    title: "Metros para Pés e Polegadas",
    desc: "Conversor instantâneo de metros para pés e polegadas com tabela pré-renderizada de 1 a 100 metros e alturas de pé-direito.",
    tag: "Pé-Direito",
    stats: "Fórmula: Pés = Metros × 3,28084",
  },
  {
    href: "/converter/mm-to-inches/",
    icon: "🔬",
    title: "Milímetros para Polegadas",
    desc: "Converta mm em polegadas decimais e frações (1/16, 1/32, 1/64) para ferragens, dobradiças e espessuras de chapas.",
    tag: "Ferragens",
    stats: "Fórmula: Polegadas = MM ÷ 25,4",
  },
];

export default function PortugueseConvertersHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>📐</span>
            <span>Conversores de Comprimento e Distância</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Conversores de medidas exatas projetados para marcenaria, arquitetura, reformas e engenharia civil. 
            Converta facilmente entre o sistema métrico (cm, mm, m) e o sistema imperial (polegadas, pés).
          </p>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={converterTools}
          searchPlaceholder="Pesquisar conversores (ex.: polegadas, pés, cm, frações)..."
          actionText="Abrir Conversor"
          allLabel="Todos os Conversores"
          emptyStateText="Nenhum conversor encontrado para sua busca."
        />

        {/* Educational Reference Table */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Fórmulas Padrão de Conversão de Unidades
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Valores de referência matemática empregados pelas normas técnicas internacionais e arquitetônicas.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold uppercase tracking-wider text-2xs">
                <tr>
                  <th className="px-4 py-3">Conversão</th>
                  <th className="px-4 py-3">Fórmula Matemática</th>
                  <th className="px-4 py-3">Exemplo Rápido</th>
                  <th className="px-4 py-3">Aplicação Comum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Polegadas para Pés</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Pés = Polegadas ÷ 12</td>
                  <td className="px-4 py-3">36 in = 3 pés (3′ 0″)</td>
                  <td className="px-4 py-3">Medidas de armários e bancadas</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">CM para Pés</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Pés = CM ÷ 30,48</td>
                  <td className="px-4 py-3">180 cm = 5,91 ft (5′ 11″)</td>
                  <td className="px-4 py-3">Altura humana e vãos de porta</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">CM para Polegadas</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Polegadas = CM ÷ 2,54</td>
                  <td className="px-4 py-3">25,4 cm = 10,0 polegadas</td>
                  <td className="px-4 py-3">Marcenaria, cortes e gabaritos</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">Metros para Pés</td>
                  <td className="px-4 py-3 font-mono text-blue-600">Pés = Metros × 3,28084</td>
                  <td className="px-4 py-3">2,4 m = 7,87 ft (7′ 10,5″)</td>
                  <td className="px-4 py-3">Pé-direito e dimensões de cômodos</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <FAQSection faqs={page.faqs} locale="pt" />
      </main>
    </>
  );
}


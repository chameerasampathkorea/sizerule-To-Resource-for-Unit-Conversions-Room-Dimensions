import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("pt-dimensions");

export const metadata: Metadata = buildPageMetadata("pt-dimensions");

const dimensionTools: ToolItem[] = [
  {
    href: "/pt/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Tamanho Padrão de Quarto e Medidas",
    desc: "Dimensões em metros e pés para suíte master (20 m²), quarto de casal médio (13 m²), solteiro e infantil. Inclui simulador interativo de cama e circulação.",
    tag: "Quarto",
    stats: "Master: 20 m² | Médio: 13 m²",
  },
  {
    href: "/dimensions/rug-size-for-living-room/",
    icon: "🛋️",
    title: "Tamanhos de Tapete para Sala de Estar",
    desc: "Regras de disposição para tapetes 5×8, 8×10 e 9×12 pés. Simulador sofá-para-tapete e distâncias livres para pisos de madeira e porcelanato.",
    tag: "Sala de Estar",
    stats: "Regra: 15–20 cm de sobra lateral no sofá",
  },
  {
    href: "/dimensions/king-vs-queen-bed-dimensions/",
    icon: "👑",
    title: "Cama King vs Queen – Comparativo de Medidas",
    desc: "Tabela completa de medidas de colchões (King, Cal King, Queen, Casal, Solteiro) em centímetros, polegadas e pés com distâncias mínimas de circulação.",
    tag: "Colchões",
    stats: "Diferença: King é 41 cm mais larga que a Queen",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Medidas de Banheiros Pequenos",
    desc: "Layouts funcionais para lavabos, banheiros sociais e banheiros de suíte. Distâncias mínimas para vaso sanitário, pia e box de chuveiro.",
    tag: "Banheiro",
    stats: "Vaso sanitário: 38 cm lateral / 53 cm frontal",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Altura de Bancadas e Armários de Cozinha",
    desc: "Altura padrão de 90 cm a 92 cm para bancada, distância de 45 a 50 cm para o armário superior e triângulo ergonômico de trabalho.",
    tag: "Cozinha",
    stats: "Bancada: 90 cm | Rodabanca: 45 cm",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Tamanho de TV e Distância de Visão",
    desc: "Calcule a quantidade ideal de polegadas da TV conforme a distância da cabeceira da cama ou sofá com base nos padrões SMPTE 30° e THX.",
    tag: "Multimídia",
    stats: "Proporção recomendada: Distância (cm) ÷ 4",
  },
  {
    href: "/dimensions/dining-table-height/",
    icon: "🍽️",
    title: "Altura e Medidas de Mesas de Jantar",
    desc: "Mesas de jantar padrão (75 cm) versus bancadas bistrô e ilhas altas, espaço de 90 cm para afastar cadeiras e calculadora de assentos.",
    tag: "Sala de Jantar",
    stats: "Circulação: 90 cm ao redor da mesa",
  },
];

export default function PortugueseDimensionsHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>📏</span>
            <span>Guias de Arquitetura e Ergonomia</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Guias arquitetônicos com medidas padrão, circulações recomendadas e regras ergonômicas para quartos, salas, banheiros e cozinhas residenciais.
          </p>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={dimensionTools}
          searchPlaceholder="Pesquisar guias de medidas (ex.: quarto, cama, banheiro, mesa)..."
          actionText="Consultar Medidas"
          allLabel="Todas as Guias"
          emptyStateText="Nenhuma guia encontrada para sua busca."
        />

        {/* FAQs */}
        <FAQSection faqs={page.faqs} locale="pt" />
      </main>
    </>
  );
}


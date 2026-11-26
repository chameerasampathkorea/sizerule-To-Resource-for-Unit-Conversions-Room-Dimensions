import type { Metadata } from "next";
import Link from "next/link";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("pt-calculator");

export const metadata: Metadata = buildPageMetadata("pt-calculator");

const calculatorTools: ToolItem[] = [
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Calculadora de Metros Quadrados",
    desc: "Calcule a área de cômodos retangulares, quartos em formato de L e sacadas. Conversão automática entre m² e pés quadrados (sq ft), com estimativa de pisos e pintura.",
    tag: "Metros Quadrados",
    stats: "Suporta: Retângulos, Formato em L e Sacadas",
  },
  {
    href: "/calculator/tile-calculator/",
    icon: "🧱",
    title: "Calculadora de Pisos e Azulejos",
    desc: "Estime a quantidade exata de peças de piso, rejunte, margem de quebra de 10% a 15% e caixas a comprar para qualquer medida de ambiente.",
    tag: "Pisos & Revestimentos",
    stats: "Suporta: Espaçamento de Rejunte, % Quebra e Caixas",
  },
  {
    href: "/calculator/paint-calculator/",
    icon: "🎨",
    title: "Calculadora de Tinta para Paredes e Teto",
    desc: "Calcule a metragem pintável das paredes com dedução de portas e janelas. Descubra a quantidade exata de litros e galões para 1 ou 2 demãos.",
    tag: "Pintura & Reforma",
    stats: "Suporta: Galões & Litros, 1 ou 2 Demãos, Desconto de Portas",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "Planejador 2D de Quartos e Cômodos",
    desc: "Ferramenta visual interativa. Arraste, posicione e rotacione em 90° camas King e Queen, sofás, mesas e escrivaninhas em escala real com avisos de passagem.",
    tag: "Interativo 2D",
    stats: "Recursos: Rotação 90°, Visualização CAD e Circulações",
  },
];

export default function PortugueseCalculatorHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>🧮</span>
            <span>Calculadoras de Área e Superfície</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Calculadoras online gratuitas para planejamento de reformas, pisos e móveis. 
            Calcule metros quadrados, previsão de caixas de revestimento cerâmico e quantidade de tinta com precisão profissional.
          </p>
        </div>

        {/* Featured 2D Planner Banner */}
        <div className="mb-10 relative overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white shadow-md">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-100 mb-3">
              ★ Ferramenta em Destaque
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Planejador 2D de Quartos Interativo
            </h2>
            <p className="mt-2 text-sm sm:text-base text-blue-100 leading-relaxed">
              Desenhe sua planta em escala no navegador, posicione camas de casal, sofás e mesas, e comprove se os corredores de circulação ficam confortáveis antes de comprar a mobília.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/tools/2d-room-layout-planner/"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50 transition-all hover:scale-105 active:scale-95"
              >
                <span>Abrir Planejador 2D</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={calculatorTools}
          searchPlaceholder="Pesquisar calculadoras (ex.: metros quadrados, piso, tinta, plano)..."
          actionText="Calcular Agora"
          allLabel="Todas as Calculadoras"
          emptyStateText="Nenhuma calculadora encontrada para sua busca."
        />

        {/* FAQs */}
        <FAQSection faqs={page.faqs} locale="pt" />
      </main>
    </>
  );
}


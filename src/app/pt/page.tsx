import type { Metadata } from "next";
import Link from "next/link";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { FAQSection } from "@/components/FAQSection";

const page = getPageData("pt-home");

export const metadata: Metadata = buildPageMetadata("pt-home");

const conversores = [
  {
    href: "/pt/converter/cm-to-feet/",
    icon: "📐",
    title: "CM para Pés e Polegadas",
    desc: "Converta centímetros em pés e polegadas ao instante com alturas de referência (90cm, 150cm, 180cm, 200cm) e tabela de 1 a 300 cm.",
    tag: "Muito Popular",
  },
  {
    href: "/pt/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM para Polegadas",
    desc: "Calculadora precisa de centímetros para polegadas com frações de marcenaria (1/2, 1/4, 1/8) e fórmula explicada.",
    tag: "Essencial",
  },
  {
    href: "/pt/converter/inches-to-feet/",
    icon: "📏",
    title: "Polegadas para Pés",
    desc: "Converta polegadas para pés decimais e pés com polegadas. Inclui tabela de referência rápida de 1 a 200 polegadas.",
    tag: "Rápido",
  },
];

const guiasMedidas = [
  {
    href: "/pt/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Tamanho Padrão de Quarto",
    desc: "Medidas para quarto de casal, suíte master, quarto de hóspedes e infantil em metros e pés, com calculadora de circulação da cama.",
    tag: "Guia Completo",
  },
  {
    href: "/dimensions/rug-size-for-living-room/",
    icon: "🛋️",
    title: "Tamanhos de Tapetes para Sala",
    desc: "Regras de disposição para tapetes 5x8, 8x10 e 9x12 pés com visualizador de sofá.",
    tag: "Design de Interiores",
  },
  {
    href: "/dimensions/king-vs-queen-bed-dimensions/",
    icon: "👑",
    title: "Cama King vs Queen",
    desc: "Comparativo de medidas de colchão (King, Cal King, Queen, Casal) e espaço de circulação.",
    tag: "Medidas de Colchão",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Medidas de Banheiros Pequenos",
    desc: "Espaços mínimos e distâncias de vaso sanitário, pia e box para lavabos e banheiros completos.",
    tag: "Reforma",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Altura de Bancadas de Cozinha",
    desc: "Alturas padrão de bancadas, ilhas e armários segundo diretrizes de ergonomia.",
    tag: "Ergonomia",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Tamanho de TV para Quarto",
    desc: "Calcule a distância ideal de visualização e o tamanho ótimo de tela em polegadas.",
    tag: "Áudio & Vídeo",
  },
];

const calculadoras = [
  {
    href: "/calculator/tile-calculator/",
    icon: "🧱",
    title: "Calculadora de Pisos e Azulejos",
    desc: "Calcule a quantidade exata de peças, caixas e margem de 10% a 15% de quebra e corte.",
    tag: "Novo",
  },
  {
    href: "/calculator/paint-calculator/",
    icon: "🎨",
    title: "Calculadora de Tinta",
    desc: "Estime litros e galões de tinta para paredes e tetos, com desconto de portas e janelas.",
    tag: "Novo",
  },
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Calculadora de Metros Quadrados",
    desc: "Calcule áreas retangulares e em formato L com estimativa de pisos e rodapés.",
    tag: "Área & Espaço",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "Planejador 2D de Quartos",
    desc: "Ferramenta interativa para arrastar e rotacionar móveis sobre a planta em escala real.",
    tag: "Interativo",
  },
];

export default function PortugueseHomePage() {
  return (
    <>
      <JsonLd page={page} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-slate-50 py-16 sm:py-24 border-b border-slate-200/60">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-6">
            <span>🇧🇷 🇵🇹</span>
            <span>Versão em Português • Ferramentas Gratuitas</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Conversor de Medidas, Tamanho de Quartos e Calculadoras
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Conversores de precisão matemática, tabelas de medidas arquitetônicas e calculadoras de espaço. 
            Desenvolvido para marcenaria, arquitetura, design de interiores e reformas residenciais.
          </p>

          {/* Quick Hub Jump Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/pt/converter/"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
            >
              <span>📐</span>
              <span>Conversores de Unidades</span>
            </Link>
            <Link
              href="/pt/dimensions/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-2xs hover:bg-slate-50 hover:border-slate-400 transition-all active:scale-95"
            >
              <span>📏</span>
              <span>Medidas de Cômodos</span>
            </Link>
            <Link
              href="/pt/calculator/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-2xs hover:bg-slate-50 hover:border-slate-400 transition-all active:scale-95"
            >
              <span>🧮</span>
              <span>Calculadoras de Área</span>
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        {/* Section 1: Conversores */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Sistema Métrico e Imperial
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                Conversores de Unidades Populares
              </h2>
            </div>
            <Link
              href="/pt/converter/"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <span>Ver todos</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {conversores.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-2xl group-hover:bg-blue-50 transition-colors">
                      {tool.icon}
                    </span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-2xs font-bold text-blue-700">
                      {tool.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Abrir Conversor</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 2: Guias de Medidas */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Padrões de Arquitetura e Ergonomia
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                Guias de Medidas e Circulação de Espaço
              </h2>
            </div>
            <Link
              href="/pt/dimensions/"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <span>Ver todas as guias</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guiasMedidas.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-2xl group-hover:bg-blue-50 transition-colors">
                      {guide.icon}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-2xs font-bold text-slate-700">
                      {guide.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    {guide.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Consultar Medidas</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 3: Calculadoras */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Reforma e Construção
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                Calculadoras de Superfície e Materiais
              </h2>
            </div>
            <Link
              href="/pt/calculator/"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <span>Ver calculadoras</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {calculadoras.map((calc) => (
              <Link
                key={calc.href}
                href={calc.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-2xl group-hover:bg-blue-50 transition-colors">
                      {calc.icon}
                    </span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-2xs font-bold text-blue-700">
                      {calc.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {calc.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    {calc.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Calcular</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs Section */}
        <FAQSection faqs={page.faqs} locale="pt" />
      </main>
    </>
  );
}


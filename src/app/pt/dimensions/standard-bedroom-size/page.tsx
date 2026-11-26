import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { BedroomCalculator } from "@/components/calculators/BedroomCalculator";
import { SeoDiagram } from "@/components/SeoDiagram";

const page = getPageData("pt-standard-bedroom-size");

export const metadata: Metadata = buildPageMetadata("pt-standard-bedroom-size");

interface TipoQuarto {
  nome: string;
  emoji: string;
  badge: string;
  medidaFt: string;
  medidaM: string;
  areaSqFt: string;
  areaM2: string;
  camaRecomendada: string;
  descricao: string;
}

const TIPOS_QUARTO: TipoQuarto[] = [
  {
    nome: "Suíte Master (Casal Principal)",
    emoji: "👑",
    badge: "Espaçoso",
    medidaFt: "14 × 16 ft",
    medidaM: "4,27 × 4,88 m",
    areaSqFt: "224 sq ft",
    areaM2: "20,8 m²",
    camaRecomendada: "King (193×203 cm) ou Queen (158×198 cm)",
    descricao:
      "O dormitório principal da residência. Espaço amplo para cama King ou Queen com duas mesas de cabeceira largas, cômoda, armário embutido ou closet integrado e poltrona de leitura.",
  },
  {
    nome: "Quarto Médio / Hóspedes",
    emoji: "🛏️",
    badge: "Mais Comum",
    medidaFt: "12 × 12 ft",
    medidaM: "3,66 × 3,66 m",
    areaSqFt: "144 sq ft",
    areaM2: "13,4 m²",
    camaRecomendada: "Queen (158×198 cm) ou Casal Padrão (138×188 cm)",
    descricao:
      "O tamanho mais equilibrado e versátil em apartamentos e casas contemporâneas. Acomoda confortavelmente uma cama Queen com 60 cm de circulação em ambos os lados e armário planejado.",
  },
  {
    nome: "Quarto Pequeno / Solteiro",
    emoji: "🚪",
    badge: "Compacto",
    medidaFt: "10 × 10 ft",
    medidaM: "3,05 × 3,05 m",
    areaSqFt: "100 sq ft",
    areaM2: "9,3 m²",
    camaRecomendada: "Solteiro (88×188 cm) ou Casal encostada",
    descricao:
      "Típico em apartamentos urbanos modernos. Funciona perfeitamente com cama de solteiro ou cama de casal encostada em uma das paredes para otimizar a área de estudo ou trabalho.",
  },
  {
    nome: "Quarto Infantil / Berçário",
    emoji: "🧸",
    badge: "Mínimo Funcional",
    medidaFt: "9 × 10 ft",
    medidaM: "2,74 × 3,05 m",
    areaSqFt: "90 sq ft",
    areaM2: "8,4 m²",
    camaRecomendada: "Berço ou Cama Infantil / Solteiro (88×188 cm)",
    descricao:
      "Ideal para crianças pequenas, bebês ou home office compacto. Espaço suficiente para berço ou cama de solteiro, cômoda trocador e pequeno guarda-roupa embutido.",
  },
];

const MEDIDAS_COLCHOES = [
  { nome: "Solteiro Padrão", cmW: 88, cmL: 188, polW: 35, polL: 74, minQuarto: "2,1 × 3,0 m (6,5 m²)" },
  { nome: "Solteiro Americano (Twin XL)", cmW: 97, cmL: 203, polW: 38, polL: 80, minQuarto: "2,2 × 3,2 m (7,0 m²)" },
  { nome: "Casal Padrão (Double / Full)", cmW: 138, cmL: 188, polW: 54, polL: 74, minQuarto: "2,7 × 3,0 m (8,5 m²)" },
  { nome: "Queen Size", cmW: 158, cmL: 198, polW: 62, polL: 78, minQuarto: "3,0 × 3,0 m (9,0 m²)" },
  { nome: "King Size Padrão", cmW: 193, cmL: 203, polW: 76, polL: 80, minQuarto: "3,6 × 3,6 m (13,0 m²)" },
  { nome: "Super King / Califórnia King", cmW: 183, cmL: 213, polW: 72, polL: 84, minQuarto: "3,6 × 3,8 m (13,7 m²)" },
];

export default function PortugueseStandardBedroomSizePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🛏️ Guia de Arquitetura e Decoração</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Medidas padrão para quartos de casal, suítes master, quartos médios e de solteiro em metros e pés.
          Verifique se a sua cama e armários cabem no quarto com a nossa calculadora interativa abaixo.
        </p>
      </header>

      {/* Room Types Cards */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Dimensões Típicas de Quartos Residenciais
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {TIPOS_QUARTO.map((hab) => (
            <div
              key={hab.nome}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{hab.emoji}</span>
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-2xs font-semibold text-blue-700">
                    {hab.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {hab.nome}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {hab.descricao}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Dimensões comuns:</span>
                  <span className="font-bold text-slate-800">{hab.medidaM} ({hab.medidaFt})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Área útil:</span>
                  <span className="font-bold text-blue-600">{hab.areaM2} ({hab.areaSqFt})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Cama ideal:</span>
                  <span className="font-semibold text-slate-700">{hab.camaRecomendada}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Calculadora de Área e Circulação de Quarto
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Insira o comprimento e a largura do seu quarto para calcular a metragem quadrada e verificar a folga ao redor de cada tamanho de cama.
        </p>
        <BedroomCalculator locale="pt" />
      </section>

      {/* Mattress Dimensions Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Medidas de Colchões e Tamanho Mínimo de Quarto Recomendado
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Com base em 60 cm de circulação livre</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Modelo de Cama</th>
                <th className="px-5 py-3.5">Dimensões em cm (L × C)</th>
                <th className="px-5 py-3.5">Medida em Polegadas</th>
                <th className="px-5 py-3.5">Tamanho Mínimo de Quarto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MEDIDAS_COLCHOES.map((cama) => (
                <tr key={cama.nome} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{cama.nome}</td>
                  <td className="px-5 py-3 font-mono text-blue-600">{cama.cmW} × {cama.cmL} cm</td>
                  <td className="px-5 py-3 text-slate-600">{cama.polW}″ × {cama.polL}″</td>
                  <td className="px-5 py-3 font-medium text-slate-800">{cama.minQuarto}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Visual Diagram */}
      <SeoDiagram type="bedroom" locale="pt" />

      {/* Design Rules */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Regras de Arquitetura e Normas de Circulação
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">📏</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Área Mínima Legal</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Os códigos de obras municipais no Brasil e internacionais recomendam uma área útil mínima de <strong>6,5 m² a 8,0 m²</strong> para o quarto de solteiro e largura nunca inferior a 2,00 m.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚶</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Circulação de 60 a 70 cm</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mantenha um corredor livre de pelo menos <strong>60 a 70 cm</strong> nas laterais e no pé da cama para transitar com facilidade e abrir gavetas ou portas de armário.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🪟</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Iluminação e Ventilação</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              A janela do quarto deve ter vão de iluminação natural equivalente a pelo menos 1/6 da área do piso (cerca de 1,5 a 2 m²) e ventilação direta com o exterior.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection
        faqs={page.faqs}
        title="Perguntas Frequentes sobre Tamanhos de Quarto"
        subtitle="Dúvidas comuns sobre medidas ideais de quartos, escolha de colchão e circulação ergonômica."
      />

      {/* Internal Linking Engine */}
      <RelatedTools currentPath="/pt/dimensions/standard-bedroom-size/" locale="pt" />
    </div>
  );
}


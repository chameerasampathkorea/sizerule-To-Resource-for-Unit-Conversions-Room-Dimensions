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

const page = getPageData("pt-inches-to-feet");

export const metadata: Metadata = buildPageMetadata("pt-inches-to-feet");

const POLEGADAS_POPULARES = [
  { in: 1, desc: "1 polegada = 0,0833 pés (1/12 de pé)" },
  { in: 2, desc: "2 polegadas = 0,1667 pés (1/6 de pé)" },
  { in: 12, desc: "12 polegadas = Exatamente 1 pé (1′ 0″)" },
  { in: 24, desc: "24 polegadas = Exatamente 2 pés (2′ 0″ / 60,96 cm)" },
  { in: 36, desc: "36 polegadas = Exatamente 3 pés (3′ 0″ / 1 jarda / 91,44 cm)" },
  { in: 48, desc: "48 polegadas = Exatamente 4 pés (4′ 0″ / 121,92 cm)" },
  { in: 60, desc: "60 polegadas = Exatamente 5 pés (5′ 0″ / largura de cama Queen)" },
  { in: 72, desc: "72 polegadas = Exatamente 6 pés (6′ 0″ / 182,88 cm)" },
  { in: 76, desc: "76 polegadas = 6,33 pés (6′ 4″ / largura de cama King)" },
  { in: 80, desc: "80 polegadas = 6,67 pés (6′ 8″ / comprimento de colchão padrão)" },
  { in: 84, desc: "84 polegadas = Exatamente 7 pés (7′ 0″ / altura de porta padrão)" },
  { in: 96, desc: "96 polegadas = Exatamente 8 pés (8′ 0″ / pé-direito residencial)" },
  { in: 100, desc: "100 polegadas = 8,33 pés (8′ 4″ / 254 cm)" },
  { in: 108, desc: "108 polegadas = Exatamente 9 pés (9′ 0″ / pé-direito alto)" },
];

function generateInchesTable() {
  const rows = [];
  for (let i = 1; i <= 200; i++) {
    const totalFeet = i / 12;
    const wholeFeet = Math.floor(i / 12);
    const remInches = i % 12;
    rows.push({
      inches: i,
      decimal: totalFeet.toFixed(4),
      feetInches: `${wholeFeet}′ ${remInches}″`,
      cm: (i * 2.54).toFixed(2),
    });
  }
  return rows;
}

const tableRows = generateInchesTable();

export default function PortugueseInchesToFeetPage() {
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
          Converta polegadas para pés decimais e pés com polegadas ao instante. 
          Inclui respostas rápidas para medidas populares e tabela completa pré-renderizada de 1 a 200 polegadas.
        </p>
      </header>

      {/* Calculadoras */}
      <section className="mb-12 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3">
            Conversor de Polegadas para Pés
          </h2>
          <InchesToFeetCalculator locale="pt" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-slate-900 mb-3">
            Conversor Inverso: Pés e Polegadas para Polegadas
          </h2>
          <FeetToInchesCalculator locale="pt" />
        </div>
      </section>

      {/* Medidas Populares */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Medidas Frequentes</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Polegadas para Pés (Valores Comuns)
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Referência Rápida</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POLEGADAS_POPULARES.map((item) => (
            <div
              key={item.in}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {item.in} polegadas
                </span>
                <span className="text-xs font-mono font-bold text-slate-900">
                  {(item.in / 12).toFixed(2)} ft
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Fórmula e Explicação */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Como Converter Polegadas para Pés
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
            <span className="font-bold text-blue-600">Fórmula:</span> Pés = Polegadas ÷ 12
          </div>
          <p>
            Um pé equivale a exatamente <strong>12 polegadas</strong>. Para converter qualquer quantidade de polegadas para pés decimais, divida o valor por 12.
          </p>
          <p className="font-semibold text-slate-900">
            Como expressar o resultado em pés e polegadas:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
            <li>Divida as polegadas por 12: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">75 ÷ 12 = 6 com resto 3</code></li>
            <li>O quociente inteiro (6) representa os <strong>pés</strong>.</li>
            <li>O resto (3) representa as <strong>polegadas restantes</strong>.</li>
            <li>Resultado final: <strong>75 polegadas = 6 pés e 3 polegadas (6′ 3″ ou 6,25 ft)</strong></li>
          </ol>
        </div>
      </section>

      {/* Pre-rendered Table 1 to 200 in */}
      <section className="mb-12">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Tabela de Conversão de Polegadas para Pés (1 a 200 polegadas)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Tabela pré-renderizada para consulta rápida, marcenaria e especificações de projetos.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="max-h-96 overflow-y-auto overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-2xs z-10">
                <tr>
                  <th className="px-4 py-3">Polegadas (in)</th>
                  <th className="px-4 py-3">Pés Decimais (ft)</th>
                  <th className="px-4 py-3">Pés e Polegadas (ft &amp; in)</th>
                  <th className="px-4 py-3">Milímetros / CM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-mono">
                {tableRows.map((row) => (
                  <tr key={row.inches} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-2 font-bold text-slate-900">{row.inches}″</td>
                    <td className="px-4 py-2 text-blue-600">{row.decimal} ft</td>
                    <td className="px-4 py-2 text-slate-800">{row.feetInches}</td>
                    <td className="px-4 py-2 text-slate-500">{row.cm} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection faqs={page.faqs} locale="pt" />

      {/* Related Tools */}
      <RelatedTools currentPath="/pt/converter/inches-to-feet/" locale="pt" />
    </div>
  );
}


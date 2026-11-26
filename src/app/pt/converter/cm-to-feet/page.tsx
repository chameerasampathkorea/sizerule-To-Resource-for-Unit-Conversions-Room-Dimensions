import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { CmToFeetCalculator } from "@/components/converters/CmToFeetCalculator";

const page = getPageData("pt-cm-to-feet");

export const metadata: Metadata = buildPageMetadata("pt-cm-to-feet");

const ALTURAS_POPULARES = [
  { cm: 60, desc: "60 cm para pés: Profundidade padrão de bancadas e pias (1′ 11,6″)" },
  { cm: 90, desc: "90 cm para pés: Altura padrão de bancadas de cozinha (2′ 11,4″)" },
  { cm: 150, desc: "150 cm para pés: Comprimento de banheira compacta / 4′ 11″" },
  { cm: 160, desc: "160 cm para pés: Estatura feminina média / 5′ 3″" },
  { cm: 165, desc: "165 cm para pés: Estatura feminina internacional / 5′ 5″" },
  { cm: 170, desc: "170 cm para pés: Altura comum de referência / 5′ 7″" },
  { cm: 175, desc: "175 cm para pés: Estatura masculina média / 5′ 9″" },
  { cm: 180, desc: "180 cm para pés: Estatura alta de referência / 5′ 11″" },
  { cm: 185, desc: "185 cm para pés: Estatura alta / 6′ 1″" },
  { cm: 190, desc: "190 cm para pés: Estatura atlética / 6′ 3″" },
  { cm: 200, desc: "200 cm para pés: Comprimento padrão de colchão / Vão de porta (6′ 6,7″)" },
  { cm: 213, desc: "213 cm para pés: Altura padrão de porta americana (7 pés exatos)" },
  { cm: 240, desc: "240 cm para pés: Altura padrão de pé-direito residencial (7′ 10,5″ / ~8 ft)" },
  { cm: 280, desc: "280 cm para pés: Pé-direito alto moderno / 9′ 2,2″" },
];

function generateTable() {
  const rows = [];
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

export default function PortugueseCmToFeetPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>📐 Conversor Métrico para Imperial</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Converta centímetros (cm) para pés decimais (ft) e pés com polegadas com máxima precisão. 
          Consulte alturas populares de pessoas e móveis ou utilize a tabela completa de 1 a 300 cm.
        </p>
      </header>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <CmToFeetCalculator locale="pt" />
      </section>

      {/* Alturas Populares */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 mb-1 border border-blue-200/60">
              <span>★ Medidas Frequentes</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Converter Centímetros em Pés (Alturas e Medidas Comuns)
            </h2>
          </div>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Conversões Populares</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ALTURAS_POPULARES.map((item) => (
            <div
              key={item.cm}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {item.cm} cm para pés
                </span>
                <span className="text-xs font-mono font-semibold text-slate-600">
                  {(item.cm / 30.48).toFixed(2)} ft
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
          Como Converter Centímetros em Pés e Polegadas
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 font-mono text-slate-800 text-sm">
            <span className="font-bold text-blue-600">Fórmula:</span> Pés = Centímetros ÷ 30,48
          </div>
          <p>
            Um pé internacional equivale exatamente a <strong>30,48 centímetros</strong> (ou 0,3048 metros). 
            Para converter qualquer medida de cm para pés decimais, divida o valor por 30,48.
          </p>
          <p className="font-semibold text-slate-900">
            Passo a passo: converter 180 cm para pés e polegadas:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
            <li>Converta cm em polegadas totais: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">180 ÷ 2,54 = 70,866 polegadas</code></li>
            <li>Calcule os pés inteiros: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">70,866 ÷ 12 = 5 pés inteiros</code></li>
            <li>Calcule as polegadas restantes: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">70,866 - (5 × 12) = 10,87 polegadas</code></li>
            <li>Resultado final: <strong>180 cm = 5′ 10,87″ (ou 5,9055 pés)</strong></li>
          </ol>
        </div>
      </section>

      {/* Pre-rendered Table 1 to 300 cm */}
      <section className="mb-12">
        <div className="mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Tabela de Conversão de CM para Pés e Polegadas (1 a 300 cm)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Tabela pré-renderizada para consulta rápida e impressões de arquitetura.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="max-h-96 overflow-y-auto overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-2xs z-10">
                <tr>
                  <th className="px-4 py-3">Centímetros (cm)</th>
                  <th className="px-4 py-3">Pés Decimais (ft)</th>
                  <th className="px-4 py-3">Pés e Polegadas (ft &amp; in)</th>
                  <th className="px-4 py-3">Polegadas Totais</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-mono">
                {fullTableRows.map((row) => (
                  <tr key={row.cm} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-2 font-bold text-slate-900">{row.cm} cm</td>
                    <td className="px-4 py-2 text-blue-600">{row.decimalFeet} ft</td>
                    <td className="px-4 py-2 text-slate-800">{row.feetInches}</td>
                    <td className="px-4 py-2 text-slate-500">{(row.cm / 2.54).toFixed(2)}″</td>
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
      <RelatedTools currentPath="/pt/converter/cm-to-feet/" locale="pt" />
    </div>
  );
}


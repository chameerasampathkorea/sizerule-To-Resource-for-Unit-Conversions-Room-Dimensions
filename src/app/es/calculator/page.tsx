import type { Metadata } from "next";
import Link from "next/link";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("es-calculator");

export const metadata: Metadata = buildPageMetadata("es-calculator");

const calculatorTools: ToolItem[] = [
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Calculadora de Metros Cuadrados",
    desc: "Calcula el área de habitaciones rectangulares, estancias en forma de L y ventanales. Conversión automática entre m² y sq ft, con estimación de cajas de tarima y botes de pintura.",
    tag: "Multiforma",
    stats: "Admite: Rectángulos, Formas en L y Miradores",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "Planificador 2D de Habitaciones",
    desc: "Herramienta visual interactiva. Arrastra, coloca y rota 90° camas King/Queen, sofás de 3 plazas, escritorios y mesas con avisos de holgura en tiempo real.",
    tag: "Interactivo 2D",
    stats: "Funciones: Rotación 90°, Vista CAD y Avisos",
  },
];

export default function SpanishCalculatorHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>🧮</span>
            <span>Calculadoras de Espacio y Superficie</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Calculadoras online para reformas del hogar y diseño de interiores. Calcula fácilmente metros cuadrados, presupuesto de pintura, tarima flotante y planifica la colocación de tus muebles en un plano 2D a escala.
          </p>
        </div>

        {/* Featured 2D Planner Banner */}
        <div className="mb-10 relative overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white shadow-md">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-100 mb-3">
              ★ Herramienta Destacada
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Planificador 2D Interactivo de Habitaciones
            </h2>
            <p className="mt-2 text-sm sm:text-base text-blue-100 leading-relaxed">
              Visualiza el espacio antes de mover muebles pesados. Introduce las medidas de tu habitación, rota elementos 90° con un clic o pulsando la tecla &quot;R&quot; y comprueba si los pasillos quedan holgados.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/tools/2d-room-layout-planner/"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50 active:scale-95 transition-all"
              >
                <span>Abrir Planificador 2D</span>
                <span>→</span>
              </Link>
              <span className="text-xs text-blue-200">
                100% Gratis • Sin registro previo
              </span>
            </div>
          </div>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={calculatorTools}
          searchPlaceholder="Buscar calculadoras (metros cuadrados, plano 2D, pintura, suelo)..."
          allLabel="Todas las Calculadoras"
          actionText="Abrir Herramienta"
          emptyStateText="No se encontraron herramientas con ese criterio."
        />

        {/* Material Estimation Guide */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Estimación de Materiales para Reformas
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Fórmulas habituales en reformas para calcular la cantidad de material según la superficie.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="text-2xl mb-2">🪵</div>
              <h3 className="text-sm font-bold text-slate-900">Suelos de Madera y Laminados</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                Añade un <strong>10%</strong> de margen de desperdicio por cortes en estancias rectangulares (o un <strong>15%</strong> para colocación en espiga).
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="text-2xl mb-2">🎨</div>
              <h3 className="text-sm font-bold text-slate-900">Pintura Plástica de Paredes</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                Un litro de pintura plástica cubre entre <strong>10 y 12 m²</strong> por mano. Aplica dos manos para una cobertura uniforme y duradera.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <div className="text-2xl mb-2">🧱</div>
              <h3 className="text-sm font-bold text-slate-900">Cerámica y Azulejos</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                Calcula un <strong>15%</strong> extra de material para cubrir recortes en esquinas, rodapiés y posibles roturas.
              </p>
            </div>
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

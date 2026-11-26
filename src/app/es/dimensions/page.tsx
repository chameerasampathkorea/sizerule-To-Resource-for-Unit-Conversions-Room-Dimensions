import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("es-dimensions");

export const metadata: Metadata = buildPageMetadata("es-dimensions");

const dimensionTools: ToolItem[] = [
  {
    href: "/es/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Medidas Estándar de Dormitorios",
    desc: "Dimensiones en metros y pies para dormitorio principal (recámara matrimonial), mediano, pequeño e infantil. Incluye calculadora interactiva de cama y holgura.",
    tag: "Dormitorio",
    stats: "Principal: 20 m² | Mediano: 13 m²",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Medidas de Baños Pequeños",
    desc: "Distribuciones mínimas para medio baño (aseo), baño de tres cuartos y baño principal con ducha a ras de suelo y distancias libres.",
    tag: "Baño",
    stats: "Inodoro: 38 cm lateral / 53 cm frontal",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Altura de Encimeras y Muebles de Cocina",
    desc: "Altura estándar de 91,4 cm (36″), salpicadero de 46 cm y alturas de islas y muebles altos según directrices de ergonomía y triángulo de trabajo.",
    tag: "Cocina",
    stats: "Encimera: 91 cm | Salpicadero: 46 cm",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Tamaño de TV y Distancia de Visión",
    desc: "Calcula las pulgadas ideales de tu televisor según la distancia desde la cama o sofá bajo normativas SMPTE 30° y altura de montaje.",
    tag: "Multimedia",
    stats: "Relación recomendada: Distancia ÷ 1,6",
  },
  {
    href: "/dimensions/dining-table-height/",
    icon: "🍽️",
    title: "Altura y Medidas de Mesas de Comedor",
    desc: "Medidas de mesas estándar (71–76 cm) vs barras y mostradores, espacio de 91 cm para apartar sillas y calculadora de capacidad de comensales.",
    tag: "Comedor",
    stats: "Paso de sillas: 91 cm de holgura",
  },
];

export default function SpanishDimensionsHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>📏</span>
            <span>Medidas Estándar y Normas Arquitectónicas</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Guías arquitectónicas con medidas estándar y pasos de circulación mínimos para dormitorios, baños, cocinas y salones. Planifica la distribución de tu casa respetando las normativas de habitabilidad.
          </p>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={dimensionTools}
          searchPlaceholder="Buscar guías (dormitorio, baño, cocina, mesa, televisor)..."
          allLabel="Todas las Guías"
          actionText="Ver Guía de Medidas"
          emptyStateText="No se encontraron guías con ese término de búsqueda."
        />

        {/* Quick Clearance Reference Summary */}
        <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Pasos Libres Clave en Arquitectura Residencial
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Distancias mínimas recomendadas para que transitar por las habitaciones sea seguro y cómodo.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Pasillos Principales
              </span>
              <p className="text-xl font-bold text-slate-900">90 cm (36″)</p>
              <p className="mt-1 text-xs text-slate-500">
                Paso libre principal entre muebles y tabiques para una circulación fluida.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Laterales de la Cama
              </span>
              <p className="text-xl font-bold text-slate-900">60–75 cm (24″–30″)</p>
              <p className="mt-1 text-xs text-slate-500">
                Espacio necesario a ambos lados para hacer la cama y abrir cajones cómodamente.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Sillas de Comedor
              </span>
              <p className="text-xl font-bold text-slate-900">90 cm (36″)</p>
              <p className="mt-1 text-xs text-slate-500">
                Distancia perimetral desde el borde de la mesa para apartar la silla y levantarse.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Espacio Frontal Inodoro
              </span>
              <p className="text-xl font-bold text-slate-900">53–75 cm (21″–30″)</p>
              <p className="mt-1 text-xs text-slate-500">
                Paso libre obligatorio frente a la taza según normativa de edificación residencial.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Salpicadero de Cocina
              </span>
              <p className="text-xl font-bold text-slate-900">46 cm (18″)</p>
              <p className="mt-1 text-xs text-slate-500">
                Espacio vertical entre la encimera y los armarios superiores para electrodomésticos.
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
                Centro de Pantalla TV
              </span>
              <p className="text-xl font-bold text-slate-900">105 cm (40″–42″)</p>
              <p className="mt-1 text-xs text-slate-500">
                Línea de visión a nivel de ojos sentado para no forzar las cervicales.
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

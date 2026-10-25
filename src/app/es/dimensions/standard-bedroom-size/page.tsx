import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { BedroomCalculator } from "@/components/calculators/BedroomCalculator";
import { SeoDiagram } from "@/components/SeoDiagram";

const page = getPageData("es-standard-bedroom-size");

export const metadata: Metadata = buildPageMetadata("es-standard-bedroom-size");

interface TipoHabitacion {
  nombre: string;
  emoji: string;
  badge: string;
  medidaFt: string;
  medidaM: string;
  areaSqFt: string;
  areaM2: string;
  camaRecomendada: string;
  descripcion: string;
}

const TIPOS_HABITACION: TipoHabitacion[] = [
  {
    nombre: "Dormitorio Principal (Master)",
    emoji: "👑",
    badge: "Espacioso",
    medidaFt: "14 × 16 ft",
    medidaM: "4,27 × 4,88 m",
    areaSqFt: "224 sq ft",
    areaM2: "20,8 m²",
    camaRecomendada: "King (193×203 cm) o Queen",
    descripcion:
      "La recámara principal de la vivienda. Ofrece espacio holgado para una cama King o Queen con dos mesitas de noche grandes, cómoda alta, armario empotrado y zona de vestidor o lectura.",
  },
  {
    nombre: "Dormitorio Mediano / Secundario",
    emoji: "🛏️",
    badge: "Más Común",
    medidaFt: "12 × 12 ft",
    medidaM: "3,66 × 3,66 m",
    areaSqFt: "144 sq ft",
    areaM2: "13,4 m²",
    camaRecomendada: "Queen (150×200 cm) o Matrimonial",
    descripcion:
      "El tamaño más equilibrado para cuartos de invitados, habitaciones juveniles o de adolescentes. Permite una cama Queen con 60 cm de paso a ambos lados y un escritorio o armario mediano.",
  },
  {
    nombre: "Dormitorio Pequeño / Individual",
    emoji: "🚪",
    badge: "Compacto",
    medidaFt: "10 × 10 ft",
    medidaM: "3,05 × 3,05 m",
    areaSqFt: "100 sq ft",
    areaM2: "9,3 m²",
    camaRecomendada: "Matrimonial (Full) o Individual (Twin)",
    descripcion:
      "Típico en apartamentos urbanos y pisos modernos. Funciona excelente con una cama individual o matrimonial pegada a una pared para maximizar el espacio libre para estudiar o guardar ropa.",
  },
  {
    nombre: "Dormitorio Infantil / Nursery",
    emoji: "🧸",
    badge: "Mínimo Funcional",
    medidaFt: "9 × 10 ft",
    medidaM: "2,74 × 3,05 m",
    areaSqFt: "90 sq ft",
    areaM2: "8,4 m²",
    camaRecomendada: "Cuna o Cama Individual (90×190 cm)",
    descripcion:
      "Ideal para niños pequeños, bebés o despachos en casa. Espacio suficiente para una cama individual de 90 cm, cambiador o mesita pequeña y armario empotrado.",
  },
];

const MEDIDAS_COLCHONES = [
  { nombre: "Individual (Twin)", ancho: 38, largo: 75, cmW: 97, cmL: 191, minHab: "2,1 × 3,0 m (6,5 m²)" },
  { nombre: "Individual XL (Twin XL)", ancho: 38, largo: 80, cmW: 97, cmL: 203, minHab: "2,1 × 3,2 m (7,0 m²)" },
  { nombre: "Matrimonial / Doble (Full)", ancho: 54, largo: 75, cmW: 137, cmL: 191, minHab: "2,7 × 3,0 m (8,5 m²)" },
  { nombre: "Queen (Estándar Matrimonio)", ancho: 60, largo: 80, cmW: 152, cmL: 203, minHab: "3,0 × 3,0 m (9,3 m²)" },
  { nombre: "King (Extra Grande)", ancho: 76, largo: 80, cmW: 193, cmL: 203, minHab: "3,6 × 3,6 m (13,4 m²)" },
  { nombre: "California King (Más Larga)", ancho: 72, largo: 84, cmW: 183, cmL: 213, minHab: "3,6 × 3,8 m (13,7 m²)" },
];

export default function SpanishStandardBedroomSizePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🛏️ Guía de Arquitectura e Interiorismo</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Medidas estándar para dormitorios principales, medianos, pequeños e infantiles en metros y pies.
          Comprueba si tu cama y muebles caben en tu habitación con nuestra calculadora interactiva a continuación.
        </p>
      </header>

      {/* Room Types Cards */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Tamaños Estándar de Habitaciones Residenciales
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {TIPOS_HABITACION.map((hab) => (
            <div
              key={hab.nombre}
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
                  {hab.nombre}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {hab.descripcion}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Dimensiones habituales:</span>
                  <span className="font-bold text-slate-800">{hab.medidaM} ({hab.medidaFt})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Superficie útil:</span>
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
          Calculadora de Superficie y Holgura de Cama
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Introduce el largo y ancho de tu habitación para calcular los metros cuadrados y verificar qué camas entran cómodamente.
        </p>
        <BedroomCalculator locale="es" />
      </section>

      {/* Mattress Dimensions Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Medidas de Colchones y Tamaño Mínimo de Habitación
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Calculado con 60 cm de paso perimetral</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Tamaño de Cama</th>
                <th className="px-5 py-3.5">Medida en cm (Ancho × Largo)</th>
                <th className="px-5 py-3.5">Medida en Pulgadas</th>
                <th className="px-5 py-3.5">Habitación Mínima Recomendada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MEDIDAS_COLCHONES.map((cama) => (
                <tr key={cama.nombre} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{cama.nombre}</td>
                  <td className="px-5 py-3 font-mono text-blue-600">{cama.cmW} × {cama.cmL} cm</td>
                  <td className="px-5 py-3 text-slate-600">{cama.ancho}″ × {cama.largo}″</td>
                  <td className="px-5 py-3 font-medium text-slate-800">{cama.minHab}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Visual Diagram */}
      <SeoDiagram type="bedroom" locale="es" />

      {/* Design Rules */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Reglas de Diseño y Códigos de Construcción
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">📏</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Norma Mínima IRC</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              El Código Residencial Internacional exige al menos <strong>6,5 m² (70 sq ft)</strong> de suelo y ningún ancho menor a 2,13 m para calificar legalmente como dormitorio.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚶</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Paso Libre de 60–75 cm</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Deja al menos <strong>60 a 75 cm</strong> de pasillo libre a los lados y al frente de la cama para circular, hacer la cama y abrir cajones de cómodas o armarios.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🪟</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Ventana de Evacuación</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Todo dormitorio debe contar con al menos una ventana exterior practicable de escape (área mínima de apertura de 0,53 m²) y ventilación natural.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection
        faqs={page.faqs}
        title="Preguntas Frecuentes sobre Medidas de Dormitorios"
        subtitle="Respuestas claras a dudas frecuentes sobre distribución, camas y metros cuadrados."
      />

      {/* Internal Linking Engine */}
      <RelatedTools currentPath="/es/dimensions/standard-bedroom-size/" locale="es" />
    </div>
  );
}

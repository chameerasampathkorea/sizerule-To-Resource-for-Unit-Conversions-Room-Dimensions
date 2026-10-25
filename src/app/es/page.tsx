import type { Metadata } from "next";
import Link from "next/link";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { FAQSection } from "@/components/FAQSection";

const page = getPageData("es-home");

export const metadata: Metadata = buildPageMetadata("es-home");

const conversores = [
  {
    href: "/es/converter/cm-to-feet/",
    icon: "📐",
    title: "CM a Pies y Pulgadas",
    desc: "Convierte centímetros a pies y pulgadas al instante con alturas populares (90cm, 150cm, 180cm, 213cm) y tabla de 1 a 300 cm.",
    tag: "Muy Popular",
  },
  {
    href: "/es/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM a Pulgadas",
    desc: "Calculadora precisa de centímetros a pulgadas con desglose en fracciones de pulgada (1/2, 1/4, 1/8) y fórmula explicada.",
    tag: "Esencial",
  },
  {
    href: "/es/converter/inches-to-feet/",
    icon: "📏",
    title: "Pulgadas a Pies",
    desc: "Convierte pulgadas a pies decimales y pies y pulgadas. Incluye tabla de referencia rápida de 1 a 200 pulgadas.",
    tag: "Rápido",
  },
];

const guiasMedidas = [
  {
    href: "/es/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Medidas Estándar de Dormitorios",
    desc: "Medidas para recámara principal, mediana, pequeña e infantil en metros y pies, con calculadora de holgura de cama.",
    tag: "Guía Completa",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Medidas de Baños Pequeños",
    desc: "Espacios mínimos y distancias de inodoro, lavabo y ducha para medios baños y baños completos.",
    tag: "Remodelación",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Altura de Encimeras de Cocina",
    desc: "Alturas estándar de barras, islas y armarios según directrices de ergonomía y triángulo de trabajo.",
    tag: "Ergonomía",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Tamaño de TV para Dormitorio",
    desc: "Calcula el tamaño óptimo de pantalla según distancia de visión y altura recomendada de montaje.",
    tag: "Distancia",
  },
  {
    href: "/dimensions/dining-table-height/",
    icon: "🍽️",
    title: "Altura y Medidas de Mesas de Comedor",
    desc: "Alturas estándar de mesas de comedor vs barras, y calculadora de comensales según medidas de la sala.",
    tag: "Comedor",
  },
];

const herramientasEspacio = [
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Calculadora de Metros Cuadrados",
    desc: "Calcula el área de habitaciones rectangulares, en forma de L y ventanales con estimación de tarima, baldosas y pintura.",
    tag: "Multiforma",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "Planificador 2D de Habitaciones",
    desc: "Diseñador visual interactivo. Arrastra camas, sofás, escritorios y mesas sobre el plano para verificar pasos libres.",
    tag: "Herramienta 2D",
  },
];

export default function SpanishHomePage() {
  return (
    <>
      <JsonLd page={page} />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-blue-50/70 via-slate-50 to-slate-50">
        <div className="relative mx-auto max-w-5xl px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-2xs mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
            </span>
            Calculadoras Online • 100% Gratis • Sin Registro
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Conversores de medidas de alta precisión, guías arquitectónicas de distribución de habitaciones
            y herramientas visuales para planificar tus reformas y muebles.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/es/converter/cm-to-feet/"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 hover:shadow-sm transition-all active:scale-[0.98]"
            >
              <span>Convertir CM a Pies</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/es/dimensions/standard-bedroom-size/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900 transition-all active:scale-[0.98]"
            >
              Medidas de Dormitorios
            </Link>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-16">
        
        {/* Banner Destacado Plano 2D */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-600 to-indigo-700 p-8 sm:p-10 text-white shadow-lg">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white mb-4">
              <span>✨ Aplicación Web Interactiva</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3">
              Planifica tu Habitación con el Diseñador 2D
            </h2>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6">
              Introduce las medidas de tu espacio, añade muebles habituales (cama King/Queen, sofá, mesa, escritorio)
              y arrástralos en tiempo real para comprobar el paso libre y el área ocupada.
            </p>
            <Link
              href="/tools/2d-room-layout-planner/"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50 transition-all active:scale-[0.98]"
            >
              <span>Abrir Diseñador 2D</span>
              <span>→</span>
            </Link>
          </div>
          <div className="absolute -right-8 -bottom-10 opacity-10 text-9xl select-none pointer-events-none hidden md:block">
            🏠
          </div>
        </section>

        {/* Sección Conversores */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Herramientas de Medida</span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                Conversores de Unidades
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-1 sm:mt-0">
              Fórmulas instantáneas y tablas precalculadas
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {conversores.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-2xl group-hover:bg-blue-50 transition-colors">
                      {c.icon}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-2xs font-semibold uppercase tracking-wider text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      {c.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {c.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>Abrir Conversor</span>
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Sección Medidas */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Arquitectura de Espacios</span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                Guías de Medidas y Distancias
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-1 sm:mt-0">
              Estándares de distribución y ergonomía
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guiasMedidas.map((d) => (
              <Link
                key={d.href}
                href={d.href}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-2xl group-hover:bg-blue-50 transition-colors">
                      {d.icon}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-2xs font-semibold uppercase tracking-wider text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                      {d.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {d.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>Ver Guía y Calculadora</span>
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Sección Calculadoras de Área */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Planificación Espacial</span>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
                Calculadoras de Superficie y Planos
              </h2>
            </div>
            <p className="text-sm text-slate-500 mt-1 sm:mt-0">
              Cálculo de metros cuadrados y visualización
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {herramientasEspacio.map((calc) => (
              <Link
                key={calc.href}
                href={calc.href}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-2xl group-hover:bg-blue-50 transition-colors">
                      {calc.icon}
                    </span>
                    <span className="rounded-md bg-blue-50 px-2 py-0.5 text-2xs font-semibold uppercase tracking-wider text-blue-700">
                      {calc.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {calc.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {calc.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>Abrir Herramienta</span>
                  <span className="group-hover:translate-x-1 transition-transform" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          faqs={page.faqs}
          title="Preguntas Frecuentes"
          subtitle="Respuestas rápidas a las consultas más habituales sobre medidas y conversiones."
        />
      </div>
    </>
  );
}

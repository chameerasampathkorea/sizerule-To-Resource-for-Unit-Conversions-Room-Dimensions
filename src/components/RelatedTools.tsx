import Link from "next/link";

interface RelatedTool {
  href: string;
  icon: string;
  title: string;
  desc: string;
}

const englishTools: RelatedTool[] = [
  {
    href: "/converter/inches-to-feet/",
    icon: "📏",
    title: "Inches to Feet Converter",
    desc: "Convert inches to decimal feet and feet & inches instantly.",
  },
  {
    href: "/converter/cm-to-feet/",
    icon: "📐",
    title: "CM to Feet & Inches",
    desc: "Convert centimeters to feet and inches with popular presets.",
  },
  {
    href: "/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM to Inches Converter",
    desc: "Accurate centimeter to inch calculator with formula.",
  },
  {
    href: "/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Standard Bedroom Sizes",
    desc: "Master, medium, small & kids room dimensions guide.",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Bathroom Dimensions Guide",
    desc: "Average & small bathroom sizes with clearance checker.",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Kitchen Counter Height",
    desc: "Standard countertop, island & cabinet height guide.",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Bedroom TV Size Guide",
    desc: "Viewing distance to ideal TV size calculator.",
  },
  {
    href: "/dimensions/dining-table-height/",
    icon: "🍽️",
    title: "Dining Table Height Guide",
    desc: "Table height, size & seating capacity calculator.",
  },
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Room Square Footage Calculator",
    desc: "Multi-shape area calculator with flooring & paint estimates.",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "2D Room Layout Planner",
    desc: "Drag & drop furniture onto a scaled room floor plan.",
  },
];

const spanishTools: RelatedTool[] = [
  {
    href: "/es/converter/cm-to-feet/",
    icon: "📐",
    title: "CM a Pies y Pulgadas",
    desc: "Convierte centímetros a pies y pulgadas al instante con tabla completa.",
  },
  {
    href: "/es/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM a Pulgadas",
    desc: "Calculadora exacta de centímetros a pulgadas con fracciones.",
  },
  {
    href: "/es/converter/inches-to-feet/",
    icon: "📏",
    title: "Pulgadas a Pies",
    desc: "Convierte pulgadas a pies decimales y pies y pulgadas.",
  },
  {
    href: "/es/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Medidas de Dormitorios",
    desc: "Guía de tamaños de habitaciones con visualizador de cama.",
  },
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Calculadora de Metros Cuadrados",
    desc: "Calcula áreas rectangulares y en L con cálculo de suelo y pintura.",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "Planificador 2D de Habitaciones",
    desc: "Diseña tu habitación arrastrando muebles sobre un plano a escala.",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Medidas de Baños Pequeños",
    desc: "Dimensiones mínimas y distribución para medios baños y baños completos.",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Altura de Encimeras de Cocina",
    desc: "Altura estándar de barras, islas y muebles de cocina.",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Tamaño de TV para Dormitorio",
    desc: "Calcula la distancia de visión y el tamaño óptimo de pantalla.",
  },
];

interface RelatedToolsProps {
  /** The href of the current page so it's excluded from the list */
  currentPath: string;
  /** Maximum number of tools to show (default: 6) */
  max?: number;
  locale?: "en" | "es";
}

export function RelatedTools({
  currentPath,
  max = 6,
  locale = "en",
}: RelatedToolsProps) {
  const isEs = locale === "es";
  const sourceTools = isEs ? spanishTools : englishTools;

  const tools = sourceTools
    .filter((t) => t.href !== currentPath)
    .slice(0, max);

  return (
    <section className="mt-14 pt-8 border-t border-slate-200">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
          {isEs ? "Más Herramientas" : "Explore More"}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1">
          {isEs ? "Calculadoras y Guías Relacionadas" : "Related Calculators & Guides"}
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          {isEs
            ? "Más herramientas gratuitas para conversiones, medidas y planificación de espacios."
            : "More free tools to help with measurements, room planning, and space optimization."}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs hover:shadow-xs hover:border-blue-300 transition-all duration-200"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-lg group-hover:bg-blue-50 transition-colors">
              {tool.icon}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                {tool.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 leading-relaxed line-clamp-2">
                {tool.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

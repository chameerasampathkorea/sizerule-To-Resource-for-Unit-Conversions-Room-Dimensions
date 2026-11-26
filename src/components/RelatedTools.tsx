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
    href: "/converter/meters-to-feet/",
    icon: "⚡",
    title: "Meters to Feet Converter",
    desc: "Instant meters to feet & inches calculator with 1–100m table.",
  },
  {
    href: "/converter/mm-to-inches/",
    icon: "🔬",
    title: "MM to Inches Converter",
    desc: "Millimeters to fractional & decimal inches for hardware and tiles.",
  },
  {
    href: "/calculator/tile-calculator/",
    icon: "🧱",
    title: "Room Tile Calculator",
    desc: "Calculate exact tiles, boxes, and 10% wastage for floors & walls.",
  },
  {
    href: "/calculator/paint-calculator/",
    icon: "🎨",
    title: "Wall Paint Calculator",
    desc: "Estimate paint gallons, liters, and coats for walls and ceilings.",
  },
  {
    href: "/dimensions/rug-size-for-living-room/",
    icon: "🛋️",
    title: "Living Room Rug Size Guide",
    desc: "5x8, 8x10 & 9x12 rug placement rules with sofa visualizer.",
  },
  {
    href: "/dimensions/king-vs-queen-bed-dimensions/",
    icon: "👑",
    title: "King vs Queen Bed Dimensions",
    desc: "Complete mattress comparison in inches, feet, cm, and room fit.",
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

const portugueseTools: RelatedTool[] = [
  {
    href: "/pt/converter/cm-to-feet/",
    icon: "📐",
    title: "CM para Pés e Polegadas",
    desc: "Converta centímetros em pés e polegadas com tabela completa de 1 a 300 cm.",
  },
  {
    href: "/pt/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM para Polegadas",
    desc: "Calculadora exata de centímetros para polegadas com frações de marcenaria.",
  },
  {
    href: "/pt/converter/inches-to-feet/",
    icon: "📏",
    title: "Polegadas para Pés",
    desc: "Converta polegadas para pés decimais e pés com polegadas.",
  },
  {
    href: "/pt/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Tamanho Padrão de Quarto",
    desc: "Medidas de quarto de casal, solteiro e suíte master com simulador de cama.",
  },
  {
    href: "/pt/converter/",
    icon: "⚡",
    title: "Todos os Conversores",
    desc: "Hub completo de ferramentas de conversão de comprimento e distância.",
  },
  {
    href: "/pt/dimensions/",
    icon: "📐",
    title: "Guia de Medidas Residenciais",
    desc: "Espaços mínimos, vãos de circulação e ergonomia arquitetônica.",
  },
  {
    href: "/pt/calculator/",
    icon: "🧮",
    title: "Calculadoras de Área",
    desc: "Cálculo de metros quadrados, pisos, tintas e superfícies residenciais.",
  },
];

const germanTools: RelatedTool[] = [
  {
    href: "/de/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM in Zoll Umrechnen",
    desc: "Präziser Rechner für Zentimeter in Zoll mit Handwerker-Brüchen (1/2, 1/4, 1/8).",
  },
  {
    href: "/de/converter/cm-to-feet/",
    icon: "📐",
    title: "CM in Fuß & Zoll",
    desc: "Zentimeter in Fuß und Zoll mit Tabelle für Körpergrößen und Raumhöhen.",
  },
  {
    href: "/de/converter/inches-to-feet/",
    icon: "📏",
    title: "Zoll in Fuß Umrechnen",
    desc: "Zoll in Dezimalfuß und Fuß mit Zoll sofort umrechnen.",
  },
  {
    href: "/de/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Standard Schlafzimmergröße",
    desc: "Raummaße für Elternschlafzimmer, Doppelbett und Gästezimmer mit Abstandsrechner.",
  },
  {
    href: "/de/converter/",
    icon: "⚡",
    title: "Alle Einheitenrechner",
    desc: "Übersicht aller Umrechnungswerkzeuge für Handwerk und Architektur.",
  },
  {
    href: "/de/dimensions/",
    icon: "📐",
    title: "Raummaße & Abstände",
    desc: "Architekturstandards für Möbelabstände, Küchenhöhen und Durchgänge.",
  },
  {
    href: "/de/calculator/",
    icon: "🧮",
    title: "Flächen- & Raumrechner",
    desc: "Quadratmeter, Fliesenbedarf und Wandfarben für die Renovierung berechnen.",
  },
];

interface RelatedToolsProps {
  /** The href of the current page so it's excluded from the list */
  currentPath: string;
  /** Maximum number of tools to show (default: 6) */
  max?: number;
  locale?: "en" | "es" | "pt" | "de";
}

export function RelatedTools({
  currentPath,
  max = 6,
  locale = "en",
}: RelatedToolsProps) {
  let sourceTools = englishTools;
  if (locale === "es") sourceTools = spanishTools;
  else if (locale === "pt") sourceTools = portugueseTools;
  else if (locale === "de") sourceTools = germanTools;

  const tools = sourceTools
    .filter((t) => t.href !== currentPath)
    .slice(0, max);

  const headingText = {
    en: {
      sub: "Explore More",
      title: "Related Calculators & Guides",
      desc: "More free tools to help with measurements, room planning, and space optimization.",
    },
    es: {
      sub: "Más Herramientas",
      title: "Calculadoras y Guías Relacionadas",
      desc: "Más herramientas gratuitas para conversiones, medidas y planificación de espacios.",
    },
    pt: {
      sub: "Mais Ferramentas",
      title: "Calculadoras e Guias Relacionados",
      desc: "Ferramentas gratuitas para conversões de medidas, planejamento e reformas.",
    },
    de: {
      sub: "Weitere Werkzeuge",
      title: "Passende Rechner & Ratgeber",
      desc: "Kostenlose Werkzeuge für Maßumrechnungen, Raumplanung und Renovierungen.",
    },
  }[locale] || {
    sub: "Explore More",
    title: "Related Calculators & Guides",
    desc: "More free tools to help with measurements, room planning, and space optimization.",
  };

  return (
    <section className="mt-14 pt-8 border-t border-slate-200">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
          {headingText.sub}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1">
          {headingText.title}
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          {headingText.desc}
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

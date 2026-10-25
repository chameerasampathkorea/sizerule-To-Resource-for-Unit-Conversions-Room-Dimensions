import React from "react";
import Image from "next/image";

export type DiagramType =
  | "bedroom"
  | "bathroom"
  | "kitchen"
  | "tv-size"
  | "dining-table";

interface SeoDiagramProps {
  type: DiagramType;
  locale?: "en" | "es";
  className?: string;
}

interface DiagramMeta {
  src: string;
  alt: string;
  caption: string;
  sourceText: string;
  title: string;
}

const DIAGRAM_CONFIGS: Record<DiagramType, { en: DiagramMeta; es: DiagramMeta }> = {
  bedroom: {
    en: {
      src: "/diagrams/bedroom-bed-sizes.svg",
      alt: "Standard mattress dimensions and room scale comparison diagram showing King, Queen, Full, and Twin bed clearances",
      caption:
        "Figure 1.1: Architectural mattress dimensions (King, Queen, Full, Twin) compared with standard walking clearances and minimum room square footage requirements.",
      sourceText: "IRC Residential Code & Architectural Standards",
      title: "Standard Bedroom & Mattress Sizing Diagram",
    },
    es: {
      src: "/diagrams/bedroom-bed-sizes.svg",
      alt: "Diagrama comparativo de medidas de colchones estándar (King, Queen, Matrimonial, Individual) y espacio libre en dormitorios",
      caption:
        "Figura 1.1: Medidas arquitectónicas de colchones (King, Queen, Matrimonial, Individual) con pasos de circulación estándar y superficie mínima recomendada.",
      sourceText: "Normativa de Edificación Residencial IRC",
      title: "Diagrama de Medidas de Dormitorio y Colchones",
    },
  },
  bathroom: {
    en: {
      src: "/diagrams/bathroom-clearance.svg",
      alt: "Small bathroom minimum clearances diagram showing toilet, sink, and walk-in shower spacing",
      caption:
        "Figure 1.2: Minimum bathroom layout clearances for toilet (15″ center-to-wall), vanity (30″ width), and shower (36×36″ pan) under NKBA guidelines.",
      sourceText: "NKBA & IRC Building Code Guidelines",
      title: "Bathroom Minimum Clearance Standards",
    },
    es: {
      src: "/diagrams/bathroom-clearance.svg",
      alt: "Diagrama de distancias mínimas y espacio libre de baño (inodoro, lavabo y ducha a ras de suelo)",
      caption:
        "Figura 1.2: Espacios libres mínimos en baños: inodoro (38 cm a la pared), lavabo (76 cm de ancho) y ducha mínima (91×91 cm) según código NKBA.",
      sourceText: "Normas de Baño NKBA e IRC",
      title: "Diagrama de Espacios Mínimos de Baño",
    },
  },
  kitchen: {
    en: {
      src: "/diagrams/kitchen-counter-height.svg",
      alt: "Kitchen countertop and upper cabinet ergonomic height side elevation diagram showing standard 36-inch height and 18-inch backsplash gap",
      caption:
        "Figure 1.3: Side elevation profile of standard 36-inch (91.4 cm) kitchen countertops, 18-inch backsplash appliance gap, and 84-inch wall cabinet alignment.",
      sourceText: "NKBA Kitchen Planning Standards",
      title: "Kitchen Counter Height & Elevation Diagram",
    },
    es: {
      src: "/diagrams/kitchen-counter-height.svg",
      alt: "Diagrama de elevación lateral de encimera de cocina estándar de 91 cm (36 pulgadas), salpicadero de 46 cm y muebles altos",
      caption:
        "Figura 1.3: Elevación ergonómica de encimera de 91,4 cm (36 pulgadas), espacio de salpicadero de 46 cm y alineación de armarios superiores.",
      sourceText: "Estándares Ergonómicos NKBA",
      title: "Diagrama de Alturas de Encimera de Cocina",
    },
  },
  "tv-size": {
    en: {
      src: "/diagrams/tv-viewing-distance.svg",
      alt: "TV size to viewing distance angle diagram with SMPTE 30-degree standards and 42-inch seated eye level mounting line",
      caption:
        "Figure 1.4: Viewing distance to ideal screen size chart (SMPTE 30° / THX 40° field of view) and seated 42-inch eye level mounting line for bedrooms.",
      sourceText: "SMPTE & THX Home Theater Standards",
      title: "TV Size & Viewing Distance Angle Diagram",
    },
    es: {
      src: "/diagrams/tv-viewing-distance.svg",
      alt: "Diagrama de distancia de visión a tamaño de televisor y altura de montaje según estándares SMPTE de 30 grados",
      caption:
        "Figura 1.4: Relación entre distancia de visión en metros/pies y tamaño de pantalla en pulgadas, con línea de visión sentada a 105 cm.",
      sourceText: "Estándares Audiovisuales SMPTE & THX",
      title: "Diagrama de Distancia de TV y Ángulo de Visión",
    },
  },
  "dining-table": {
    en: {
      src: "/diagrams/dining-table-clearance.svg",
      alt: "Dining table clearance diagram showing 36-inch minimum perimeter chair pull-out and 42-inch walking path",
      caption:
        "Figure 1.5: Dining room seating clearance showing 36-inch (91 cm) chair pushback zone and 42-to-48-inch natural walking paths around the table.",
      sourceText: "Architectural Graphic Standards",
      title: "Dining Table Perimeter Clearance Diagram",
    },
    es: {
      src: "/diagrams/dining-table-clearance.svg",
      alt: "Diagrama de espacio perimetral de mesa de comedor y paso libre de 91 cm para sillas",
      caption:
        "Figura 1.5: Zona perimetral de 91 cm (36 pulgadas) para mover sillas de comedor y pasillos de 107 a 122 cm para transitar cómodamente.",
      sourceText: "Normas de Diseño Arquitectónico",
      title: "Diagrama de Paso Libre de Mesa de Comedor",
    },
  },
};

export function SeoDiagram({
  type,
  locale = "en",
  className = "",
}: SeoDiagramProps) {
  const meta = DIAGRAM_CONFIGS[type][locale] || DIAGRAM_CONFIGS[type].en;

  return (
    <figure
      className={`my-10 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 sm:p-5 shadow-xs ${className}`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3 px-1">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-600 text-xs font-bold">
            📐
          </span>
          <span className="text-xs sm:text-sm font-bold text-slate-800">
            {meta.title}
          </span>
        </div>
        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider hidden sm:inline">
          Architectural Schematic
        </span>
      </div>

      <div className="relative w-full overflow-hidden rounded-xl bg-slate-50 border border-slate-100">
        <Image
          src={meta.src}
          alt={meta.alt}
          width={800}
          height={500}
          className="w-full h-auto object-contain"
          priority={false}
          loading="lazy"
        />
      </div>

      <figcaption className="mt-3.5 border-t border-slate-100 pt-3 text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 px-1 leading-relaxed">
        <span>{meta.caption}</span>
        <span className="shrink-0 font-medium text-slate-400 text-[11px]">
          Ref: {meta.sourceText}
        </span>
      </figcaption>
    </figure>
  );
}

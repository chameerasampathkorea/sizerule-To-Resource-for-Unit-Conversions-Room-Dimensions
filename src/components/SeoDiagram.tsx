import React from "react";
import Image from "next/image";

export type DiagramType =
  | "bedroom"
  | "bathroom"
  | "kitchen"
  | "tv-size"
  | "dining-table"
  | "rug"
  | "mattress";

interface SeoDiagramProps {
  type: DiagramType;
  locale?: "en" | "es" | "pt" | "de";
  className?: string;
}

interface DiagramMeta {
  src: string;
  alt: string;
  caption: string;
  sourceText: string;
  title: string;
}

const DIAGRAM_CONFIGS: Record<DiagramType, Record<string, DiagramMeta>> = {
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
    pt: {
      src: "/diagrams/bedroom-bed-sizes.svg",
      alt: "Diagrama comparativo de tamanhos de colchão padrão (King, Queen, Casal, Solteiro) e circulação no quarto",
      caption:
        "Figura 1.1: Dimensões arquitetônicas de colchões (King, Queen, Casal, Solteiro) com circulações mínimas recomendadas.",
      sourceText: "Normas de Arquitetura Residencial e Medidas Padrão",
      title: "Diagrama de Medidas de Quarto e Colchões",
    },
    de: {
      src: "/diagrams/bedroom-bed-sizes.svg",
      alt: "Vergleichsdiagramm für Standardbettgrößen (King, Queen, Doppelbett, Einzelbett) und Mindestabstände im Schlafzimmer",
      caption:
        "Abbildung 1.1: Standardmaße für Matratzen (King, Queen, Doppelbett, Einzelbett) mit empfohlenen Durchgangsbreiten und Mindestgrundrissen.",
      sourceText: "Architekturstandards & Wohnbaunormen",
      title: "Standard-Schlafzimmermaße & Bettengrößen-Diagramm",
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
  rug: {
    en: {
      src: "/diagrams/living-room-rug-sizes.svg",
      alt: "Living room rug size and placement diagram comparing 5x8, 8x10, and 9x12 layouts with 84-inch sofa",
      caption:
        "Figure 1.6: Standard living room area rug placement guide comparing All-Legs-Off (5×8 ft), Front-Legs-Only (8×10 ft), and All-Legs-On (9×12 ft) furniture layouts.",
      sourceText: "Interior Design Society & Architectural Standards",
      title: "Living Room Rug Sizing & Placement Diagram",
    },
    es: {
      src: "/diagrams/living-room-rug-sizes.svg",
      alt: "Diagrama de medidas y colocación de alfombras en salón (5x8, 8x10 y 9x12 pies con sofá de 84 pulgadas)",
      caption:
        "Figura 1.6: Guía de colocación de alfombras de salón comparando patas fuera (5×8 ft), patas delanteras sobre alfombra (8×10 ft) y todos los muebles sobre alfombra (9×12 ft).",
      sourceText: "Estándares de Diseño de Interiores",
      title: "Diagrama de Tamaños y Distribución de Alfombras",
    },
    pt: {
      src: "/diagrams/living-room-rug-sizes.svg",
      alt: "Diagrama de tamanhos e posicionamento de tapetes na sala de estar (5x8, 8x10 e 9x12 pés)",
      caption:
        "Figura 1.6: Guia de disposição de tapetes na sala de estar: pés fora (5×8 ft), pés dianteiros sobre o tapete (8×10 ft) e todos os pés sobre o tapete (9×12 ft).",
      sourceText: "Normas de Design de Interiores",
      title: "Diagrama de Tamanho de Tapete para Sala",
    },
    de: {
      src: "/diagrams/living-room-rug-sizes.svg",
      alt: "Teppichgrößen und Platzierungsdiagramm für das Wohnzimmer (5x8, 8x10 und 9x12 Fuß)",
      caption:
        "Abbildung 1.6: Leitfaden zur Teppichplatzierung im Wohnzimmer: Alle Beine abseits (5×8 ft), Vorderbeine auf dem Teppich (8×10 ft) und alle Möbel auf dem Teppich (9×12 ft).",
      sourceText: "Innenarchitektur & Raumgestaltungsstandards",
      title: "Wohnzimmer-Teppichgrößen & Platzierungs-Diagramm",
    },
  },
  mattress: {
    en: {
      src: "/diagrams/mattress-size-comparison.svg",
      alt: "Complete mattress size comparison diagram showing King, California King, Queen, Full, and Twin dimensions and walkway clearances",
      caption:
        "Figure 1.7: Comprehensive mattress comparison chart comparing King (76×80″), California King (72×84″), Queen (60×80″), Full (54×75″), and Twin (38×75″) with 30-to-36-inch walking clearances.",
      sourceText: "International Sleep Products Association (ISPA) & IRC Codes",
      title: "Mattress Dimensions & Bedroom Scale Diagram",
    },
    es: {
      src: "/diagrams/mattress-size-comparison.svg",
      alt: "Diagrama completo de medidas de colchones: King, California King, Queen, Matrimonial y Twin con distancias de paso",
      caption:
        "Figura 1.7: Comparación exhaustiva de dimensiones de colchones (King, Cal King, Queen, Matrimonial, Individual) y pasillos mínimos de 76 a 91 cm.",
      sourceText: "Normas Internacionales de Productos del Descanso (ISPA)",
      title: "Diagrama Comparativo de Medidas de Colchones",
    },
    pt: {
      src: "/diagrams/mattress-size-comparison.svg",
      alt: "Diagrama comparativo de tamanhos de colchão: King, Cal King, Queen, Casal e Solteiro",
      caption:
        "Figura 1.7: Comparativo de colchões (King, Cal King, Queen, Casal e Solteiro) com circulações mínimas recomendadas.",
      sourceText: "Padrões de Medidas ISPA e Normas Residenciais",
      title: "Diagrama de Comparação de Medidas de Colchões",
    },
    de: {
      src: "/diagrams/mattress-size-comparison.svg",
      alt: "Vollständiges Matratzengrößen-Vergleichsdiagramm für King, California King, Queen, Full und Twin",
      caption:
        "Abbildung 1.7: Detaillierter Vergleich der Matratzenmaße (King, Cal King, Queen, Full, Twin) mit 76–91 cm Durchgangsbreiten.",
      sourceText: "Internationale Standards für Schlafprodukte & Wohnnormen",
      title: "Matratzen-Größenvergleich & Raummaß-Diagramm",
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
          height={type === "kitchen" ? 570 : 500}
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

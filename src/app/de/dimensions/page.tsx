import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("de-dimensions");

export const metadata: Metadata = buildPageMetadata("de-dimensions");

const dimensionTools: ToolItem[] = [
  {
    href: "/de/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Standard Schlafzimmergröße & Raummaße",
    desc: "Raummaße in Metern und Fuß für Elternschlafzimmer (20 m²), mittlere Schlafzimmer (13 m²), Gäste- und Kinderzimmer. Inklusive interaktivem Betten-Abstandsplaner.",
    tag: "Schlafzimmer",
    stats: "Elternschlafzimmer: 20 m² | Mittel: 13 m²",
  },
  {
    href: "/dimensions/rug-size-for-living-room/",
    icon: "🛋️",
    title: "Teppichgrößen fürs Wohnzimmer",
    desc: "Platzierungsregeln für Teppiche (5×8, 8×10 und 9×12 ft). Interaktiver Sofa-Visualisierer und Mindestabstände zu Wänden und Parkett.",
    tag: "Wohnzimmer",
    stats: "Regel: 15–20 cm Teppichüberstand links & rechts",
  },
  {
    href: "/dimensions/king-vs-queen-bed-dimensions/",
    icon: "👑",
    title: "King vs Queen Bettmaße im Vergleich",
    desc: "Vollständige Matratzentabelle (King, Cal King, Queen, Doppelbett, Einzelbett) in Zentimetern, Zoll und Fuß mit Mindestraumabmessungen.",
    tag: "Matratzen",
    stats: "King ist 41 cm breiter als ein Queen-Bett",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Kleine Badezimmer Grundrisse",
    desc: "Funktionale Grundrisse für Gäste-WCs und Kompaktbäder. Mindestabstände für WC, Waschbecken und Duschkabinen nach DIN-Norm.",
    tag: "Badezimmer",
    stats: "WC-Abstand: mind. 20 cm seitlich / 60 cm vorn",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Küchen-Arbeitshöhen & Ergonomie",
    desc: "Standardhöhen von 90 bis 92 cm für Arbeitsplatten, 45 bis 50 cm Nischenhöhe für Oberschränke und ergonomisches Arbeitsdreieck.",
    tag: "Küche",
    stats: "Arbeitsplatte: 90–92 cm | Nische: 45–50 cm",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Ideale TV-Größe & Betrachtungsabstand",
    desc: "Berechnen Sie die perfekte Bildschirmdiagonale in Zoll anhand des Abstands zum Sofa oder Bett gemäß SMPTE- und THX-Richtlinien.",
    tag: "Heimkino",
    stats: "Empfehlung: Abstand (cm) ÷ 4 für Bildschirmzoll",
  },
  {
    href: "/dimensions/dining-table-height/",
    icon: "🍽️",
    title: "Esstisch-Höhen & Stuhl-Freiräume",
    desc: "Standard-Esstischhöhe (75 cm) versus Bartresen und Kücheninseln, 90 cm Stuhl-Auszugsbereich und Sitzplatz-Rechner.",
    tag: "Esszimmer",
    stats: "Bewegungsfläche: 90 cm rund um den Esstisch",
  },
];

export default function GermanDimensionsHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>📏</span>
            <span>Architektur-Guides & Ergonomie</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Architektonische Leitfäden mit Standardmaßen, empfohlenen Bewegungsflächen und ergonomischen Regeln für Schlafzimmer, Wohnzimmer, Bäder und Küchen.
          </p>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={dimensionTools}
          searchPlaceholder="Raum- & Möbelmaße suchen (z. B. Schlafzimmer, Bett, Bad, Tisch)..."
          actionText="Maße prüfen"
          allLabel="Alle Raummaße"
          emptyStateText="Kein passender Maß-Guide gefunden."
        />

        {/* FAQs */}
        <FAQSection faqs={page.faqs} locale="de" />
      </main>
    </>
  );
}


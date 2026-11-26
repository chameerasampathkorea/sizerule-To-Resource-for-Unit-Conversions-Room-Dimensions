import type { Metadata } from "next";
import Link from "next/link";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { CategoryHubClient, type ToolItem } from "@/components/CategoryHubClient";

const page = getPageData("de-calculator");

export const metadata: Metadata = buildPageMetadata("de-calculator");

const calculatorTools: ToolItem[] = [
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Quadratmeter-Rechner (m² & sq ft)",
    desc: "Berechnen Sie die Fläche rechteckiger und L-förmiger Räume sowie Balkone. Automatische Umrechnung zwischen Quadratmetern und Quadratfuß mit Boden- und Sockelleistenbedarf.",
    tag: "Quadratmeter",
    stats: "Unterstützt: Rechteckige Räume, L-Form & Sockelleisten",
  },
  {
    href: "/calculator/tile-calculator/",
    icon: "🧱",
    title: "Fliesenrechner für Boden & Wand",
    desc: "Exakte Fliesenanzahl, Paketbedarf, Fugenbreite und 10% bis 15% Verschnittreserve für jede Raum- und Fliesengröße ermitteln.",
    tag: "Fliesen & Boden",
    stats: "Unterstützt: Fugenbreite, Verschnittreserve & Paketberechnung",
  },
  {
    href: "/calculator/paint-calculator/",
    icon: "🎨",
    title: "Wandfarben-Rechner",
    desc: "Reine Streichfläche für Wände und Decken mit automatischem Abzug von Türen und Fenstern berechnen. Ermittelt Liter und Gallonen für 1 oder 2 Anstriche.",
    tag: "Malerarbeiten",
    stats: "Unterstützt: Liter & Gallonen, 1 oder 2 Anstriche, Tür-/Fensterabzug",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "Interaktiver 2D-Raumplaner",
    desc: "Interaktives Planungstool im Browser. King- und Queen-Betten, Sofas, Tische und Schreibtische maßstabsgetreu platzieren, drehen und Bewegungsflächen prüfen.",
    tag: "Interaktiver Planer",
    stats: "Funktionen: 90°-Drehung, CAD-Raster & Abstandsregeln",
  },
];

export default function GermanCalculatorHubPage() {
  return (
    <>
      <JsonLd page={page} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Breadcrumbs items={page.breadcrumbs} />

        {/* Hero Header */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-3">
            <span>🧮</span>
            <span>Flächen- & Materialrechner</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.h1}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
            Kostenlose Online-Rechner für Renovierung, Bodenbeläge und Möbelplanung.
            Berechnen Sie Raumflächen in Quadratmetern, Fliesenpakete und exakten Farbbedarf mit handwerklicher Präzision.
          </p>
        </div>

        {/* Featured 2D Planner Banner */}
        <div className="mb-10 relative overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white shadow-md">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-blue-100 mb-3">
              ★ Empfohlenes Planungstool
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Interaktiver 2D-Raumplaner
            </h2>
            <p className="mt-2 text-sm sm:text-base text-blue-100 leading-relaxed">
              Zeichnen Sie Ihren Raum maßstabsgetreu im Browser, platzieren Sie Betten, Sofas und Tische und testen Sie Laufwege, bevor Sie Möbel bestellen.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/tools/2d-room-layout-planner/"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-blue-700 shadow-sm hover:bg-blue-50 transition-all hover:scale-105 active:scale-95"
              >
                <span>Raumplaner öffnen</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Client Search and Tool Grid */}
        <CategoryHubClient
          tools={calculatorTools}
          searchPlaceholder="Rechner suchen (z. B. Quadratmeter, Fliesen, Wandfarbe, Grundriss)..."
          actionText="Jetzt berechnen"
          allLabel="Alle Rechner"
          emptyStateText="Kein passender Rechner gefunden."
        />

        {/* FAQs */}
        <FAQSection faqs={page.faqs} locale="de" />
      </main>
    </>
  );
}


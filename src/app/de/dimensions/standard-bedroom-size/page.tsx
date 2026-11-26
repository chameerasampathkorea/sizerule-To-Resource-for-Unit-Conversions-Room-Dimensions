import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { RelatedTools } from "@/components/RelatedTools";
import { BedroomCalculator } from "@/components/calculators/BedroomCalculator";
import { SeoDiagram } from "@/components/SeoDiagram";

const page = getPageData("de-standard-bedroom-size");

export const metadata: Metadata = buildPageMetadata("de-standard-bedroom-size");

interface ZimmerTyp {
  name: string;
  emoji: string;
  badge: string;
  masseFt: string;
  masseM: string;
  flaecheSqFt: string;
  flaecheM2: string;
  bettEmpfehlung: string;
  beschreibung: string;
}

const ZIMMER_TYPEN: ZimmerTyp[] = [
  {
    name: "Elternschlafzimmer (Master Bedroom)",
    emoji: "👑",
    badge: "Großzügig",
    masseFt: "14 × 16 ft",
    masseM: "4,27 × 4,88 m",
    flaecheSqFt: "224 sq ft",
    flaecheM2: "20,8 m²",
    bettEmpfehlung: "King (180/193×200 cm) oder Queen",
    beschreibung:
      "Das Hauptschlafzimmer des Hauses oder der Wohnung. Bietet reichlich Platz für ein King- oder Queen-Bett mit zwei breiten Nachttischen, großem Kleiderschrank oder Ankleidebereich und gemütlicher Sitzecke.",
  },
  {
    name: "Mittleres Schlafzimmer / Jugendzimmer",
    emoji: "🛏️",
    badge: "Am Häufigsten",
    masseFt: "12 × 12 ft",
    masseM: "3,66 × 3,66 m",
    flaecheSqFt: "144 sq ft",
    flaecheM2: "13,4 m²",
    bettEmpfehlung: "Queen (160×200 cm) oder Doppelbett (140×200 cm)",
    beschreibung:
      "Die beliebteste und vielseitigste Raumgröße in modernen Neubauten. Ermöglicht ein komfortables Doppelbett mit mindestens 60 cm beidseitigem Laufweg sowie Schreibtisch und Kleiderschrank.",
  },
  {
    name: "Kleines Schlafzimmer / Gästezimmer",
    emoji: "🚪",
    badge: "Kompakt",
    masseFt: "10 × 10 ft",
    masseM: "3,05 × 3,05 m",
    flaecheSqFt: "100 sq ft",
    flaecheM2: "9,3 m²",
    bettEmpfehlung: "Einzelbett (90–120 cm) oder schmales Doppelbett",
    beschreibung:
      "Typisch für Stadtwohnungen und moderne Apartments. Ideal nutzbar mit Einzelbett oder einem an die Wand gerückten Doppelbett, um freie Stellfläche für Kleiderschrank oder Home-Office zu schaffen.",
  },
  {
    name: "Kinderzimmer / Babyzimmer",
    emoji: "🧸",
    badge: "Funktionelles Minimum",
    masseFt: "9 × 10 ft",
    masseM: "2,74 × 3,05 m",
    flaecheSqFt: "90 sq ft",
    flaecheM2: "8,4 m²",
    bettEmpfehlung: "Babybett oder Standard-Einzelbett (90×200 cm)",
    beschreibung:
      "Ideal für Kleinkinder, Säuglinge oder als kompaktes Arbeitszimmer. Ausreichend Raum für Kinderbett oder Liege, Wickelkommode und einen schlanken Einbauschrank.",
  },
];

const MATRATZEN_MASSE = [
  { name: "Standard-Einzelbett", cmW: 90, cmL: 200, zollW: 35, zollL: 79, minZimmer: "2,1 × 3,0 m (6,5 m²)" },
  { name: "Komfort-Einzelbett", cmW: 100, cmL: 200, zollW: 39, zollL: 79, minZimmer: "2,2 × 3,0 m (6,8 m²)" },
  { name: "Französisches Bett (Grand Lit)", cmW: 140, cmL: 200, zollW: 55, zollL: 79, minZimmer: "2,7 × 3,0 m (8,5 m²)" },
  { name: "Standard-Doppelbett / Queen", cmW: 160, cmL: 200, zollW: 63, zollL: 79, minZimmer: "3,0 × 3,0 m (9,0 m²)" },
  { name: "Großes Doppelbett / King Size", cmW: 180, cmL: 200, zollW: 71, zollL: 79, minZimmer: "3,4 × 3,4 m (11,5 m²)" },
  { name: "Luxus-Doppelbett / US King", cmW: 193, cmL: 203, zollW: 76, zollL: 80, minZimmer: "3,6 × 3,6 m (13,0 m²)" },
];

export default function GermanStandardBedroomSizePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 mb-3 border border-blue-200/60">
          <span>🛏️ Architektur- &amp; Grundriss-Leitfaden</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-slate-600 leading-relaxed text-base max-w-2xl">
          Standardabmessungen für Elternschlafzimmer, mittlere Schlafzimmer, Gäste- und Kinderzimmer in Metern und Fuß.
          Prüfen Sie mit unserem interaktiven Rechner, welche Betten und Schränke optimal in Ihren Raum passen.
        </p>
      </header>

      {/* Room Types Cards */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Typische Raumgrößen im Wohnungsbau
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {ZIMMER_TYPEN.map((hab) => (
            <div
              key={hab.name}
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
                  {hab.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {hab.beschreibung}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Übliche Maße:</span>
                  <span className="font-bold text-slate-800">{hab.masseM} ({hab.masseFt})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Nutzfläche:</span>
                  <span className="font-bold text-blue-600">{hab.flaecheM2} ({hab.flaecheSqFt})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Ideales Bett:</span>
                  <span className="font-semibold text-slate-700">{hab.bettEmpfehlung}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="mb-12">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mb-2">
          Raumflächen-Rechner &amp; Betten-Abstandsplaner
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Geben Sie Länge und Breite Ihres Raumes ein, um die Quadratmeterfläche zu berechnen und den Freiraum um gängige Bettenmaße zu überprüfen.
        </p>
        <BedroomCalculator locale="de" />
      </section>

      {/* Mattress Dimensions Table */}
      <section className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Matratzenmaße und empfohlene Mindestraumgröße
          </h2>
          <span className="text-xs text-slate-500 mt-1 sm:mt-0">Basis: 60 cm ergonomischer Freiraum</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-700">
              <tr>
                <th className="px-5 py-3.5">Bettenmodell</th>
                <th className="px-5 py-3.5">Maße in cm (Breite × Länge)</th>
                <th className="px-5 py-3.5">Maße in Zoll</th>
                <th className="px-5 py-3.5">Empfohlene Mindestraumgröße</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MATRATZEN_MASSE.map((cama) => (
                <tr key={cama.name} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3 font-bold text-slate-900">{cama.name}</td>
                  <td className="px-5 py-3 font-mono text-blue-600">{cama.cmW} × {cama.cmL} cm</td>
                  <td className="px-5 py-3 text-slate-600">{cama.zollW}″ × {cama.zollL}″</td>
                  <td className="px-5 py-3 font-medium text-slate-800">{cama.minZimmer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Visual Diagram */}
      <SeoDiagram type="bedroom" locale="de" />

      {/* Design Rules */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
          Architekturregeln &amp; Baurechtliche Normen
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">📏</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Gesetzliche Mindestfläche</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Die Landesbauordnungen (LBO) und internationalen Richtlinien fordern mindestens <strong>6,5 bis 8,0 m²</strong> Bodenfläche und eine Mindestraumbreite von 2,10 m für vollwertige Aufenthaltsräume.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🚶</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">60 bis 75 cm Bewegungsfläche</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Planen Sie mindestens <strong>60 bis 75 cm</strong> freie Durchgangsbreite seitlich und am Fußende des Bettes ein, um bequemes Bettenmachen und Öffnen von Schranktüren zu gewährleisten.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <span className="text-lg block mb-1">🪟</span>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Fenster &amp; Tageslicht</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Das Schlafzimmerfenster muss eine lichte Glasfläche von mindestens 1/8 der Raumgrundfläche (ca. 1,5 bis 2 m²) aufweisen und als zweiter Rettungsweg dimensioniert sein.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <FAQSection
        faqs={page.faqs}
        title="Häufig gestellte Fragen zu Schlafzimmermaßen"
        subtitle="Verlässliche Antworten zu Raumgrößen, Bettenauswahl und ergonomischen Mindestabständen."
      />

      {/* Internal Linking Engine */}
      <RelatedTools currentPath="/de/dimensions/standard-bedroom-size/" locale="de" />
    </div>
  );
}


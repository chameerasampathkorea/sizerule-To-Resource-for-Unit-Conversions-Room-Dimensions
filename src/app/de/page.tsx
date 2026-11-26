import type { Metadata } from "next";
import Link from "next/link";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { FAQSection } from "@/components/FAQSection";

const page = getPageData("de-home");

export const metadata: Metadata = buildPageMetadata("de-home");

const conversores = [
  {
    href: "/de/converter/cm-to-inches/",
    icon: "🔄",
    title: "CM in Zoll (Inches) Umrechnen",
    desc: "Zentimeter präzise in Zoll umrechnen mit echten Holzwerker-Brüchen (1/2, 1/4, 1/8) und vollständiger Tabelle von 1 bis 200 cm.",
    tag: "Sehr Beliebt",
  },
  {
    href: "/de/converter/cm-to-feet/",
    icon: "📐",
    title: "CM in Fuß & Zoll",
    desc: "Zentimeter blitzschnell in Fuß (Feet) und Rest-Zoll umrechnen mit Körpergrößen- und Deckenhöhen-Presets (150cm bis 300cm).",
    tag: "Wichtig",
  },
  {
    href: "/de/converter/inches-to-feet/",
    icon: "📏",
    title: "Zoll in Fuß",
    desc: "Zoll (Inches) in Dezimalfuß und Fuß mit Rest-Zoll umrechnen inklusive übersichtlicher Schnellreferenz von 1 bis 200 Zoll.",
    tag: "Schnell",
  },
];

const guiasMedidas = [
  {
    href: "/de/dimensions/standard-bedroom-size/",
    icon: "🛏️",
    title: "Standard Schlafzimmergröße & Raummaße",
    desc: "Maße für Elternschlafzimmer, mittlere Schlafzimmer, Gäste- und Kinderzimmer in Metern und Fuß mit interaktivem Betten-Abstandsplaner.",
    tag: "Architektur-Guide",
  },
  {
    href: "/dimensions/rug-size-for-living-room/",
    icon: "🛋️",
    title: "Teppichgrößen fürs Wohnzimmer",
    desc: "Regeln für Teppiche (5x8, 8x10, 9x12 ft) und Mindestabstände mit interaktivem Sofa-Visualisierer.",
    tag: "Innenarchitektur",
  },
  {
    href: "/dimensions/king-vs-queen-bed-dimensions/",
    icon: "👑",
    title: "King vs Queen Bettmaße & Matratzen",
    desc: "Direkter Größenvergleich für King, California King, Queen und Doppelbetten inklusive Raumfreiräumen.",
    tag: "Matratzenmaße",
  },
  {
    href: "/dimensions/small-bathroom-dimensions/",
    icon: "🚿",
    title: "Kleine Badezimmer Grundrisse",
    desc: "Mindestmaße und Abstände für Dusche, WC und Waschbecken in kompakten Bädern und Gäste-WCs.",
    tag: "Badplanung",
  },
  {
    href: "/dimensions/standard-kitchen-counter-height/",
    icon: "🍳",
    title: "Küchen-Arbeitshöhen & Ergonomie",
    desc: "Ergonomische Standardhöhen für Küchenarbeitsplatten, Kochinseln und Schränke nach Norm.",
    tag: "Ergonomie",
  },
  {
    href: "/dimensions/bedroom-tv-size/",
    icon: "📺",
    title: "Ideale TV-Größe & Sitzabstand",
    desc: "Empfohlene Bildschirmdiagonale in Zoll und Betrachtungsabstand für Schlaf- und Wohnbereich.",
    tag: "Heimkino",
  },
];

const calculadoras = [
  {
    href: "/calculator/tile-calculator/",
    icon: "🧱",
    title: "Fliesenrechner für Boden & Wand",
    desc: "Exakte Fliesenanzahl, Paketbedarf und 10% bis 15% Verschnittreserve mit Fugenbreite berechnen.",
    tag: "Neu",
  },
  {
    href: "/calculator/paint-calculator/",
    icon: "🎨",
    title: "Wandfarben-Rechner",
    desc: "Exakter Farbbedarf in Litern für Wände und Decken mit Abzug von Türen und Fenstern.",
    tag: "Neu",
  },
  {
    href: "/calculator/room-square-footage/",
    icon: "📐",
    title: "Quadratmeter-Rechner",
    desc: "Flächen für rechteckige und L-förmige Räume ermitteln mit Sockelleisten- und Bodenkalkulation.",
    tag: "Flächenberechnung",
  },
  {
    href: "/tools/2d-room-layout-planner/",
    icon: "🏠",
    title: "Interaktiver 2D-Raumplaner",
    desc: "Möbel im Raum maßstabsgetreu platzieren, rotieren und Bewegungsflächen live überprüfen.",
    tag: "Interaktiv",
  },
];

export default function GermanHomePage() {
  return (
    <>
      <JsonLd page={page} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-white to-slate-50 py-16 sm:py-24 border-b border-slate-200/60">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-blue-700 shadow-2xs mb-6">
            <span>🇩🇪 🇦🇹 🇨🇭</span>
            <span>Deutsche Version • Kostenlose Rechner & Tools</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Einheitenrechner, Raumgrößen & Grundriss-Rechner
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
            Mathematisch exakte Einheitenumrechner, architektonische Raummaße und praktische Flächenrechner.
            Entwickelt für Holzwerker, Architekten, Innenraumplaner und Bauherren.
          </p>

          {/* Quick Hub Jump Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/de/converter/"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
            >
              <span>📐</span>
              <span>Einheitenrechner</span>
            </Link>
            <Link
              href="/de/dimensions/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-2xs hover:bg-slate-50 hover:border-slate-400 transition-all active:scale-95"
            >
              <span>📏</span>
              <span>Raummaße & Möbel</span>
            </Link>
            <Link
              href="/de/calculator/"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 shadow-2xs hover:bg-slate-50 hover:border-slate-400 transition-all active:scale-95"
            >
              <span>🧮</span>
              <span>Flächen- & Materialrechner</span>
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        {/* Section 1: Einheitenrechner */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Metrisches & Imperiales Maßsystem
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                Beliebte Einheitenrechner
              </h2>
            </div>
            <Link
              href="/de/converter/"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <span>Alle Rechner anzeigen</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {conversores.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-2xl group-hover:bg-blue-50 transition-colors">
                      {tool.icon}
                    </span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-2xs font-bold text-blue-700">
                      {tool.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Rechner öffnen</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 2: Raummaße */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Architekturmaße & Ergonomie
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                Raummaße & Bewegungsflächen
              </h2>
            </div>
            <Link
              href="/de/dimensions/"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <span>Alle Raummaße ansehen</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {guiasMedidas.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-2xl group-hover:bg-blue-50 transition-colors">
                      {guide.icon}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-2xs font-bold text-slate-700">
                      {guide.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    {guide.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Maße prüfen</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 3: Flächen & Kalkulatoren */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Renovierung & Bauplanung
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                Flächen- & Materialrechner
              </h2>
            </div>
            <Link
              href="/de/calculator/"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              <span>Alle Rechner ansehen</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {calculadoras.map((calc) => (
              <Link
                key={calc.href}
                href={calc.href}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 text-2xl group-hover:bg-blue-50 transition-colors">
                      {calc.icon}
                    </span>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-2xs font-bold text-blue-700">
                      {calc.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {calc.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    {calc.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
                  <span>Berechnen</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs Section */}
        <FAQSection faqs={page.faqs} locale="de" />
      </main>
    </>
  );
}


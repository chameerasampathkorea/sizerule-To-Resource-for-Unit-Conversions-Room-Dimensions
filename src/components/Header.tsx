"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HouseLogo } from "@/components/HouseLogo";

// Supported pages across all 4 languages (EN, ES, PT, DE)
const SHARED_SLUGS = [
  "",
  "/converter/",
  "/dimensions/",
  "/calculator/",
  "/converter/cm-to-feet/",
  "/converter/cm-to-inches/",
  "/converter/inches-to-feet/",
  "/dimensions/standard-bedroom-size/",
];

export function Header() {
  const pathname = usePathname() || "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  // Desktop dropdowns are CSS hover/focus-within menus. After a link is clicked we
  // hide them until the pointer leaves the nav, and drop focus from the clicked link,
  // otherwise focus-within keeps the menu open after client-side navigation.
  const [dropdownsSuppressed, setDropdownsSuppressed] = useState(false);
  const handleNavClick = (e: React.MouseEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("a")) {
      setDropdownsSuppressed(true);
      (document.activeElement as HTMLElement | null)?.blur();
    }
  };

  // Close mobile drawer automatically on route change without cascading renders
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  const isSpanish = pathname.startsWith("/es");
  const isPortuguese = pathname.startsWith("/pt");
  const isGerman = pathname.startsWith("/de");
  const currentLang: "en" | "es" | "pt" | "de" = isSpanish
    ? "es"
    : isPortuguese
    ? "pt"
    : isGerman
    ? "de"
    : "en";

  // Normalize path without language prefix
  let rawPath = pathname;
  if (isSpanish) rawPath = pathname.replace(/^\/es/, "");
  else if (isPortuguese) rawPath = pathname.replace(/^\/pt/, "");
  else if (isGerman) rawPath = pathname.replace(/^\/de/, "");

  if (!rawPath.startsWith("/")) rawPath = "/" + rawPath;
  if (!rawPath.endsWith("/")) rawPath = rawPath + "/";

  // Check if rawPath is shared across all languages
  const isShared = SHARED_SLUGS.includes(rawPath === "/" ? "" : rawPath);

  // Helper to resolve localized URL
  const getHref = (lang: "en" | "es" | "pt" | "de") => {
    if (rawPath === "/" || rawPath === "") {
      return lang === "en" ? "/" : `/${lang}/`;
    }
    if (isShared) {
      return lang === "en" ? rawPath : `/${lang}${rawPath}`;
    }
    // If not shared (e.g. English-only tile-calculator), stay on English for EN, or fallback to the category hub in the other language
    if (lang === "en") return rawPath;
    if (rawPath.startsWith("/converter/")) return `/${lang}/converter/`;
    if (rawPath.startsWith("/dimensions/")) return `/${lang}/dimensions/`;
    if (rawPath.startsWith("/calculator/")) return `/${lang}/calculator/`;
    return `/${lang}/`;
  };

  const enHref = getHref("en");
  const esHref = getHref("es");
  const ptHref = getHref("pt");
  const deHref = getHref("de");

  const homeHref =
    currentLang === "en" ? "/" : `/${currentLang}/`;

  const navText = {
    en: {
      converters: "Converters",
      allConverters: "All Unit Converters",
      inchesToFeet: "Inches to Feet",
      cmToFeet: "CM to Feet & Inches",
      cmToInches: "CM to Inches",
      metersToFeet: "Meters to Feet",
      mmToInches: "MM to Inches",
      dimensions: "Dimensions",
      allDimensions: "All Dimensions Guides",
      bedroom: "Standard Bedroom Sizes",
      bathroom: "Small Bathroom Dimensions",
      kitchen: "Kitchen Counter Height",
      rugs: "Living Room Rug Sizes",
      bedComparison: "King vs Queen Bed Sizes",
      calculators: "Calculators",
      allCalculators: "All Area Calculators",
      sqft: "Room Square Footage",
      tile: "Room Tile Calculator",
      paint: "Wall Paint Calculator",
      planner2d: "2D Planner",
      newBadge: "New",
    },
    es: {
      converters: "Conversores",
      allConverters: "Ver todos los conversores",
      inchesToFeet: "Pulgadas a Pies",
      cmToFeet: "CM a Pies y Pulgadas",
      cmToInches: "CM a Pulgadas",
      metersToFeet: "Metros a Pies",
      mmToInches: "MM a Pulgadas",
      dimensions: "Medidas",
      allDimensions: "Ver todas las guías",
      bedroom: "Medidas de Dormitorios",
      bathroom: "Medidas de Baños",
      kitchen: "Alturas de Cocina",
      rugs: "Medidas de Alfombras",
      bedComparison: "Cama King vs Queen",
      calculators: "Calculadoras",
      allCalculators: "Ver todas las calculadoras",
      sqft: "Metros Cuadrados",
      tile: "Calculadora de Azulejos",
      paint: "Calculadora de Pintura",
      planner2d: "Plano 2D",
      newBadge: "Nuevo",
    },
    pt: {
      converters: "Conversores",
      allConverters: "Ver todos os conversores",
      inchesToFeet: "Polegadas para Pés",
      cmToFeet: "CM para Pés e Polegadas",
      cmToInches: "CM para Polegadas",
      metersToFeet: "Metros para Pés",
      mmToInches: "MM para Polegadas",
      dimensions: "Medidas",
      allDimensions: "Ver todas as guias",
      bedroom: "Medidas de Quartos",
      bathroom: "Medidas de Banheiros",
      kitchen: "Alturas de Cozinha",
      rugs: "Tamanhos de Tapete",
      bedComparison: "Cama King vs Queen",
      calculators: "Calculadoras",
      allCalculators: "Ver todas as calculadoras",
      sqft: "Metros Quadrados",
      tile: "Calculadora de Pisos",
      paint: "Calculadora de Tinta",
      planner2d: "Plano 2D",
      newBadge: "Novo",
    },
    de: {
      converters: "Einheitenrechner",
      allConverters: "Alle Einheitenrechner",
      inchesToFeet: "Zoll in Fuß",
      cmToFeet: "CM in Fuß & Zoll",
      cmToInches: "CM in Zoll",
      metersToFeet: "Meter in Fuß",
      mmToInches: "MM in Zoll",
      dimensions: "Raummaße",
      allDimensions: "Alle Maß-Ratgeber",
      bedroom: "Standard-Schlafzimmer",
      bathroom: "Kleine Bad-Maße",
      kitchen: "Küchenarbeitsplatten",
      rugs: "Teppichgrößen Wohnzimmer",
      bedComparison: "King vs Queen Bettmaße",
      calculators: "Rechner",
      allCalculators: "Alle Raumrechner",
      sqft: "Quadratmeter-Rechner",
      tile: "Fliesenrechner",
      paint: "Farbrechner",
      planner2d: "2D-Planer",
      newBadge: "Neu",
    },
  }[currentLang];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-3 sm:px-6">
        <Link href={homeHref} className="flex items-center gap-2 group shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50/80 p-0.5 border border-amber-200/60 shadow-2xs group-hover:scale-105 transition-transform">
            <HouseLogo className="h-7 w-7" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
            Size<span className="text-blue-600">Rule</span>
          </span>
        </Link>

        {/* Right side container */}
        <div className="flex items-center gap-1.5 sm:gap-4">
          {/* Desktop Navigation with Hover Dropdowns */}
          <nav
            aria-label="Main navigation"
            onClick={handleNavClick}
            onMouseLeave={() => setDropdownsSuppressed(false)}
            className={`hidden lg:flex items-center gap-1 sm:gap-2${dropdownsSuppressed ? " nav-dropdowns-suppressed" : ""}`}
          >
            {/* Converters Dropdown */}
            <div className="relative group">
              <Link
                href={getHref(currentLang).startsWith(`/${currentLang}/converter`) ? getHref(currentLang) : currentLang === "en" ? "/converter/" : `/${currentLang}/converter/`}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <span>{navText.converters}</span>
                <svg className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-600 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute left-0 top-full pt-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50">
                <div className="w-60 rounded-xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-slate-950/5">
                  <Link
                    href={currentLang === "en" ? "/converter/" : `/${currentLang}/converter/`}
                    className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-colors border-b border-slate-100 mb-1"
                  >
                    <span>{navText.allConverters}</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href={currentLang === "en" ? "/converter/cm-to-feet/" : `/${currentLang}/converter/cm-to-feet/`}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>📐</span>
                    <span>{navText.cmToFeet}</span>
                  </Link>
                  <Link
                    href={currentLang === "en" ? "/converter/cm-to-inches/" : `/${currentLang}/converter/cm-to-inches/`}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>🔄</span>
                    <span>{navText.cmToInches}</span>
                  </Link>
                  <Link
                    href={currentLang === "en" ? "/converter/inches-to-feet/" : `/${currentLang}/converter/inches-to-feet/`}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>📏</span>
                    <span>{navText.inchesToFeet}</span>
                  </Link>
                  <Link
                    href="/converter/meters-to-feet/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>⚡</span>
                    <span>{navText.metersToFeet}</span>
                  </Link>
                  <Link
                    href="/converter/mm-to-inches/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>📐</span>
                    <span>{navText.mmToInches}</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Dimensions Dropdown */}
            <div className="relative group">
              <Link
                href={currentLang === "en" ? "/dimensions/" : `/${currentLang}/dimensions/`}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <span>{navText.dimensions}</span>
                <svg className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-600 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute left-0 top-full pt-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50">
                <div className="w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-slate-950/5">
                  <Link
                    href={currentLang === "en" ? "/dimensions/" : `/${currentLang}/dimensions/`}
                    className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-colors border-b border-slate-100 mb-1"
                  >
                    <span>{navText.allDimensions}</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href={currentLang === "en" ? "/dimensions/standard-bedroom-size/" : `/${currentLang}/dimensions/standard-bedroom-size/`}
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>🛏️</span>
                    <span>{navText.bedroom}</span>
                  </Link>
                  <Link
                    href="/dimensions/rug-size-for-living-room/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>🛋️</span>
                    <span>{navText.rugs}</span>
                  </Link>
                  <Link
                    href="/dimensions/king-vs-queen-bed-dimensions/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>👑</span>
                    <span>{navText.bedComparison}</span>
                  </Link>
                  <Link
                    href="/dimensions/small-bathroom-dimensions/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>🚿</span>
                    <span>{navText.bathroom}</span>
                  </Link>
                  <Link
                    href="/dimensions/standard-kitchen-counter-height/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>🍳</span>
                    <span>{navText.kitchen}</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Calculators Dropdown */}
            <div className="relative group">
              <Link
                href={currentLang === "en" ? "/calculator/" : `/${currentLang}/calculator/`}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                <span>{navText.calculators}</span>
                <svg className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-600 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute left-0 top-full pt-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150 z-50">
                <div className="w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-slate-950/5">
                  <Link
                    href={currentLang === "en" ? "/calculator/" : `/${currentLang}/calculator/`}
                    className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-colors border-b border-slate-100 mb-1"
                  >
                    <span>{navText.allCalculators}</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href="/calculator/tile-calculator/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>🧱</span>
                    <span>{navText.tile}</span>
                  </Link>
                  <Link
                    href="/calculator/paint-calculator/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>🎨</span>
                    <span>{navText.paint}</span>
                  </Link>
                  <Link
                    href="/calculator/room-square-footage/"
                    className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                  >
                    <span>📐</span>
                    <span>{navText.sqft}</span>
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/tools/2d-room-layout-planner/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors border border-blue-200/60"
            >
              <span>{navText.planner2d}</span>
              <span className="hidden xl:inline-block rounded-full bg-blue-600 px-1.5 py-0.2 text-[10px] font-bold text-white uppercase tracking-wider">
                {navText.newBadge}
              </span>
            </Link>
          </nav>

          {/* Multilingual Switcher - clean 4-language pill EN | ES | PT | DE */}
          <div
            className="flex items-center rounded-lg border border-slate-200 bg-slate-100/90 p-0.5 text-2xs sm:text-xs font-semibold shrink-0"
            role="navigation"
            aria-label="Language selector"
          >
            <Link
              href={enHref}
              className={`rounded-md px-1.5 sm:px-2 py-0.5 sm:py-1 transition-all ${
                currentLang === "en"
                  ? "bg-white text-blue-600 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              aria-label="Switch to English"
            >
              EN
            </Link>
            <span className="text-slate-300 select-none">|</span>
            <Link
              href={esHref}
              className={`rounded-md px-1.5 sm:px-2 py-0.5 sm:py-1 transition-all ${
                currentLang === "es"
                  ? "bg-white text-blue-600 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              aria-label="Cambiar a Español"
            >
              ES
            </Link>
            <span className="text-slate-300 select-none">|</span>
            <Link
              href={ptHref}
              className={`rounded-md px-1.5 sm:px-2 py-0.5 sm:py-1 transition-all ${
                currentLang === "pt"
                  ? "bg-white text-blue-600 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              aria-label="Mudar para Português"
            >
              PT
            </Link>
            <span className="text-slate-300 select-none">|</span>
            <Link
              href={deHref}
              className={`rounded-md px-1.5 sm:px-2 py-0.5 sm:py-1 transition-all ${
                currentLang === "de"
                  ? "bg-white text-blue-600 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              aria-label="Auf Deutsch wechseln"
            >
              DE
            </Link>
          </div>

          {/* Mobile Hamburger Button (< 1024px) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden flex h-10 w-10 min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50/80 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/20 active:scale-95"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/80 bg-white/98 backdrop-blur-md px-4 py-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            <Link
              href={currentLang === "en" ? "/converter/" : `/${currentLang}/converter/`}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-blue-600 transition-colors"
            >
              📐 {navText.converters}
            </Link>
            <Link
              href={currentLang === "en" ? "/dimensions/" : `/${currentLang}/dimensions/`}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-blue-600 transition-colors"
            >
              📏 {navText.dimensions}
            </Link>
            <Link
              href={currentLang === "en" ? "/calculator/" : `/${currentLang}/calculator/`}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-blue-600 transition-colors"
            >
              🧮 {navText.calculators}
            </Link>
            <Link
              href="/tools/2d-room-layout-planner/"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-between rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              <span>✏️ {navText.planner2d}</span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs uppercase font-extrabold text-white">
                {navText.newBadge}
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

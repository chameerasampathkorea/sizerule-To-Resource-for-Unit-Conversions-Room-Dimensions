"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HouseLogo } from "@/components/HouseLogo";

export function Header() {
  const pathname = usePathname() || "/";
  const isSpanish = pathname.startsWith("/es");

  // Determine corresponding target URLs for language switcher
  let enHref = "/";
  let esHref = "/es/";

  if (isSpanish) {
    if (pathname === "/es" || pathname === "/es/") {
      enHref = "/";
      esHref = "/es/";
    } else {
      enHref = pathname.replace(/^\/es/, "") || "/";
      esHref = pathname;
    }
  } else {
    enHref = pathname;
    if (pathname === "/" || pathname === "") {
      esHref = "/es/";
    } else if (
      pathname.startsWith("/converter/inches-to-feet") ||
      pathname.startsWith("/converter/cm-to-feet") ||
      pathname.startsWith("/converter/cm-to-inches") ||
      pathname.startsWith("/dimensions/standard-bedroom-size")
    ) {
      esHref = `/es${pathname}`;
    } else {
      esHref = "/es/";
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href={isSpanish ? "/es/" : "/"} className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50/80 p-0.5 border border-amber-200/60 shadow-2xs group-hover:scale-105 transition-transform">
            <HouseLogo className="h-7 w-7" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
            Size<span className="text-blue-600">Rule</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
            <Link
              href={isSpanish ? "/es/converter/cm-to-feet/" : "/converter/inches-to-feet/"}
              className="rounded-lg px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              {isSpanish ? "Conversores" : "Converters"}
            </Link>
            <Link
              href={isSpanish ? "/es/dimensions/standard-bedroom-size/" : "/dimensions/standard-bedroom-size/"}
              className="rounded-lg px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              {isSpanish ? "Medidas" : "Dimensions"}
            </Link>
            <Link
              href="/calculator/room-square-footage/"
              className="hidden sm:inline-block rounded-lg px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
              {isSpanish ? "Calculadoras" : "Calculators"}
            </Link>
            <Link
              href="/tools/2d-room-layout-planner/"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-blue-700 hover:bg-blue-100 transition-colors border border-blue-200/60"
            >
              <span>{isSpanish ? "Plano 2D" : "2D Planner"}</span>
              <span className="hidden md:inline-block rounded-full bg-blue-600 px-1.5 py-0.2 text-[10px] font-bold text-white uppercase tracking-wider">
                {isSpanish ? "Nuevo" : "New"}
              </span>
            </Link>
          </nav>

          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-slate-200 bg-slate-100/90 p-0.5 text-xs font-semibold"
            role="navigation"
            aria-label="Language selector"
          >
            <Link
              href={enHref}
              className={`rounded-md px-2 py-1 transition-all ${
                !isSpanish
                  ? "bg-white text-blue-600 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              aria-label="Switch to English"
            >
              EN
            </Link>
            <span className="text-slate-300 select-none px-0.5">|</span>
            <Link
              href={esHref}
              className={`rounded-md px-2 py-1 transition-all ${
                isSpanish
                  ? "bg-white text-blue-600 shadow-2xs font-bold"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              aria-label="Cambiar a Español"
            >
              ES
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

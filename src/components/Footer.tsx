"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HouseLogo } from "@/components/HouseLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const pathname = usePathname() || "/";
  const isSpanish = pathname.startsWith("/es");

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href={isSpanish ? "/es/" : "/"} className="flex items-center gap-2 mb-3 group">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50/80 p-0.5 border border-amber-200/60 shadow-2xs group-hover:scale-105 transition-transform">
                <HouseLogo className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                Size<span className="text-blue-600">Rule</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-sm mb-4">
              {isSpanish
                ? "Conversores de unidades gratuitos, guías de medidas estándar de habitaciones y calculadoras de distribución de espacios. Sin registro y 100% gratis."
                : "Free unit converters, standard room dimension guides, and space planning calculators. Built for homeowners, remodelers, and interior design enthusiasts."}
            </p>
            <p className="text-xs text-slate-400">
              {isSpanish
                ? "Sin cuenta requerida. Rápido, privado y 100% gratuito para siempre."
                : "No account required. Fast, private, and 100% free forever."}
            </p>
          </div>

          {/* Converters */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
              <Link
                href={isSpanish ? "/es/converter/" : "/converter/"}
                className="hover:text-blue-600 transition-colors"
              >
                {isSpanish ? "Conversores" : "Converters"}
              </Link>
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={isSpanish ? "/es/converter/inches-to-feet/" : "/converter/inches-to-feet/"}
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Pulgadas a Pies" : "Inches to Feet"}
                </Link>
              </li>
              <li>
                <Link
                  href={isSpanish ? "/es/converter/cm-to-feet/" : "/converter/cm-to-feet/"}
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "CM a Pies y Pulgadas" : "CM to Feet & Inches"}
                </Link>
              </li>
              <li>
                <Link
                  href={isSpanish ? "/es/converter/cm-to-inches/" : "/converter/cm-to-inches/"}
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "CM a Pulgadas" : "CM to Inches"}
                </Link>
              </li>
              <li>
                <Link
                  href="/converter/meters-to-feet/"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Metros a Pies" : "Meters to Feet"}
                </Link>
              </li>
              <li>
                <Link
                  href="/converter/mm-to-inches/"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "MM a Pulgadas" : "MM to Inches"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Dimension Guides */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
              <Link
                href={isSpanish ? "/es/dimensions/" : "/dimensions/"}
                className="hover:text-blue-600 transition-colors"
              >
                {isSpanish ? "Guías de Medidas" : "Dimension Guides"}
              </Link>
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href={isSpanish ? "/es/dimensions/standard-bedroom-size/" : "/dimensions/standard-bedroom-size/"}
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Medidas de Dormitorios" : "Bedroom Sizes"}
                </Link>
              </li>
              <li>
                <Link
                  href="/dimensions/small-bathroom-dimensions/"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Medidas de Baños" : "Bathroom Sizes"}
                </Link>
              </li>
              <li>
                <Link
                  href="/dimensions/standard-kitchen-counter-height/"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Altura de Encimeras" : "Kitchen Counter Height"}
                </Link>
              </li>
              <li>
                <Link
                  href="/dimensions/bedroom-tv-size/"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "TV para Dormitorio" : "Bedroom TV Size"}
                </Link>
              </li>
              <li>
                <Link
                  href="/dimensions/dining-table-height/"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Altura de Mesas" : "Dining Table Height"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Calculators & Trust */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
              <Link
                href={isSpanish ? "/es/calculator/" : "/calculator/"}
                className="hover:text-blue-600 transition-colors"
              >
                {isSpanish ? "Calculadoras" : "Calculators & Tools"}
              </Link>
            </h3>
            <ul className="space-y-2.5 mb-6">
              <li>
                <Link
                  href="/calculator/room-square-footage/"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Metros Cuadrados" : "Room Square Footage"}
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/2d-room-layout-planner/"
                  className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Plano 2D Interactivo" : "2D Room Planner"}
                </Link>
              </li>
            </ul>

            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-2.5">
              {isSpanish ? "Legal y Confianza" : "Trust & Legal"}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about/"
                  className="text-xs text-slate-500 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Sobre Nosotros" : "About Us"}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="text-xs text-slate-500 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Contacto" : "Contact Support"}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy/"
                  className="text-xs text-slate-500 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Política de Privacidad" : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms/"
                  className="text-xs text-slate-500 hover:text-blue-600 transition-colors"
                >
                  {isSpanish ? "Términos de Servicio" : "Terms of Service"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {currentYear} SizeRule.com. {isSpanish ? "Todos los derechos reservados." : "All rights reserved."}</p>
          <div className="flex items-center gap-4 text-slate-400">
            <Link href="/privacy-policy/" className="hover:text-slate-600 transition-colors">
              {isSpanish ? "Privacidad" : "Privacy"}
            </Link>
            <span>•</span>
            <Link href="/terms/" className="hover:text-slate-600 transition-colors">
              {isSpanish ? "Términos" : "Terms"}
            </Link>
            <span>•</span>
            <Link href="/about/" className="hover:text-slate-600 transition-colors">
              {isSpanish ? "Nosotros" : "About"}
            </Link>
            <span>•</span>
            <Link href="/contact/" className="hover:text-slate-600 transition-colors">
              {isSpanish ? "Contacto" : "Contact"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const page = getPageData("terms");

export const metadata: Metadata = buildPageMetadata("terms");

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          {page.h1}
        </h1>
        <p className="text-sm text-slate-500">
          Last updated: October 2026
        </p>
      </header>

      <div className="space-y-8 text-slate-700 leading-relaxed text-sm">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">1. Agreement to Terms</h2>
          <p>
            By accessing or using SizeRule (https://sizerule.com), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">2. Use License & Intellectual Property</h2>
          <p className="mb-3">
            Permission is granted to freely use SizeRule calculators, unit converters, and spatial planning visualizers for personal, academic, or commercial estimating purposes.
          </p>
          <p>
            You may not copy, reverse engineer, scrape at scale via automated scripts, or replicate the underlying application software and proprietary layout algorithms of SizeRule without express written permission.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">3. Disclaimer of Architectural & Engineering Liability</h2>
          <p className="mb-3">
            The calculators, clearance guidelines, and room dimensions provided on SizeRule are intended for general reference, conceptual planning, and educational purposes only.
          </p>
          <p>
            While every effort is made to maintain mathematical accuracy and align with published industry standards (such as IRC and NKBA), SizeRule makes no warranties, expressed or implied, regarding whether specific measurements satisfy all local municipal building codes, legal egress requirements, or structural engineering constraints. Users must verify all critical building measurements with licensed contractors, structural engineers, or local code authorities prior to physical construction or demolition.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">4. Limitations of Liability</h2>
          <p>
            In no event shall SizeRule or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SizeRule website.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">5. Modifications to Terms</h2>
          <p>
            SizeRule may revise these Terms of Service for its website at any time without notice. By using this website you are agreeing to be bound by the then-current version of these Terms of Service.
          </p>
        </section>
      </div>
    </div>
  );
}

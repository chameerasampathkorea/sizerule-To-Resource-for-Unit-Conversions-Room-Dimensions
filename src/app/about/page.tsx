import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import Link from "next/link";

const page = getPageData("about");

export const metadata: Metadata = buildPageMetadata("about");

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          {page.h1}
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          SizeRule is a dedicated, free online reference platform engineered to simplify architectural dimensions,
          unit conversions, and interior room planning.
        </p>
      </header>

      <div className="space-y-8 text-slate-700 leading-relaxed">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h2>
          <p className="mb-4">
            Whether you are remodeling a bathroom, selecting furniture for a new apartment, measuring kitchen counter clearances,
            or converting imperial measurements to metric, precision matters.
          </p>
          <p>
            Our mission at SizeRule is to eliminate guesswork by providing instant, mathematically exact calculators,
            architectural code references, and interactive visual tools that anyone can use free of charge without registrations, paywalls, or app downloads.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-3">What We Offer</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 text-lg">📏</span>
              <div>
                <strong className="text-slate-900">High-Precision Unit Converters:</strong> Instant bidirectional conversions between inches, centimeters, feet, and fractional dimensions with copy-to-clipboard functionality and pre-rendered lookup tables.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 text-lg">📐</span>
              <div>
                <strong className="text-slate-900">Standard Architectural Dimension Guides:</strong> Comprehensive dimension references covering standard bedroom sizes, small bathrooms, kitchen counters, dining tables, and TV viewing distances based on NKBA, ADA, and IRC building standards.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 text-lg">🏠</span>
              <div>
                <strong className="text-slate-900">Interactive Visual Planners:</strong> Browser-based HTML5 canvas room layout tools that allow homeowners, interior designers, and DIYers to test spatial layouts in real time.
              </div>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-3">Accuracy & Editorial Standards</h2>
          <p className="mb-3">
            All dimension guides and calculators on SizeRule are researched using authoritative industry standards, including:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 mb-4">
            <li>International Residential Code (IRC) minimum ceiling and room size requirements</li>
            <li>National Kitchen & Bath Association (NKBA) planning guidelines and clearances</li>
            <li>Society of Motion Picture and Television Engineers (SMPTE) display viewing angles</li>
            <li>Americans with Disabilities Act (ADA) accessible reach and clearance standards</li>
          </ul>
          <p className="text-sm text-slate-500">
            Have questions, noticed a discrepancy, or want to suggest a new tool? Feel free to reach out via our{" "}
            <Link href="/contact/" className="text-blue-600 font-medium hover:underline">
              Contact Page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

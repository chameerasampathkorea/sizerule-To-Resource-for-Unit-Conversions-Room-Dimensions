import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const page = getPageData("contact");

export const metadata: Metadata = buildPageMetadata("contact");

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12 sm:px-6">
      <JsonLd page={page} />
      <Breadcrumbs items={page.breadcrumbs} />

      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          {page.h1}
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          We welcome your feedback, calculator suggestions, bug reports, or general inquiries.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 mb-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 text-xl mb-4">
            ✉️
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-2">Email Support</h2>
          <p className="text-sm text-slate-600 mb-4">
            For general questions, calculator recommendations, or bug reports:
          </p>
          <a
            href="mailto:contact@sizerule.com"
            className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            contact@sizerule.com
          </a>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 text-xl mb-4">
            💡
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-2">Feature Requests</h2>
          <p className="text-sm text-slate-600 mb-4">
            Need a specific room dimension guide, furniture footprint, or conversion formula?
          </p>
          <p className="text-sm font-medium text-slate-700">
            Send us your ideas and we will prioritize adding them to upcoming releases.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900 mb-3">Frequently Asked Inquiries</h2>
        <div className="space-y-4 text-sm text-slate-600">
          <div>
            <h3 className="font-semibold text-slate-800">Are the calculators free for commercial or personal use?</h3>
            <p className="mt-1">Yes, all tools and calculators on SizeRule are 100% free to use for both personal and commercial project planning.</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Can I embed SizeRule tools on my website?</h3>
            <p className="mt-1">We are actively developing embeddable widgets. Please email us at contact@sizerule.com to register for our early partner program.</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">How do you protect user privacy?</h3>
            <p className="mt-1">All calculators run client-side in your web browser. No room dimensions, project inputs, or personal measurements are ever transmitted to or stored on our servers.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { getPageData, buildPageMetadata } from "@/data/pagesData";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const page = getPageData("privacy-policy");

export const metadata: Metadata = buildPageMetadata("privacy-policy");

export default function PrivacyPolicyPage() {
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
          <h2 className="text-lg font-bold text-slate-900 mb-3">1. Overview</h2>
          <p className="mb-3">
            At SizeRule (accessible from https://sizerule.com), the privacy of our visitors is of paramount importance to us.
            This Privacy Policy document outlines the types of information that is collected and recorded by SizeRule and how we use it.
          </p>
          <p>
            SizeRule provides free browser-based unit conversion and spatial calculation tools. All calculation computations
            take place locally inside your browser—no inputs, room dimensions, or values entered into our calculators are transmitted to, collected by, or stored on our servers.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">2. Log Files</h2>
          <p>
            Like most standard website servers, SizeRule makes use of standard log files. These files merely log visitors to the site—usually a standard procedure for hosting companies and part of hosting services analytics. The information inside the log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date/time stamps, referring/exit pages, and possibly the number of clicks. This information is not linked to any personally identifiable information and is used exclusively for site maintenance, analyzing trends, and administering the site.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">3. Cookies and Web Beacons</h2>
          <p className="mb-3">
            SizeRule uses cookies to store information about visitors preferences, to record user-specific information on which pages the user accesses or visits, and to personalize or customize our web page content based upon visitors browser type or other information that the visitor sends via their browser.
          </p>
          <p>
            You can choose to disable cookies through your individual browser options. Detailed information about cookie management with specific web browsers can be found at the browsers respective websites.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">4. Google DoubleClick DART Cookie & Third-Party Advertising</h2>
          <p className="mb-3">
            Google is a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to our site and other sites on the internet.
          </p>
          <p>
            Visitors may choose to decline the use of DART cookies by visiting the Google ad and content network Privacy Policy at:{" "}
            <a
              href="https://policies.google.com/technologies/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              https://policies.google.com/technologies/ads
            </a>
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">5. Children Information</h2>
          <p>
            SizeRule does not knowingly collect any Personal Identifiable Information from children under the age of 13. If a parent or guardian believes that SizeRule has in its database the personal information of a child under the age of 13, please contact us immediately and we will use our best efforts to promptly remove such information from our records.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-3">6. Contact Information</h2>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us at{" "}
            <a href="mailto:privacy@sizerule.com" className="text-blue-600 underline">
              privacy@sizerule.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}

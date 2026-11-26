import Script from "next/script";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "@/app/globals.css";

export type SiteLang = "en" | "es" | "pt" | "de";

const GA_MEASUREMENT_ID = "G-4BBH6K4VP3";

/**
 * Shared <html>/<body> shell used by every locale root layout
 * (app/(en)/layout.tsx, app/es/layout.tsx, app/pt/layout.tsx, app/de/layout.tsx)
 * so each locale can declare its own correct `lang` attribute.
 */
export function SiteShell({
  lang,
  children,
}: Readonly<{
  lang: SiteLang;
  children: React.ReactNode;
}>) {
  return (
    <html lang={lang} className="h-full antialiased" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
        {/* Google Analytics 4 (GA4) */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>

        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

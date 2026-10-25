import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#D95D39",
};

export const metadata: Metadata = {
  title: {
    default: "SizeRule – Free Unit Converters & Room Dimension Guides",
    template: "%s | SizeRule",
  },
  description:
    "Instantly convert inches to feet, cm to feet, cm to inches, and explore standard room dimensions. Free calculators with pre-rendered conversion tables.",
  metadataBase: new URL("https://sizerule.com"),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sizerule.com",
    siteName: "SizeRule",
    title: "SizeRule – Free Unit Converters & Room Dimension Guides",
    description:
      "Instantly convert inches to feet, cm to feet, cm to inches, and explore standard room dimensions. Free calculators with pre-rendered conversion tables.",
    images: [
      {
        url: "/og/default-og.png",
        width: 1200,
        height: 630,
        alt: "SizeRule.com - Free Unit Converters & Room Size Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SizeRule – Free Unit Converters & Room Dimension Guides",
    description:
      "Instantly convert inches to feet, cm to feet, cm to inches, and explore standard room dimensions. Free calculators with pre-rendered conversion tables.",
    images: [
      {
        url: "/og/default-og.png",
        width: 1200,
        height: 630,
        alt: "SizeRule.com - Free Unit Converters & Room Size Guides",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

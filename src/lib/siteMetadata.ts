import type { Metadata, Viewport } from "next";

export const siteViewport: Viewport = {
  themeColor: "#D95D39",
};

const DEFAULT_TITLE = "SizeRule – Free Unit Converters & Room Dimension Guides";
const DEFAULT_DESCRIPTION =
  "Instantly convert inches to feet, cm to feet, cm to inches, and explore standard room dimensions. Free calculators with pre-rendered conversion tables.";

const OG_LOCALES = { en: "en_US", es: "es_ES", pt: "pt_BR", de: "de_DE" } as const;

/** Root-level metadata shared by every locale root layout. Pages override title/description/OG. */
export function buildRootMetadata(lang: keyof typeof OG_LOCALES): Metadata {
  return {
    title: {
      default: DEFAULT_TITLE,
      template: "%s | SizeRule",
    },
    description: DEFAULT_DESCRIPTION,
    metadataBase: new URL("https://sizerule.com"),
    icons: {
      icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
      shortcut: "/icon.svg",
      apple: "/apple-touch-icon.png",
    },
    manifest: "/site.webmanifest",
    openGraph: {
      type: "website",
      locale: OG_LOCALES[lang],
      url: "https://sizerule.com",
      siteName: "SizeRule",
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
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
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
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
}

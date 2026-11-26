import type { PageData } from "@/data/pagesData";

interface JsonLdProps {
  page: PageData;
}

const DIAGRAM_SCHEMA_MAP: Record<
  string,
  { imageUrl: string; name: string; description: string }
> = {
  "standard-bedroom-size": {
    imageUrl: "https://sizerule.com/diagrams/bedroom-bed-sizes.png",
    name: "Standard Mattress Dimensions & Room Scale Comparison",
    description:
      "Architectural comparison diagram of King, Queen, Full, and Twin bed dimensions with walking clearances and minimum room square footage requirements.",
  },
  "es-standard-bedroom-size": {
    imageUrl: "https://sizerule.com/diagrams/bedroom-bed-sizes.png",
    name: "Medidas de Colchones y Dimensiones de Dormitorio",
    description:
      "Diagrama comparativo de medidas de camas (King, Queen, Matrimonial, Individual) y espacio libre de paso en habitaciones residenciales.",
  },
  "small-bathroom-dimensions": {
    imageUrl: "https://sizerule.com/diagrams/bathroom-clearance.png",
    name: "Bathroom Minimum Clearances & Fixture Spacing",
    description:
      "NKBA building code diagram showing toilet, sink, and walk-in shower minimum spacing and clearances.",
  },
  "standard-kitchen-counter-height": {
    imageUrl: "https://sizerule.com/diagrams/kitchen-counter-height.png",
    name: "Kitchen Countertop & Cabinet Height Ergonomics",
    description:
      "Side elevation diagram showing standard 36-inch counter height, 18-inch backsplash gap, and wall cabinet alignment.",
  },
  "bedroom-tv-size": {
    imageUrl: "https://sizerule.com/diagrams/tv-viewing-distance.png",
    name: "Bedroom TV Size vs. Viewing Distance Diagram",
    description:
      "SMPTE 30-degree field of view viewing distance to TV screen size and seated 42-inch eye level mounting line.",
  },
  "dining-table-height": {
    imageUrl: "https://sizerule.com/diagrams/dining-table-clearance.png",
    name: "Dining Table Perimeter & Chair Pull-Out Clearance",
    description:
      "Diagram showing 36-inch minimum perimeter chair pull-out and 42-inch walking path around a dining table.",
  },
};

// Update CONTENT_LAST_REVIEWED whenever guide content is materially revised.
const CONTENT_PUBLISHED = "2026-10-25";
const CONTENT_LAST_REVIEWED = "2026-11-17";

const SIZERULE_ORG = {
  "@type": "Organization",
  name: "SizeRule",
  url: "https://sizerule.com",
  logo: {
    "@type": "ImageObject",
    url: "https://sizerule.com/logo.svg",
  },
};

// Informational pages are not articles; give them their proper WebPage subtype.
const PAGE_TYPE_BY_SLUG: Record<string, string> = {
  about: "AboutPage",
  contact: "ContactPage",
  "privacy-policy": "WebPage",
  terms: "WebPage",
};

export function JsonLd({ page }: JsonLdProps) {
  const schemas: object[] = [];

  // 1. Organization schema on Homepages
  const HOME_LANGS: Record<string, string> = { "": "en", es: "es", pt: "pt", de: "de" };
  if (page.slug in HOME_LANGS) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://sizerule.com/#organization",
      name: "SizeRule",
      url: "https://sizerule.com",
      logo: "https://sizerule.com/logo.svg",
      description:
        "Free unit converters, standard room dimension guides, and space planning calculators.",
    });
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "SizeRule",
      url: page.canonicalUrl,
      inLanguage: HOME_LANGS[page.slug],
      publisher: { "@id": "https://sizerule.com/#organization" },
    });
  }

  // Diagram schema lookup
  const isSpanish = page.canonicalUrl.includes("/es/");
  const diagramKey = isSpanish ? `es-${page.slug}` : page.slug;
  const diagramInfo = DIAGRAM_SCHEMA_MAP[diagramKey] || DIAGRAM_SCHEMA_MAP[page.slug];

  // 2. Main schema (WebApplication or Article)
  if (page.schemaType === "WebApplication") {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: page.title,
      description: page.metaDescription,
      url: page.canonicalUrl,
      applicationCategory: "UtilityApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    });
  } else if (PAGE_TYPE_BY_SLUG[page.slug]) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": PAGE_TYPE_BY_SLUG[page.slug],
      name: page.h1,
      description: page.metaDescription,
      url: page.canonicalUrl,
      publisher: SIZERULE_ORG,
    });
  } else {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      description: page.metaDescription,
      url: page.canonicalUrl,
      datePublished: CONTENT_PUBLISHED,
      dateModified: CONTENT_LAST_REVIEWED,
      author: SIZERULE_ORG,
      publisher: SIZERULE_ORG,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": page.canonicalUrl,
      },
      ...(diagramInfo
        ? {
            image: {
              "@type": "ImageObject",
              url: diagramInfo.imageUrl,
              caption: diagramInfo.name,
            },
          }
        : {}),
    });
  }

  // 3. ImageObject schema for Google Image Pack Ranking
  if (diagramInfo) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "ImageObject",
      contentUrl: diagramInfo.imageUrl,
      url: diagramInfo.imageUrl,
      name: diagramInfo.name,
      description: diagramInfo.description,
      width: "1200",
      height: "750",
      encodingFormat: "image/png",
    });
  }

  // 4. FAQPage schema
  if (page.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  // 5. BreadcrumbList schema
  schemas.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: page.breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `https://sizerule.com${crumb.href}`,
    })),
  });

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

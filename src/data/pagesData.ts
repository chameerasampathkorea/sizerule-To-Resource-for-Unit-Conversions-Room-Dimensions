import type { Metadata } from "next";

export type SchemaType = "WebApplication" | "Article";

export interface FAQ {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface PageData {
  slug: string;
  category: string;
  title: string;
  metaDescription: string;
  h1: string;
  canonicalUrl: string;
  faqs: FAQ[];
  schemaType: SchemaType;
  breadcrumbs: BreadcrumbItem[];
  alternateLanguages?: {
    en?: string;
    es?: string;
    pt?: string;
    de?: string;
    "x-default"?: string;
  };
}

const SITE_URL = "https://sizerule.com";

export const pagesData: Record<string, PageData> = {
  home: {
    slug: "",
    category: "",
    title: "SizeRule – Free Unit Converters & Room Size Calculators",
    metaDescription:
      "Convert inches to feet, cm to feet and cm to inches instantly, and explore standard room dimensions. Free calculators with ready-made conversion tables.",
    h1: "Your Go-To Resource for Unit Conversions & Room Dimensions",
    canonicalUrl: `${SITE_URL}/`,
    schemaType: "WebApplication",
    breadcrumbs: [{ name: "Home", href: "/" }],
    alternateLanguages: {
      en: `${SITE_URL}/`,
      es: `${SITE_URL}/es/`,
      pt: `${SITE_URL}/pt/`,
      de: `${SITE_URL}/de/`,
      "x-default": `${SITE_URL}/`,
    },
    faqs: [
      {
        question: "What tools does SizeRule offer?",
        answer:
          "SizeRule offers instant unit converters (inches to feet, cm to feet, cm to inches), standard room dimension guides with interactive calculators, and pre-rendered conversion tables for quick reference.",
      },
      {
        question: "Are SizeRule's tools free to use?",
        answer:
          "Yes, all tools on SizeRule are completely free with no signup required. Simply visit any converter or guide and start using it instantly.",
      },
      {
        question: "How accurate are the conversions?",
        answer:
          "All conversions use precise mathematical formulas. Results are displayed with up to 4 decimal places for maximum accuracy.",
      },
    ],
  },

  "inches-to-feet": {
    slug: "inches-to-feet",
    category: "converter",
    title: "Inches to Feet Converter – Instant Calculator & Conversion Table (1–200 in)",
    metaDescription:
      "Convert inches to feet and feet to inches instantly. Free calculator with formula, copy button and a conversion table from 1 to 200 inches.",
    h1: "Inches to Feet Converter",
    canonicalUrl: `${SITE_URL}/converter/inches-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/" },
      { name: "Inches to Feet", href: "/converter/inches-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/inches-to-feet/`,
      es: `${SITE_URL}/es/converter/inches-to-feet/`,
      pt: `${SITE_URL}/pt/converter/inches-to-feet/`,
      de: `${SITE_URL}/de/converter/inches-to-feet/`,
      "x-default": `${SITE_URL}/converter/inches-to-feet/`,
    },
    faqs: [
      {
        question: "How many feet are in an inch?",
        answer:
          "There are 0.0833 feet in one inch. To convert inches to feet, divide the number of inches by 12.",
      },
      {
        question: "How many inches are in a foot?",
        answer: "There are exactly 12 inches in one foot.",
      },
      {
        question: "How much is 1 inch in feet and 2 in to feet?",
        answer:
          "1 inch equals 0.0833 feet (or exactly 1/12 of a foot). For 2 inches, 2 in = 0.1667 feet (or 1/6 of a foot / 2/12 ft).",
      },
      {
        question: "13 inches is how many feet?",
        answer:
          "13 inches is 1.0833 feet, which equals 1 foot and 1 inch (1′ 1″). Since 12 inches equals 1 foot, 13 inches is 1 foot plus 1 remaining inch.",
      },
      {
        question: "What is 60 x 78 inches in feet?",
        answer:
          "60 × 78 inches in feet is 5 feet by 6.5 feet (5′ 0″ × 6′ 6″). Note that 60″ × 80″ is a standard Queen mattress size, making 60″ × 78″ a common dimension for custom, RV Queen, or European mattress sizes.",
      },
      {
        question: "What is 100 in to feet?",
        answer:
          "100 inches is equal to 8.3333 feet, or exactly 8 feet and 4 inches (8′ 4″). This is a common benchmark for residential ceiling clearances and full-length drape drops.",
      },
      {
        question: "What is the formula to convert inches to feet?",
        answer:
          'Feet = Inches ÷ 12. For example, 36 inches ÷ 12 = 3 feet. You can also express the result as feet and remaining inches: 38 inches = 3 feet 2 inches (since 38 ÷ 12 = 3 remainder 2).',
      },
      {
        question: "How do I convert feet and inches to just inches?",
        answer:
          "Multiply the number of feet by 12, then add the remaining inches. For example, 5 feet 7 inches = (5 × 12) + 7 = 67 inches.",
      },
    ],
  },

  "cm-to-feet": {
    slug: "cm-to-feet",
    category: "converter",
    title: "CM to Feet Converter – Centimeters to Feet & Inches Calculator + Table",
    metaDescription:
      "Convert centimeters to feet and inches instantly. Free calculator with popular heights (71cm, 90cm, 150cm, 180cm, 200cm, 213cm) and a full conversion table.",
    h1: "CM to Feet & Inches Converter",
    canonicalUrl: `${SITE_URL}/converter/cm-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/" },
      { name: "CM to Feet", href: "/converter/cm-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-feet/`,
      es: `${SITE_URL}/es/converter/cm-to-feet/`,
      pt: `${SITE_URL}/pt/converter/cm-to-feet/`,
      de: `${SITE_URL}/de/converter/cm-to-feet/`,
      "x-default": `${SITE_URL}/converter/cm-to-feet/`,
    },
    faqs: [
      {
        question: "How do I convert cm to feet?",
        answer:
          "Divide the centimeter value by 30.48 to get feet. For example, 180 cm ÷ 30.48 = 5.906 feet, or 5 feet 10.87 inches.",
      },
      {
        question: "What is 71 cm to feet?",
        answer:
          "71 cm to feet is 2.3294 feet (2.33 ft), or exactly 2 feet 3.95 inches (approx. 2′ 4″). 71 cm is the standard global height for dining tables and office study desks.",
      },
      {
        question: "How do I convert 200 cm to feet?",
        answer:
          "To convert 200 cm to feet, divide by 30.48: 200 cm = 6.5617 feet (6.56 ft), or 6 feet 6.74 inches (approx. 6′ 6 3/4″). 200 cm represents 2 full meters, the standard length for adult bed frames and door passages.",
      },
      {
        question: "How tall is 170 cm in feet?",
        answer: "170 cm is approximately 5 feet 6.93 inches (5′ 7″ rounded).",
      },
      {
        question: "What is 180 cm in feet and inches?",
        answer: "180 cm equals approximately 5 feet 10.87 inches (about 5′ 11″ rounded).",
      },
      {
        question: "How do I convert feet to cm?",
        answer:
          "Multiply the number of feet by 30.48. For example, 6 feet × 30.48 = 182.88 cm.",
      },
    ],
  },

  "cm-to-inches": {
    slug: "cm-to-inches",
    category: "converter",
    title: "CM to Inches Converter – Centimeters to Inches Calculator & Table",
    metaDescription:
      "Convert centimeters to inches instantly. Free calculator answering 7.8 cm, 10-20 cm, 82 cm, 120 cm, and 150 cm in inches with pre-rendered conversion tables.",
    h1: "CM to Inches Converter",
    canonicalUrl: `${SITE_URL}/converter/cm-to-inches/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/" },
      { name: "CM to Inches", href: "/converter/cm-to-inches/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-inches/`,
      es: `${SITE_URL}/es/converter/cm-to-inches/`,
      pt: `${SITE_URL}/pt/converter/cm-to-inches/`,
      de: `${SITE_URL}/de/converter/cm-to-inches/`,
      "x-default": `${SITE_URL}/converter/cm-to-inches/`,
    },
    faqs: [
      {
        question: "What is 7.8 cm in inches and 7 - 8 cm in inches?",
        answer:
          "7.8 cm equals 3.0709 inches (approx. 3 1/16″). For the range 7 - 8 cm in inches: 7 cm = 2.7559″ (~2 3/4″), 7.8 cm = 3.0709″ (~3 1/16″), and 8 cm = 3.1496″ (~3 1/8″).",
      },
      {
        question: "What is 10 - 20 cm in inches?",
        answer:
          "10 - 20 cm in inches spans from 3.937 inches (10 cm = ~3 15/16″) up to 7.874 inches (20 cm = ~7 7/8″). Common benchmarks: 10 cm = 3.94″, 12 cm = 4.72″, 14 cm = 5.51″, 15 cm = 5.91″, 16 cm = 6.30″, 18 cm = 7.09″, and 20 cm = 7.87″.",
      },
      {
        question: "What is 82 cm in inches?",
        answer:
          "82 cm equals 32.2835 inches (32.28″, approximately 32 1/4 inches or 2 feet 8.3 inches). This is a standard architectural height for European kitchen base cabinets and bathroom vanities.",
      },
      {
        question: "What's 120 centimeters in inches?",
        answer:
          "120 centimeters in inches is 47.2441 inches (47.24″, approx. 47 1/4 inches or 3 feet 11.24 inches — nearly 4 feet). 120 cm is the worldwide standard width for compact office desks, study tables, and dining consoles.",
      },
      {
        question: "What is 150 cm in inches?",
        answer:
          "150 cm equals 59.0551 inches (59.06″, approx. 59 1/16 inches or 4 feet 11.06 inches — just 1 inch shy of 5 feet). It is standard for 5-foot bathtubs, dressers, and closet doors.",
      },
      {
        question: "How many inches are in a centimeter?",
        answer:
          "There are approximately 0.3937 inches in one centimeter. To convert cm to inches, multiply by 0.3937 (or divide by 2.54).",
      },
      {
        question: "What is the formula to convert cm to inches?",
        answer:
          "Inches = Centimeters × 0.3937 (or Centimeters ÷ 2.54). For example, 10 cm ÷ 2.54 = 3.937 inches.",
      },
      {
        question: "How do I convert inches to cm?",
        answer:
          "Multiply the number of inches by 2.54. For example, 12 inches × 2.54 = 30.48 cm.",
      },
    ],
  },

  "standard-bedroom-size": {
    slug: "standard-bedroom-size",
    category: "dimensions",
    title: "Standard Bedroom Sizes – Master, Small & Kids Rooms",
    metaDescription:
      "Standard bedroom sizes: master (14×16 ft), medium (12×12 ft), small (10×10 ft) and kids rooms, plus an interactive square footage and bed fit visualizer.",
    h1: "Standard Bedroom Sizes Guide",
    canonicalUrl: `${SITE_URL}/dimensions/standard-bedroom-size/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/" },
      { name: "Standard Bedroom Size", href: "/dimensions/standard-bedroom-size/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/standard-bedroom-size/`,
      es: `${SITE_URL}/es/dimensions/standard-bedroom-size/`,
      pt: `${SITE_URL}/pt/dimensions/standard-bedroom-size/`,
      de: `${SITE_URL}/de/dimensions/standard-bedroom-size/`,
      "x-default": `${SITE_URL}/dimensions/standard-bedroom-size/`,
    },
    faqs: [
      {
        question: "What is the standard size of a master bedroom?",
        answer:
          "A standard master bedroom is typically 14 × 16 feet (4.27 × 4.88 meters), providing approximately 224 square feet (20.8 m²). Larger master bedrooms can be 16 × 20 feet or more.",
      },
      {
        question: "What is a good size for a medium bedroom?",
        answer:
          "A medium bedroom is typically 12 × 12 feet (3.66 × 3.66 meters), providing 144 square feet (13.4 m²). This comfortably fits a queen-size bed with nightstands.",
      },
      {
        question: "What is the minimum bedroom size?",
        answer:
          "Most building codes require a minimum bedroom size of 70 square feet (6.5 m²) with at least 7 feet in any horizontal direction. However, a comfortable small bedroom is typically around 10 × 10 feet (100 sq ft).",
      },
      {
        question: "What size bed fits in a 10×10 room?",
        answer:
          "A 10 × 10 foot room (100 sq ft) comfortably fits a full/double bed (54 × 75 inches) with room for a small nightstand and dresser. A queen bed can fit but leaves limited walking space.",
      },
      {
        question: "How do I calculate room square footage?",
        answer:
          "Multiply the room length by its width. For example, a 12 × 14 foot room has 168 square feet. For meters, multiply length (m) × width (m) to get square meters.",
      },
    ],
  },

  /* ════════════════════════════════════════════
   *  PHASE 2 – NEW HIGH-TRAFFIC PAGES
   * ════════════════════════════════════════════ */

  "small-bathroom-dimensions": {
    slug: "small-bathroom-dimensions",
    category: "dimensions",
    title: "Small Bathroom Dimensions – Half & Full Baths",
    metaDescription:
      "Average and small bathroom dimensions for half, three-quarter, full and master baths, with an interactive minimum clearance and layout checker.",
    h1: "Small & Average Bathroom Dimensions Guide",
    canonicalUrl: `${SITE_URL}/dimensions/small-bathroom-dimensions/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/" },
      { name: "Bathroom Dimensions", href: "/dimensions/small-bathroom-dimensions/" },
    ],
    faqs: [
      {
        question: "What is the minimum size for a half bathroom?",
        answer:
          "A half bathroom (powder room) requires a minimum of about 11–18 square feet. The smallest practical layout is roughly 3 × 6 feet (0.9 × 1.8 m), which allows space for a toilet and a small wall-mounted sink with the required 15-inch clearance from center of toilet to any side wall.",
      },
      {
        question: "What is a standard full bathroom size?",
        answer:
          "A standard full bathroom typically measures 5 × 8 feet (40 sq ft / 3.7 m²) and includes a bathtub/shower combo, toilet, and single-sink vanity. This is the most common size found in U.S. residential construction.",
      },
      {
        question: "What clearance is required in front of a toilet?",
        answer:
          "The International Residential Code (IRC) requires a minimum of 21 inches (53 cm) of clear floor space in front of a toilet. The NKBA (National Kitchen & Bath Association) recommends 24 inches (61 cm) for comfortable use, and ADA-compliant bathrooms need at least 48 inches.",
      },
      {
        question: "How big should a master bathroom be?",
        answer:
          "A master bathroom is typically 6 × 10 feet to 10 × 14 feet (60–140 sq ft). Luxury master baths can be 12 × 16 feet or larger (192+ sq ft), featuring a separate shower stall, freestanding tub, double vanity, and a private toilet room.",
      },
      {
        question: "What is a three-quarter (¾) bathroom?",
        answer:
          "A three-quarter bathroom contains a toilet, sink, and a standing shower (no bathtub). It typically measures 4 × 6 to 6 × 8 feet (24–48 sq ft) and is common in guest suites, secondary bedrooms, and basement finishes.",
      },
    ],
  },

  "standard-kitchen-counter-height": {
    slug: "standard-kitchen-counter-height",
    category: "dimensions",
    title: "Standard Kitchen Counter Height – Island & Cabinets",
    metaDescription:
      "Standard kitchen countertop height (36 in), island height and wall cabinet height, plus an interactive kitchen ergonomics and work triangle calculator.",
    h1: "Standard Kitchen Counter, Island & Cabinet Height Guide",
    canonicalUrl: `${SITE_URL}/dimensions/standard-kitchen-counter-height/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/" },
      { name: "Kitchen Counter Height", href: "/dimensions/standard-kitchen-counter-height/" },
    ],
    faqs: [
      {
        question: "What is the standard kitchen countertop height?",
        answer:
          "The standard kitchen countertop height is 36 inches (91.4 cm) from the finished floor. This includes a 34.5-inch base cabinet plus a 1.5-inch countertop slab. This height is ergonomically designed for the average adult standing height of 5′ 4″ to 5′ 10″.",
      },
      {
        question: "What is the standard height for a kitchen island?",
        answer:
          "A standard kitchen island matches the countertop at 36 inches. If the island has a raised breakfast bar, the bar section is typically 42 inches (107 cm) high and uses bar-height stools (28–30 inch seat height). Some islands use a counter-height bar at 36 inches with 24–26 inch stools.",
      },
      {
        question: "How high should upper kitchen cabinets be mounted?",
        answer:
          "Upper (wall) kitchen cabinets are typically installed with the bottom edge 18 inches (45.7 cm) above the countertop, which places the bottom of the cabinet at 54 inches from the floor. Over a range, they should be 24–30 inches above the cooktop for ventilation safety.",
      },
      {
        question: "What is the kitchen work triangle and what are the ideal distances?",
        answer:
          "The kitchen work triangle connects the sink, refrigerator, and cooktop/range. Each leg should measure between 4 and 9 feet. The total perimeter of the triangle should be between 13 and 26 feet for maximum efficiency, and no leg should cross a major traffic path.",
      },
      {
        question: "What counter height is best for someone shorter or taller than average?",
        answer:
          "For people under 5′ 3″ (160 cm), a counter height of 32–34 inches may be more comfortable. For people over 6′ (183 cm), 38–40 inches is recommended. ADA-accessible counters should be 28–34 inches to allow seated use from a wheelchair.",
      },
    ],
  },

  "bedroom-tv-size": {
    slug: "bedroom-tv-size",
    category: "dimensions",
    title: "What Size TV for a Bedroom? Viewing Distance Guide",
    metaDescription:
      "Find the ideal bedroom TV size for your viewing distance. Free calculator gives the screen size in inches and the best mounting height.",
    h1: "Bedroom TV Size Guide & Viewing Distance Calculator",
    canonicalUrl: `${SITE_URL}/dimensions/bedroom-tv-size/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/" },
      { name: "Bedroom TV Size", href: "/dimensions/bedroom-tv-size/" },
    ],
    faqs: [
      {
        question: "What size TV is best for a bedroom?",
        answer:
          "For most bedrooms with a viewing distance of 6–8 feet, a 43 to 55-inch TV is ideal. A 10 × 10 ft room typically pairs best with a 40–43 inch screen, while a 12 × 14 ft room or larger can comfortably accommodate a 50–55 inch TV.",
      },
      {
        question: "How do I calculate the ideal TV size from viewing distance?",
        answer:
          "The THX recommendation is to divide your viewing distance (in inches) by 1.2 to get the maximum diagonal screen size, or by 1.6 for minimum. The SMPTE 30° standard suggests Distance (inches) ÷ 1.6 = ideal screen size. For example, 8 feet (96 inches) ÷ 1.6 ≈ 60-inch TV.",
      },
      {
        question: "How high should I mount a TV in a bedroom?",
        answer:
          "When watching from bed, the center of the TV screen should be at your eye level in a reclined or propped-up position—typically 40–48 inches from the floor. The exact height depends on bed height, headboard size, and your typical watching angle.",
      },
      {
        question: "Is a 65-inch TV too big for a bedroom?",
        answer:
          "A 65-inch TV is suitable if your viewing distance is at least 8–9 feet (2.4–2.7 m). In a standard 10 × 10 bedroom where you sit 6 feet from the screen, 65 inches may cause eye strain and require excessive head movement. Stick to 43–50 inches for smaller rooms.",
      },
      {
        question: "Does TV resolution affect the recommended viewing distance?",
        answer:
          "Yes. 4K UHD TVs can be viewed from closer distances than 1080p screens without visible pixels. For 4K, a comfortable range is 1 to 1.5 times the screen diagonal. For 1080p, 1.5 to 2.5 times the diagonal is recommended to avoid seeing individual pixels.",
      },
    ],
  },

  "dining-table-height": {
    slug: "dining-table-height",
    category: "dimensions",
    title: "Standard Dining Table Height & Seating Guide",
    metaDescription:
      "Standard dining table heights (28–30 in), counter height (34–36 in) and bar height (40–42 in), plus a calculator for table size and seating capacity.",
    h1: "Dining Table Height, Size & Seating Capacity Guide",
    canonicalUrl: `${SITE_URL}/dimensions/dining-table-height/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/" },
      { name: "Dining Table Height", href: "/dimensions/dining-table-height/" },
    ],
    faqs: [
      {
        question: "What is the standard height of a dining table?",
        answer:
          "A standard dining table height is 28 to 30 inches (71–76 cm) from the floor to the tabletop. This is designed to pair with standard dining chairs that have a seat height of 17–19 inches, leaving 10–12 inches of clearance between the seat and the underside of the table.",
      },
      {
        question: "What is the difference between counter-height and bar-height tables?",
        answer:
          "Counter-height tables are 34–36 inches tall (86–91 cm) and pair with 24–26 inch stools. Bar-height tables are 40–42 inches tall (102–107 cm) and pair with 28–30 inch bar stools. Standard dining tables are 28–30 inches tall with 17–19 inch chairs.",
      },
      {
        question: "How much space does each person need at a dining table?",
        answer:
          "Each person requires approximately 24 inches (61 cm) of table width for comfortable dining. For formal or generous seating, allow 28–30 inches per person. This measurement helps you calculate how many place settings fit along each side of a rectangular table.",
      },
      {
        question: "What size dining table fits in a 10×12 foot room?",
        answer:
          "A 10 × 12 foot dining room comfortably fits a 36 × 60 inch rectangular table (seats 6) or a 48-inch round table (seats 4–6). You need at least 36 inches of clearance between the table edge and the wall for pulling out chairs and walking behind seated diners.",
      },
      {
        question: "How do I choose between a round and rectangular dining table?",
        answer:
          "Round tables are ideal for square rooms and intimate gatherings of 4–6 people—they promote conversation and have no sharp corners. Rectangular tables maximize seating in longer rooms and can accommodate 6–12+ people. Oval tables combine the benefits of both shapes.",
      },
    ],
  },

  "room-square-footage": {
    slug: "room-square-footage",
    category: "calculator",
    title: "Room Square Footage Calculator (L-Shape & More)",
    metaDescription:
      "Calculate room square footage for rectangles, L-shapes, and bay windows. Instant sq ft, sq m, flooring, and paint estimates. Free multi-shape area calculator.",
    h1: "Room Square Footage & Area Calculator",
    canonicalUrl: `${SITE_URL}/calculator/room-square-footage/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Calculators", href: "/calculator/" },
      { name: "Room Square Footage", href: "/calculator/room-square-footage/" },
    ],
    faqs: [
      {
        question: "How do I calculate the square footage of a room?",
        answer:
          "For a rectangular room, multiply the length by the width (both in feet). For example, a 12 × 14 foot room = 168 sq ft. For irregular shapes like L-shapes, divide the room into rectangles, calculate each area, then add them together.",
      },
      {
        question: "How do I convert square feet to square meters?",
        answer:
          "Multiply square feet by 0.0929. For example, 200 sq ft × 0.0929 = 18.58 m². Conversely, multiply square meters by 10.764 to get square feet.",
      },
      {
        question: "How many boxes of flooring do I need for a room?",
        answer:
          "Measure your room's total square footage, then add 10% for waste and cuts. Divide the total by the coverage per box (printed on the box—commonly 20–25 sq ft per box for standard planks). Round up to the nearest whole box.",
      },
      {
        question: "How do I calculate paint needed for a room?",
        answer:
          "Calculate wall area: perimeter × wall height, then subtract window and door areas. One gallon of paint covers approximately 350–400 sq ft. Divide your net wall area by 375 for an estimate. Most rooms need 2 coats, so double the gallons for full coverage.",
      },
      {
        question: "How do I measure an L-shaped room?",
        answer:
          "Divide the L-shape into two rectangles. Measure the length and width of each rectangle separately, calculate the area of each (length × width), then add both areas together to get the total square footage of the L-shaped room.",
      },
    ],
  },

  "2d-room-layout-planner": {
    slug: "2d-room-layout-planner",
    category: "tools",
    title: "Free 2D Room Layout Planner – Drag & Drop Furniture",
    metaDescription:
      "Free interactive 2D room planner: enter room dimensions, drag and drop beds, sofas, desks and tables, and see the free floor space instantly.",
    h1: "2D Room Layout Planner & Furniture Visualizer",
    canonicalUrl: `${SITE_URL}/tools/2d-room-layout-planner/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Calculators", href: "/calculator/" },
      { name: "2D Room Layout Planner", href: "/tools/2d-room-layout-planner/" },
    ],
    faqs: [
      {
        question: "How does the 2D room layout planner work?",
        answer:
          "Enter your room's width and length in feet or meters. The planner draws a scaled floor plan on a canvas. Toggle standard furniture items (King/Queen bed, sofa, desk, dining table) to place them in the room and see how much floor space and walking clearance remains.",
      },
      {
        question: "Can I use this planner for any room shape?",
        answer:
          "The planner is designed for rectangular rooms. Enter the width and length and then add furniture items to visualize your layout. For L-shaped rooms, consider using the Room Square Footage Calculator alongside this tool.",
      },
      {
        question: "What furniture items can I add to the room plan?",
        answer:
          "You can toggle standard furniture items including a King bed (76 × 80 in), Queen bed (60 × 80 in), a 3-seater sofa (84 × 36 in), a standard desk (48 × 24 in), and a 4-person dining table (48 × 36 in). Each item shows its real-world dimensions.",
      },
      {
        question: "How much walking clearance should I leave around furniture?",
        answer:
          "Aim for a minimum of 24–36 inches (61–91 cm) of walking clearance around main traffic paths. Leave at least 36 inches in front of dressers and closets, and 24 inches on each side of a bed. The planner highlights tight areas automatically.",
      },
      {
        question: "Is this room planner free to use?",
        answer:
          "Yes, the 2D Room Layout Planner is 100% free with no signup or account required. It runs entirely in your browser—no data is sent to any server. You can use it as many times as you like on desktop or mobile devices.",
      },
    ],
  },

  /* ════════════════════════════════════════════
   *  PHASE 4 – HIGH-TRAFFIC ENGLISH TOOLS & GUIDES
   * ════════════════════════════════════════════ */

  "meters-to-feet": {
    slug: "meters-to-feet",
    category: "converter",
    title: "Meters to Feet Converter – Convert m to ft and in (Instant Calculator & Table)",
    metaDescription:
      "Convert meters to feet and inches instantly. Free calculator with decimal and fractional inches, plus a conversion table from 1 to 100 meters.",
    h1: "Meters to Feet & Inches Converter",
    canonicalUrl: `${SITE_URL}/converter/meters-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/" },
      { name: "Meters to Feet", href: "/converter/meters-to-feet/" },
    ],
    faqs: [
      {
        question: "How many feet are in a meter?",
        answer:
          "There are exactly 3.280839895 feet in one meter (approximately 3.2808 feet). To convert meters to feet, multiply the number of meters by 3.28084 (or divide by 0.3048).",
      },
      {
        question: "What is the formula to convert meters to feet?",
        answer:
          "Feet = Meters × 3.28084 (or Feet = Meters ÷ 0.3048). For example, 2.5 meters × 3.28084 = 8.2021 feet.",
      },
      {
        question: "How do I convert meters to feet and inches?",
        answer:
          "First, convert meters to total inches: Inches = Meters × 39.3701. Then divide total inches by 12 to find whole feet, and the remainder represents remaining inches. For example, 3 meters = 118.11 inches = 9 feet and 10.11 inches (9′ 10.11″).",
      },
      {
        question: "What is 2.4m, 2.7m, and 3m in feet (standard ceiling heights)?",
        answer:
          "2.4 meters equals 7.874 feet (7′ 10.5″, the standard European/Commonwealth ceiling height, equivalent to 8 ft). 2.7 meters equals 8.858 feet (8′ 10.3″, standard 9 ft high ceiling). 3.0 meters equals 9.843 feet (9′ 10.1″, modern 10 ft luxury ceiling).",
      },
      {
        question: "How much is 4 meters and 5 meters in feet?",
        answer:
          "4 meters is 13.1234 feet (13′ 1.48″), which is a common dimension for living rooms and master suites. 5 meters is 16.4042 feet (16′ 4.85″), a typical length for large open-plan dining and great rooms.",
      },
    ],
  },

  "mm-to-inches": {
    slug: "mm-to-inches",
    category: "converter",
    title: "MM to Inches Converter – Millimeters to Fractional & Decimal Inches Table",
    metaDescription:
      "Convert millimeters to inches in decimals and fractions (1/16, 1/32, 1/64). Free calculator plus a 1–1000 mm table for cabinetry and hardware.",
    h1: "Millimeters to Inches Converter",
    canonicalUrl: `${SITE_URL}/converter/mm-to-inches/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/" },
      { name: "MM to Inches", href: "/converter/mm-to-inches/" },
    ],
    faqs: [
      {
        question: "How many inches are in a millimeter?",
        answer:
          "There are 0.0393701 inches in 1 millimeter. To convert millimeters to inches, divide millimeters by 25.4 (or multiply by 0.03937).",
      },
      {
        question: "How many millimeters are in an inch?",
        answer:
          "There are exactly 25.4 millimeters in one international inch. This is an exact definition agreed internationally in 1959.",
      },
      {
        question: "How do you convert millimeters to fractional inches for woodworking?",
        answer:
          "Divide mm by 25.4 to get decimal inches. Take the decimal remainder and multiply by 16 (for 1/16″), 32 (for 1/32″), or 64 (for 1/64″) and round to the nearest whole integer. Simplify the fraction if even.",
      },
      {
        question: "What is 35 mm in inches for cabinet hinge cup boring?",
        answer:
          "35 mm equals 1.378 inches, which is approximately 1 3/8 inches (1.375″). European concealed 35mm cup hinges (such as Blum, Salice, Grass) require a 35mm Forstner bit bore.",
      },
      {
        question: "What are common plywood thicknesses in mm and inches?",
        answer:
          "Common plywood standards: 3 mm (~1/8″), 6 mm (~1/4″), 12 mm (~1/2″), 15 mm (~5/8″), 18 mm / 19 mm (~3/4″ cabinet-grade core), and 25 mm (~1″ commercial shelving).",
      },
    ],
  },

  "tile-calculator": {
    slug: "tile-calculator",
    category: "calculator",
    title: "Tile Calculator – Floor & Wall Tiles, Grout & Boxes",
    metaDescription:
      "Free tile calculator: enter room size in feet or meters, tile size, grout gap and wastage to get the tile count, square footage and boxes needed.",
    h1: "Room Tile Calculator – Floor & Wall Tile Estimator",
    canonicalUrl: `${SITE_URL}/calculator/tile-calculator/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Calculators", href: "/calculator/" },
      { name: "Tile Calculator", href: "/calculator/tile-calculator/" },
    ],
    faqs: [
      {
        question: "How many tiles do I need for my room?",
        answer:
          "Calculate total room square footage (Length × Width). Calculate single tile area in square feet: (Tile Width × Tile Length in inches) ÷ 144. Divide room area by tile area to get exact tile count, then add 10% to 15% for cuts and waste.",
      },
      {
        question: "Why is a 10% to 15% tile wastage buffer necessary?",
        answer:
          "Tiles must be cut to fit perimeter walls, corners, plumbing fixtures, and doorways. Cuts produce irreversible scrap. A standard grid installation requires 10% extra, while diagonal, herringbone, or chevron patterns require 15% to 20% waste allowance.",
      },
      {
        question: "How do I calculate how many boxes of tile to buy?",
        answer:
          "Divide your total tiles needed (including the 10% waste buffer) by the number of tiles packed per box (usually listed on the packaging, commonly 8, 10, or 12). Always round up to the next full box, as retailers do not sell loose tiles.",
      },
      {
        question: "Does grout spacing affect the number of tiles needed?",
        answer:
          "Yes, particularly for smaller tiles like subway (3×6″) or mosaic tiles. A 1/8″ or 1/4″ grout line expands each tile's footprint by up to 2% to 4%. For large format tiles (12×24″ or 24×24″), grout line impact is minimal (< 0.5%).",
      },
      {
        question: "What size tile is best for small bathrooms or kitchens?",
        answer:
          "Contrary to popular belief, large-format 12×24″ tiles work exceptionally well in small bathrooms because fewer grout lines create a clean, uncluttered visual plane that makes small spaces feel expansive.",
      },
    ],
  },

  "paint-calculator": {
    slug: "paint-calculator",
    category: "calculator",
    title: "Paint Calculator – Gallons & Liters for Walls",
    metaDescription:
      "Free paint calculator: enter room size, wall height, doors and windows to get the paintable area and gallons or liters needed for 1 or 2 coats.",
    h1: "Paint Calculator – Wall & Ceiling Paint Estimator",
    canonicalUrl: `${SITE_URL}/calculator/paint-calculator/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Calculators", href: "/calculator/" },
      { name: "Paint Calculator", href: "/calculator/paint-calculator/" },
    ],
    faqs: [
      {
        question: "How many square feet does 1 gallon of paint cover?",
        answer:
          "One gallon of quality interior wall paint typically covers 350 to 400 square feet (32.5 to 37 m²) on smooth, pre-primed drywall. Heavily textured or unprimed surfaces cover closer to 300 sq ft per gallon.",
      },
      {
        question: "How do I calculate paintable wall area minus doors and windows?",
        answer:
          "Multiply perimeter by ceiling height to get gross wall area: 2 × (Length + Width) × Height. Subtract 21 sq ft (2 m²) for each standard door and 15 sq ft (1.4 m²) for each standard window.",
      },
      {
        question: "Do I need 1 coat or 2 coats of paint?",
        answer:
          "Two coats are recommended for virtually all residential painting projects to ensure uniform sheen, true color depth, and full coverage. One coat is only acceptable when refreshing existing paint with the exact same color and brand.",
      },
      {
        question: "How much paint do I need for the ceiling?",
        answer:
          "Calculate ceiling area as Room Length × Room Width. Divide by 350 sq ft/gal. For a standard 12×14 ft room (168 sq ft), one single gallon of flat ceiling paint is plenty for two full coats.",
      },
      {
        question: "How much primer do I need before painting?",
        answer:
          "Primer covers roughly 300 to 350 sq ft per gallon. Apply 1 coat of primer over fresh bare drywall, patched spackle repairs, or when dramatically transitioning between contrasting dark and light paint colors.",
      },
    ],
  },

  "rug-size-for-living-room": {
    slug: "rug-size-for-living-room",
    category: "dimensions",
    title: "Living Room Rug Size Guide – 5x8, 8x10 & 9x12",
    metaDescription:
      "Living room rug size guide for 5x8, 8x10, 9x12 and 10x14 rugs, with all-legs-on, front-legs-only and legs-off layouts and an interactive visualizer.",
    h1: "Living Room Rug Size Guide – 5x8, 8x10 & 9x12 Placement Rules",
    canonicalUrl: `${SITE_URL}/dimensions/rug-size-for-living-room/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/" },
      { name: "Living Room Rug Sizes", href: "/dimensions/rug-size-for-living-room/" },
    ],
    faqs: [
      {
        question: "What is the most popular rug size for a living room?",
        answer:
          "The 8×10 ft (244 × 305 cm) area rug is the most versatile and popular living room rug size. It fits standard 84-inch sofas with front legs on the rug while accommodating coffee tables and accent chairs in rooms between 150 and 250 sq ft.",
      },
      {
        question: "Should all sofa legs sit on the living room rug?",
        answer:
          "Not necessarily. Designers follow three standard layouts: 1) Front-legs-only (gold standard, couch front feet sit 6–8″ on rug); 2) All-legs-on (luxurious island look for open-concept great rooms > 250 sq ft); and 3) All-legs-off (coffee table only, best for small compact spaces < 140 sq ft).",
      },
      {
        question: "How much bare floor border should be visible around an area rug?",
        answer:
          "Leave 14 to 24 inches (35 to 60 cm) of exposed hardwood, laminate, or tile floor between the edge of the area rug and the perimeter walls. In small apartments, this border can be reduced to 10 to 12 inches.",
      },
      {
        question: "What size rug do I need for an L-shaped sectional sofa?",
        answer:
          "Sectional sofas require at least a 9×12 ft (274 × 366 cm) or 10×14 ft rug so that both the chaise lounge and main seating sections rest comfortably on the rug with 6 to 8 inches of perimeter overhang.",
      },
      {
        question: "What is the proper clearance distance between a coffee table and sofa on a rug?",
        answer:
          "Maintain 14 to 18 inches (35 to 45 cm) of walking clearance between the sofa edge and the coffee table. This gives enough legroom while keeping drinks within natural reach.",
      },
    ],
  },

  "king-vs-queen-bed-dimensions": {
    slug: "king-vs-queen-bed-dimensions",
    category: "dimensions",
    title: "King vs Queen Bed Dimensions – Size Comparison",
    metaDescription:
      "Compare King vs Queen bed dimensions in inches, feet and cm, plus Twin, Full and Cal King sizes, minimum room sizes and walkway clearances.",
    h1: "King vs Queen Bed Dimensions – Complete Mattress Comparison Guide",
    canonicalUrl: `${SITE_URL}/dimensions/king-vs-queen-bed-dimensions/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/" },
      { name: "King vs Queen Bed Dimensions", href: "/dimensions/king-vs-queen-bed-dimensions/" },
    ],
    faqs: [
      {
        question: "What is the difference in dimensions between a King and Queen bed?",
        answer:
          "A King bed is 76 inches wide by 80 inches long (193 × 203 cm), whereas a Queen bed is 60 inches wide by 80 inches long (152 × 203 cm). A King mattress is exactly 16 inches (41 cm) wider than a Queen while sharing the identical 80-inch length.",
      },
      {
        question: "What is the minimum room size for a King bed vs a Queen bed?",
        answer:
          "A King bed requires a minimum bedroom size of 12 × 12 ft (144 sq ft / 13.4 m²) to maintain standard 30-inch walking clearances on both sides. A Queen bed fits comfortably in a 10 × 10 ft (100 sq ft / 9.3 m²) room.",
      },
      {
        question: "What is the difference between a California King and Standard King bed?",
        answer:
          "A Standard King is 76″ wide by 80″ long (wider, 42.2 sq ft), while a California King is 72″ wide by 84″ long (4″ narrower but 4″ longer). Cal King is designed for tall individuals over 6′2″ and longer, narrower bedrooms.",
      },
      {
        question: "How much walkway clearance is recommended around a bed?",
        answer:
          "Architectural standards recommend 30 to 36 inches (76 to 91 cm) of unobstructed walking space around the perimeter sides and foot of the bed. Absolute minimum clearance for tight secondary rooms is 24 inches (61 cm).",
      },
      {
        question: "Can King sheets or duvets fit on a Queen bed?",
        answer:
          "King fitted sheets are 16 inches too wide and will bunch up awkwardly on a Queen mattress. However, King duvets or comforters are frequently used on Queen beds by interior stylists for an elegant, draped hotel look.",
      },
    ],
  },

  /* ════════════════════════════════════════════
   *  TRUST / E-E-A-T PAGES
   * ════════════════════════════════════════════ */

  about: {
    slug: "about",
    category: "legal",
    title: "About SizeRule – Free Measurement Tools & Room Dimension Guides",
    metaDescription:
      "SizeRule is a free resource for unit conversions, room dimension guides and space-planning calculators, built for homeowners, designers and DIYers.",
    h1: "About SizeRule",
    canonicalUrl: `${SITE_URL}/about/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "About", href: "/about/" },
    ],
    faqs: [],
  },

  contact: {
    slug: "contact",
    category: "legal",
    title: "Contact SizeRule – Get in Touch",
    metaDescription:
      "Have questions, feedback, or partnership inquiries? Contact the SizeRule team. We're happy to help with measurement tools and room dimension guides.",
    h1: "Contact Us",
    canonicalUrl: `${SITE_URL}/contact/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Contact", href: "/contact/" },
    ],
    faqs: [],
  },

  "privacy-policy": {
    slug: "privacy-policy",
    category: "legal",
    title: "Privacy Policy – SizeRule",
    metaDescription:
      "SizeRule Privacy Policy. Learn how we handle your data, cookies, and third-party services on our free measurement tools and room guides website.",
    h1: "Privacy Policy",
    canonicalUrl: `${SITE_URL}/privacy-policy/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Privacy Policy", href: "/privacy-policy/" },
    ],
    faqs: [],
  },

  terms: {
    slug: "terms",
    category: "legal",
    title: "Terms of Service – SizeRule",
    metaDescription:
      "SizeRule Terms of Service. Understand the terms governing the use of our free unit conversion tools, room dimension guides, and space-planning calculators.",
    h1: "Terms of Service",
    canonicalUrl: `${SITE_URL}/terms/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Terms of Service", href: "/terms/" },
    ],
    faqs: [],
  },

  /* ════════════════════════════════════════════
   *  PHASE 3 – SPANISH (ES) MULTILINGUAL EXPANSION
   * ════════════════════════════════════════════ */

  "es-home": {
    slug: "es",
    category: "es",
    title: "SizeRule – Conversor de Unidades y Medidas de Habitaciones",
    metaDescription:
      "Calculadoras y conversores de unidades en español. Convertir cm a pies, pulgadas a pies, medidas estándar de dormitorios y habitaciones. 100% gratis.",
    h1: "Conversores de Unidades y Medidas Estándar de Habitaciones",
    canonicalUrl: `${SITE_URL}/es/`,
    schemaType: "WebApplication",
    breadcrumbs: [{ name: "Inicio", href: "/es/" }],
    alternateLanguages: {
      en: `${SITE_URL}/`,
      es: `${SITE_URL}/es/`,
      pt: `${SITE_URL}/pt/`,
      de: `${SITE_URL}/de/`,
      "x-default": `${SITE_URL}/`,
    },
    faqs: [
      {
        question: "¿Qué herramientas ofrece SizeRule en español?",
        answer:
          "SizeRule ofrece conversores de unidades al instante (centímetros a pies, pulgadas a pies, centímetros a pulgadas), guías de medidas estándar de dormitorios y habitaciones con calculadoras interactivas, y tablas de conversión pre-renderizadas para consulta rápida.",
      },
      {
        question: "¿Son gratuitas las calculadoras de SizeRule?",
        answer:
          "Sí, todas las herramientas y calculadoras de SizeRule son 100% gratuitas y de libre acceso, sin necesidad de registro ni descargas.",
      },
      {
        question: "¿Cómo se calculan las conversiones de unidades?",
        answer:
          "Todas las conversiones emplean factores matemáticos exactos (1 pulgada = 2,54 cm, 1 pie = 12 pulgadas = 30,48 cm). Los resultados se muestran con hasta 4 decimales y equivalencias en pies y pulgadas para máxima claridad.",
      },
      {
        question: "¿Cómo calculo los metros cuadrados de una habitación?",
        answer:
          "Para una habitación rectangular, multiplica el largo por el ancho en metros (ejemplo: 3,5 m × 4 m = 14 m²). Si mides en pies, multiplica largo por ancho para obtener pies cuadrados (sq ft), y divide entre 10,764 para pasarlo a metros cuadrados.",
      },
      {
        question: "¿Qué tamaño de cama cabe en mi habitación?",
        answer:
          "Como regla general de arquitectura e interiorismo, se recomienda dejar un mínimo de 60 a 70 cm de paso libre a los lados y a los pies de la cama para circular cómodamente y abrir cajones o armarios.",
      },
    ],
  },

  "es-cm-to-feet": {
    slug: "cm-to-feet",
    category: "es/converter",
    title: "Convertir CM a Pies y Pulgadas – Calculadora y Tabla",
    metaDescription:
      "Convierte centímetros a pies y pulgadas al instante. Calculadora gratis con alturas populares (150 cm, 180 cm), fórmula y tabla de 1 a 300 cm.",
    h1: "Convertidor de CM a Pies y Pulgadas",
    canonicalUrl: `${SITE_URL}/es/converter/cm-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Conversores", href: "/es/converter/" },
      { name: "CM a Pies", href: "/es/converter/cm-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-feet/`,
      es: `${SITE_URL}/es/converter/cm-to-feet/`,
      pt: `${SITE_URL}/pt/converter/cm-to-feet/`,
      de: `${SITE_URL}/de/converter/cm-to-feet/`,
      "x-default": `${SITE_URL}/converter/cm-to-feet/`,
    },
    faqs: [
      {
        question: "¿Cómo se convierten centímetros a pies?",
        answer:
          "Para convertir de centímetros a pies, divide el valor en centímetros entre 30,48 (ya que 1 pie equivale exactamente a 30,48 cm). Por ejemplo, 180 cm ÷ 30,48 = 5,9055 pies decimales, o 5 pies y 11 pulgadas.",
      },
      {
        question: "¿Cómo convertir 60 cm a pies?",
        answer:
          "60 cm equivale a 1,9685 pies decimales, lo que corresponde a 1 pie y 11,61 pulgadas (aproximadamente 2 pies). Es el fondo estándar para encimeras y lavabos.",
      },
      {
        question: "¿Cuántos pies son 150 cm?",
        answer:
          "150 cm equivale a 4,9213 pies decimales, lo que corresponde a 4 pies y 11,06 pulgadas (casi 5 pies). Es una medida común en bañeras y mesas de comedor.",
      },
      {
        question: "¿Cuánto es 180 cm en pies y pulgadas?",
        answer:
          "180 cm equivale a 5,9055 pies decimales, lo que corresponde a 5 pies y 10,87 pulgadas (5′ 11″). Es una estatura humana habitual.",
      },
      {
        question: "¿Cómo convertir 200 cm a pies?",
        answer:
          "200 cm equivale a 6,5617 pies decimales, lo que corresponde exactamente a 6 pies y 6,74 pulgadas (aproximadamente 6′ 6 3/4″). 200 cm equivale a 2 metros, longitud estándar de colchones y marcos de puerta.",
      },
      {
        question: "¿Cuánto es 170 cm en pies y pulgadas?",
        answer:
          "170 cm equivale a 5,577 pies decimales, lo que corresponde a 5 pies y 7 pulgadas (5′ 7″).",
      },
      {
        question: "¿Cuál es la fórmula para pasar de pies a centímetros?",
        answer:
          "Para convertir pies a centímetros, multiplica la cantidad de pies por 30,48. Por ejemplo, 6 pies × 30,48 = 182,88 cm.",
      },
      {
        question: "¿Cómo se calculan los pies y pulgadas a partir de centímetros?",
        answer:
          "Primero divide los centímetros entre 2,54 para obtener el total de pulgadas. Luego divide entre 12: el cociente entero representa los pies y el resto corresponde a las pulgadas sobrantes.",
      },
    ],
  },

  "es-cm-to-inches": {
    slug: "cm-to-inches",
    category: "es/converter",
    title: "Convertir CM a Pulgadas – Calculadora y Tabla de Centímetros a Pulgadas",
    metaDescription:
      "Convierte centímetros a pulgadas al instante. ¿Cuántas pulgadas son 150 cm? 59.06 in. Calculadora con fracciones y tabla de 1 a 200 cm.",
    h1: "Convertidor de CM a Pulgadas",
    canonicalUrl: `${SITE_URL}/es/converter/cm-to-inches/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Conversores", href: "/es/converter/" },
      { name: "CM a Pulgadas", href: "/es/converter/cm-to-inches/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-inches/`,
      es: `${SITE_URL}/es/converter/cm-to-inches/`,
      pt: `${SITE_URL}/pt/converter/cm-to-inches/`,
      de: `${SITE_URL}/de/converter/cm-to-inches/`,
      "x-default": `${SITE_URL}/converter/cm-to-inches/`,
    },
    faqs: [
      {
        question: "¿Cuántas pulgadas son 150 cm?",
        answer:
          "150 cm son exactamente 59,0551 pulgadas (59,06 pulgadas, o aproximadamente 59 y 1/16 pulgadas). En pies y pulgadas equivale a 4 pies y 11,06 pulgadas (casi 5 pies).",
      },
      {
        question: "¿Cuánto es 120 cm a pulgadas?",
        answer:
          "120 cm equivale a 47,2441 pulgadas (47,24 pulgadas, o aproximadamente 47 y 1/4 pulgadas). En pies y pulgadas equivale a 3 pies y 11,24 pulgadas (casi 4 pies), ancho estándar de escritorios de trabajo.",
      },
      {
        question: "¿Cuántas pulgadas tiene un centímetro?",
        answer:
          "Un centímetro equivale aproximadamente a 0,3937 pulgadas. Para convertir cualquier cantidad de centímetros a pulgadas, divide entre 2,54 (o multiplica por 0,3937).",
      },
      {
        question: "¿Cuál es la fórmula para convertir cm a pulgadas?",
        answer:
          "La fórmula exacta es: Pulgadas = Centímetros ÷ 2,54. Por ejemplo, 10 cm ÷ 2,54 = 3,937 pulgadas (casi 4 pulgadas).",
      },
      {
        question: "¿Cómo convertir pulgadas a centímetros?",
        answer:
          "Multiplica la cantidad de pulgadas por 2,54. Por ejemplo, 12 pulgadas × 2,54 = 30,48 cm.",
      },
      {
        question: "¿Cuánto es 100 cm en pulgadas?",
        answer:
          "100 centímetros equivalen exactamente a 39,37 pulgadas (aproximadamente 3 pies y 3,37 pulgadas).",
      },
      {
        question: "¿Cómo se leen las fracciones de pulgada en carpintería o construcción?",
        answer:
          "En carpintería las pulgadas se dividen en fracciones binarias: 1/2 (0,5″), 1/4 (0,25″), 3/4 (0,75″), 1/8 (0,125″), 3/8 (0,375″), 5/8 (0,625″) y 7/8 (0,875″). Nuestra tabla incluye la fracción más cercana para facilitar tus cortes y mediciones.",
      },
    ],
  },

  "es-inches-to-feet": {
    slug: "inches-to-feet",
    category: "es/converter",
    title: "Pulgadas a Pies – Calculadora y Tabla de Conversión",
    metaDescription:
      "Pulgadas a pies: convierte pulgadas a pies y pulgadas al instante, con respuestas para 13, 60 y 100 in. Calculadora gratis y tabla de 1 a 200 pulgadas.",
    h1: "Convertidor de Pulgadas a Pies (Pulgadas a Pies y Pulgadas)",
    canonicalUrl: `${SITE_URL}/es/converter/inches-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Conversores", href: "/es/converter/" },
      { name: "Pulgadas a Pies", href: "/es/converter/inches-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/inches-to-feet/`,
      es: `${SITE_URL}/es/converter/inches-to-feet/`,
      pt: `${SITE_URL}/pt/converter/inches-to-feet/`,
      de: `${SITE_URL}/de/converter/inches-to-feet/`,
      "x-default": `${SITE_URL}/converter/inches-to-feet/`,
    },
    faqs: [
      {
        question: "¿Cómo convertir pulgadas a pies (Convertir pulgadas a pies y pulgadas)?",
        answer:
          "Para convertir pulgadas a pies y pulgadas, divide la cantidad de pulgadas entre 12. El cociente representa los pies enteros y el resto las pulgadas. Por ejemplo: 75 pulgadas ÷ 12 = 6 pies con 3 pulgadas restantes (6′ 3″ / 6,25 ft).",
      },
      {
        question: "¿Cuánto es 1 pulgada en pies y 2 pulgadas en pies?",
        answer:
          "1 pulgada equivale a 0,0833 pies (1/12 de pie). 2 pulgadas equivale a 0,1667 pies (1/6 de pie o 2/12 ft).",
      },
      {
        question: "¿13 pulgadas cuántos pies son?",
        answer:
          "13 pulgadas son 1,0833 pies, o exactamente 1 pie y 1 pulgada (1′ 1″).",
      },
      {
        question: "¿Cuánto es 100 pulgadas en pies?",
        answer:
          "100 pulgadas son 8,3333 pies, lo que equivale exactamente a 8 pies y 4 pulgadas (8′ 4″).",
      },
      {
        question: "¿Cuántos pies tiene una pulgada?",
        answer:
          "Una pulgada equivale a 0,0833 pies (1/12 de pie). Para convertir pulgadas a pies, simplemente divide la cantidad de pulgadas entre 12.",
      },
      {
        question: "¿Cuántas pulgadas hay en un pie?",
        answer: "Hay exactamente 12 pulgadas en un pie.",
      },
      {
        question: "¿Cuál es la fórmula para convertir pulgadas a pies?",
        answer:
          "Pies = Pulgadas ÷ 12. Por ejemplo, 72 pulgadas ÷ 12 = 6 pies exactos. Si el número no es múltiplo de 12, se expresa como pies y pulgadas restantes: 75 pulgadas = 6 pies y 3 pulgadas.",
      },
      {
        question: "¿Cómo convertir pies y pulgadas a solo pulgadas?",
        answer:
          "Multiplica el número de pies por 12 y suma las pulgadas restantes. Por ejemplo, 5 pies y 8 pulgadas = (5 × 12) + 8 = 68 pulgadas.",
      },
    ],
  },

  "es-standard-bedroom-size": {
    slug: "standard-bedroom-size",
    category: "es/dimensions",
    title: "Medidas Estándar de Dormitorios (m y ft)",
    metaDescription:
      "Guía de medidas de dormitorios: recámara principal (14×16 ft / 4.3×4.9 m), mediana, pequeña e infantil, con calculadora interactiva de espacio y cama.",
    h1: "Medidas Estándar de Dormitorios y Habitaciones",
    canonicalUrl: `${SITE_URL}/es/dimensions/standard-bedroom-size/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Medidas", href: "/es/dimensions/" },
      { name: "Medidas de Dormitorios", href: "/es/dimensions/standard-bedroom-size/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/standard-bedroom-size/`,
      es: `${SITE_URL}/es/dimensions/standard-bedroom-size/`,
      pt: `${SITE_URL}/pt/dimensions/standard-bedroom-size/`,
      de: `${SITE_URL}/de/dimensions/standard-bedroom-size/`,
      "x-default": `${SITE_URL}/dimensions/standard-bedroom-size/`,
    },
    faqs: [
      {
        question: "¿Cuáles son las medidas estándar de un dormitorio principal?",
        answer:
          "Un dormitorio principal o recámara matrimonial mide habitualmente entre 4,20 × 4,80 metros (14 × 16 pies), ofreciendo unos 20 m² (224 sq ft). Este espacio permite colocar holgadamente una cama King o Queen con dos mesitas de noche, cómoda y armario.",
      },
      {
        question: "¿Cuánto mide un dormitorio mediano o secundario?",
        answer:
          "Un dormitorio mediano estándar mide aproximadamente 3,60 × 3,60 metros (12 × 12 pies), sumando unos 13 m² (144 sq ft). Es la medida perfecta para una cama Queen o Matrimonial con paso despejado a los lados.",
      },
      {
        question: "¿Cuáles son las medidas mínimas legales de una habitación?",
        answer:
          "Según el Código Residencial Internacional (IRC), una habitación habitable debe tener un mínimo de 6,5 m² (70 sq ft) de superficie útil y ninguna dimensión horizontal menor a 2,13 metros (7 pies), con al menos 2,13 metros de altura de techo.",
      },
      {
        question: "¿Qué tamaño de cama cabe en un dormitorio pequeño de 3×3 metros?",
        answer:
          "En una habitación de 3 × 3 metros (9 m² / 10 × 10 ft) cabe muy bien una cama individual (90×190 cm) o matrimonial/doble (135×190 cm). Una cama Queen (150×200 cm) puede caber, pero dejará pasillos estrechos para las puertas y mesitas.",
      },
      {
        question: "¿Cuánto espacio libre se debe dejar alrededor de la cama?",
        answer:
          "Se recomienda dejar al menos 60 a 75 cm (24 a 30 pulgadas) de espacio libre a ambos lados y a los pies de la cama para poder caminar cómodamente, hacer la cama y abrir cajones de las cómodas sin obstáculos.",
      },
    ],
  },

  /* ════════════════════════════════════════════
   *  CATEGORY INDEX HUBS (EN & ES)
   * ════════════════════════════════════════════ */

  converter: {
    slug: "converter",
    category: "converter",
    title: "Unit Converters – Inches, Feet, CM & MM",
    metaDescription:
      "Free length converters for construction, woodworking and interior design. Convert between inches, feet, centimeters and fractional measurements.",
    h1: "Unit Converters & Tape Measure Tools",
    canonicalUrl: `${SITE_URL}/converter/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/`,
      es: `${SITE_URL}/es/converter/`,
      pt: `${SITE_URL}/pt/converter/`,
      de: `${SITE_URL}/de/converter/`,
      "x-default": `${SITE_URL}/converter/`,
    },
    faqs: [
      {
        question: "What unit converters are available on SizeRule?",
        answer:
          "SizeRule provides dedicated calculators for converting inches to feet, centimeters to feet & inches, and centimeters to inches. Each tool includes instant formulas and reference charts.",
      },
      {
        question: "Are these unit converters free to use?",
        answer:
          "Yes, all converters on SizeRule are 100% free with no registration or download required. They work directly in any desktop or mobile browser.",
      },
      {
        question: "How do I convert between imperial and metric units?",
        answer:
          "To convert inches to cm, multiply by 2.54. To convert cm to inches, divide by 2.54. One foot equals 12 inches or 30.48 cm.",
      },
    ],
  },

  dimensions: {
    slug: "dimensions",
    category: "dimensions",
    title: "Standard Room Dimensions & Clearance Guides",
    metaDescription:
      "Architectural dimension guides: bedroom sizes, bathroom clearances, kitchen counter heights, bedroom TV distance and dining table heights.",
    h1: "Standard Room Dimensions & Furniture Guides",
    canonicalUrl: `${SITE_URL}/dimensions/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/`,
      es: `${SITE_URL}/es/dimensions/`,
      pt: `${SITE_URL}/pt/dimensions/`,
      de: `${SITE_URL}/de/dimensions/`,
      "x-default": `${SITE_URL}/dimensions/`,
    },
    faqs: [
      {
        question: "What room dimension guides are included?",
        answer:
          "We offer comprehensive dimension guides for standard bedrooms (master, medium, small), small bathroom clearances, kitchen counter & island heights, TV viewing distance, and dining table heights.",
      },
      {
        question: "What building codes and standards are referenced?",
        answer:
          "Our guides follow the International Residential Code (IRC), National Kitchen & Bath Association (NKBA) guidelines, and Architectural Graphic Standards.",
      },
      {
        question: "How much walking clearance should be left around furniture?",
        answer:
          "Architectural standards recommend 30–36 inches (76–91 cm) for major pathways, 24 inches (61 cm) around beds and bathroom fixtures, and 36 inches around dining tables for chair pull-out.",
      },
    ],
  },

  calculator: {
    slug: "calculator",
    category: "calculator",
    title: "Room Area & Floor Plan Calculators",
    metaDescription:
      "Free room square footage and floor plan calculators: area for rectangular and L-shaped rooms, tile and paint estimates, and a 2D layout planner.",
    h1: "Floor Plan Estimator & Space Calculators",
    canonicalUrl: `${SITE_URL}/calculator/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Calculators", href: "/calculator/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/calculator/`,
      es: `${SITE_URL}/es/calculator/`,
      pt: `${SITE_URL}/pt/calculator/`,
      de: `${SITE_URL}/de/calculator/`,
      "x-default": `${SITE_URL}/calculator/`,
    },
    faqs: [
      {
        question: "How does the floor plan estimator and room square footage calculator work?",
        answer:
          "The floor plan estimator allows you to enter room dimensions (length, width, L-shapes, or alcoves) to calculate exact square footage, square yardage, and square meters. It also calculates material waste multipliers (10% to 15%) for flooring boxes and paint gallons.",
      },
      {
        question: "What is the formula used by a floor plan estimator to calculate room area?",
        answer:
          "For rectangular rooms, Area = Length × Width. For L-shaped floor plans, the space is decomposed into two contiguous rectangles: Area = (Section A Length × Width) + (Section B Length × Width).",
      },
      {
        question: "What calculators are available in this section?",
        answer:
          "This section includes the multi-shape Room Square Footage Calculator & Floor Plan Estimator (rectangle, L-shape, bay window) and the interactive 2D Room Layout Planner with 90° rotation and CAD furniture previews.",
      },
      {
        question: "How do I calculate total square footage for irregular rooms?",
        answer:
          "Break the room into simple geometric sections (rectangles and triangles), calculate each area separately, and sum them together. Our multi-shape calculator does this automatically.",
      },
      {
        question: "How does the 2D Room Layout Planner help with remodeling?",
        answer:
          "The 2D Room Planner lets you enter your exact room dimensions and drag/rotate standard furniture to verify walking clearances and prevent overcrowded layouts before buying furniture.",
      },
    ],
  },

  "es-converter": {
    slug: "converter",
    category: "es/converter",
    title: "Conversores de Pulgadas, Pies y Centímetros",
    metaDescription:
      "Conversores de unidades online rápidos y precisos para carpintería, reformas y diseño. Convierte entre centímetros, pulgadas, pies y fracciones de pulgada.",
    h1: "Conversores de Unidades y Medidas",
    canonicalUrl: `${SITE_URL}/es/converter/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Conversores", href: "/es/converter/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/`,
      es: `${SITE_URL}/es/converter/`,
      pt: `${SITE_URL}/pt/converter/`,
      de: `${SITE_URL}/de/converter/`,
      "x-default": `${SITE_URL}/converter/`,
    },
    faqs: [
      {
        question: "¿Qué conversores de medidas ofrece SizeRule en español?",
        answer:
          "Disponemos de conversores especializados de centímetros a pies y pulgadas, centímetros a pulgadas con fracciones, y pulgadas a pies con tablas de referencia rápida.",
      },
      {
        question: "¿Son gratuitos estos conversores?",
        answer:
          "Sí, todas nuestras herramientas son 100% gratuitas, sin registro ni descargas, accesibles desde móviles y ordenadores.",
      },
      {
        question: "¿Cuál es la equivalencia exacta de pulgadas a centímetros?",
        answer:
          "Una pulgada equivale exactamente a 2,54 centímetros. Un pie equivale a 12 pulgadas o 30,48 centímetros.",
      },
    ],
  },

  "es-dimensions": {
    slug: "dimensions",
    category: "es/dimensions",
    title: "Medidas Estándar de Habitaciones",
    metaDescription:
      "Guías arquitectónicas y medidas estándar para dormitorios, baños, cocinas y comedores. Distancias mínimas de paso y distribución óptima del espacio.",
    h1: "Medidas Estándar y Guías de Espacios",
    canonicalUrl: `${SITE_URL}/es/dimensions/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Medidas", href: "/es/dimensions/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/`,
      es: `${SITE_URL}/es/dimensions/`,
      pt: `${SITE_URL}/pt/dimensions/`,
      de: `${SITE_URL}/de/dimensions/`,
      "x-default": `${SITE_URL}/dimensions/`,
    },
    faqs: [
      {
        question: "¿Qué guías de medidas residenciales se encuentran disponibles?",
        answer:
          "Ofrecemos guías completas para dormitorios estándar (principal, mediano, pequeño), holguras de baños, alturas de encimeras e islas de cocina, distancia de TV y medidas de mesas de comedor.",
      },
      {
        question: "¿Cuánto espacio libre se debe dejar como pasillo en una habitación?",
        answer:
          "Se aconseja dejar un mínimo de 60 a 90 cm (24 a 36 pulgadas) de paso despejado en las vías de circulación principales y alrededor de camas y muebles.",
      },
      {
        question: "¿Qué normativas arquitectónicas se toman como referencia?",
        answer:
          "Nuestras guías aplican el Código Residencial Internacional (IRC), directrices de la NKBA y Estándares Gráficos de Arquitectura.",
      },
    ],
  },

  "es-calculator": {
    slug: "calculator",
    category: "es/calculator",
    title: "Calculadoras de Metros Cuadrados y Plano 2D",
    metaDescription:
      "Calculadoras gratuitas de diseño y reformas: calcula metros cuadrados de suelos, pintura, baldosas y diseña habitaciones con el planificador 2D interactivo.",
    h1: "Calculadoras de Espacio y Superficie",
    canonicalUrl: `${SITE_URL}/es/calculator/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Calculadoras", href: "/es/calculator/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/calculator/`,
      es: `${SITE_URL}/es/calculator/`,
      pt: `${SITE_URL}/pt/calculator/`,
      de: `${SITE_URL}/de/calculator/`,
      "x-default": `${SITE_URL}/calculator/`,
    },
    faqs: [
      {
        question: "¿Qué herramientas incluye la sección de calculadoras?",
        answer:
          "Incluye la Calculadora de Metros Cuadrados multiforma (rectángulos, habitaciones en L y miradores) y el Planificador 2D de Habitaciones interactivo con rotación de 90°.",
      },
      {
        question: "¿Cómo calculo los metros cuadrados de una habitación en L?",
        answer:
          "Divide la estancia en dos rectángulos independientes, calcula el área de cada uno multiplicando largo por ancho y suma ambos resultados.",
      },
      {
        question: "¿Cómo me ayuda el Planificador 2D a organizar mis muebles?",
        answer:
          "Permite introducir las medidas reales de tu dormitorio o salón y colocar camas, sofás, escritorios y mesas a escala para comprobar si los pasillos quedan holgados antes de mover muebles pesados.",
      },
    ],
  },

  /* ════════════════════════════════════════════
   *  PHASE 4 – PORTUGUESE (PT) EXPANSION
   * ════════════════════════════════════════════ */

  "pt-home": {
    slug: "pt",
    category: "pt",
    title: "SizeRule – Conversor de Medidas e Tamanho de Quartos",
    metaDescription:
      "Calculadoras e conversores de unidades em português: converter cm para pés, cm para polegadas, polegadas para pés e medidas padrão de quartos. 100% grátis.",
    h1: "Conversor de Medidas, Tamanho de Quartos e Calculadora de Área",
    canonicalUrl: `${SITE_URL}/pt/`,
    schemaType: "WebApplication",
    breadcrumbs: [{ name: "Início", href: "/pt/" }],
    alternateLanguages: {
      en: `${SITE_URL}/`,
      es: `${SITE_URL}/es/`,
      pt: `${SITE_URL}/pt/`,
      de: `${SITE_URL}/de/`,
      "x-default": `${SITE_URL}/`,
    },
    faqs: [
      {
        question: "Quais ferramentas o SizeRule oferece em português?",
        answer:
          "O SizeRule disponibiliza conversores instantâneos (cm para pés e polegadas, cm para polegadas, polegadas para pés), guias de dimensões de cômodos com calculadoras interativas e tabelas completas pré-renderizadas.",
      },
      {
        question: "As calculadoras e conversores são gratuitos?",
        answer:
          "Sim, todas as ferramentas do SizeRule são 100% gratuitas, sem necessidade de cadastro, download ou cartão de crédito.",
      },
      {
        question: "Como funciona a conversão entre o sistema métrico e imperial?",
        answer:
          "Utilizamos padrões internacionais exatos: 1 polegada = 2,54 cm; 1 pé = 30,48 cm = 12 polegadas. Os resultados são exibidos com precisão decimal e frações.",
      },
      {
        question: "Como calcular metros quadrados de um quarto?",
        answer:
          "Multiplique o comprimento pela largura em metros (exemplo: 3,5 m × 4,0 m = 14 m²). Se as medidas forem em pés, multiplique comprimento por largura e divida por 10,764 para obter metros quadrados.",
      },
      {
        question: "Qual o espaço mínimo de circulação recomendado ao redor da cama?",
        answer:
          "Arquitetos e designers de interiores recomendam no mínimo 60 a 70 cm de espaço livre nas laterais e no pé da cama para permitir passagem confortável e abertura de gavetas e armários.",
      },
    ],
  },

  "pt-converter": {
    slug: "converter",
    category: "pt/converter",
    title: "Conversores de Polegadas, Pés e Centímetros",
    metaDescription:
      "Conversores online rápidos e precisos para marcenaria, arquitetura e reformas. Converta entre centímetros, polegadas, pés e frações de polegada.",
    h1: "Conversores de Unidades e Trena Digital",
    canonicalUrl: `${SITE_URL}/pt/converter/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Início", href: "/pt/" },
      { name: "Conversores", href: "/pt/converter/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/`,
      es: `${SITE_URL}/es/converter/`,
      pt: `${SITE_URL}/pt/converter/`,
      de: `${SITE_URL}/de/converter/`,
      "x-default": `${SITE_URL}/converter/`,
    },
    faqs: [
      {
        question: "Quais conversores de medidas estão disponíveis?",
        answer:
          "Oferecemos conversores especializados de centímetros para pés e polegadas, centímetros para polegadas com frações de marcenaria, e polegadas para pés com tabelas de referência rápida.",
      },
      {
        question: "Qual a fórmula para converter centímetros em pés e polegadas?",
        answer:
          "Divida os centímetros por 30,48 para obter pés decimais. Para obter pés e polegadas inteiras: converta cm em polegadas (cm ÷ 2,54), divida por 12 para achar os pés e o resto são as polegadas.",
      },
      {
        question: "Quanto equivale 1 polegada em centímetros?",
        answer:
          "Uma polegada internacional equivale exatamente a 2,54 centímetros. Um pé equivale a 12 polegadas ou 30,48 cm.",
      },
      {
        question: "Esses conversores funcionam no celular?",
        answer:
          "Sim, todas as páginas são totalmente responsivas e otimizadas para smartphones, permitindo consultas rápidas em obras ou marcenarias.",
      },
      {
        question: "Como copiar os resultados da conversão?",
        answer:
          "Cada calculadora inclui um botão 'Copiar Resultado' em um clique que copia a fórmula e a resposta formatada para a área de transferência.",
      },
    ],
  },

  "pt-dimensions": {
    slug: "dimensions",
    category: "pt/dimensions",
    title: "Medidas Padrão de Cômodos e Espaço – Guia Arquitetônico",
    metaDescription:
      "Guia completo de medidas residenciais: quartos de casal, medidas de banheiros pequenos, altura de bancada de cozinha e circulação de móveis.",
    h1: "Guia de Medidas de Cômodos e Móveis",
    canonicalUrl: `${SITE_URL}/pt/dimensions/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Início", href: "/pt/" },
      { name: "Medidas", href: "/pt/dimensions/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/`,
      es: `${SITE_URL}/es/dimensions/`,
      pt: `${SITE_URL}/pt/dimensions/`,
      de: `${SITE_URL}/de/dimensions/`,
      "x-default": `${SITE_URL}/dimensions/`,
    },
    faqs: [
      {
        question: "Quais guias de medidas residenciais estão disponíveis?",
        answer:
          "Disponibilizamos guias para quartos padrão (casal, solteiro, master), vãos livres de banheiros, alturas ergonômicas de bancadas e ilhas de cozinha, além de distância ideal para TV.",
      },
      {
        question: "Qual a largura mínima recomendada para corredores e passagens?",
        answer:
          "Normas de arquitetura recomendam entre 80 cm e 90 cm para circulação principal da casa e no mínimo 60 cm entre a mobília secundária.",
      },
      {
        question: "Quais normas técnicas são seguidas nestes guias?",
        answer:
          "Nossos guias adotam normas da ABNT NBR 15575 (Desempenho de Edificações Habitacionais), Neufert Arte de Projetar em Arquitetura e o International Residential Code (IRC).",
      },
      {
        question: "Qual o tamanho mínimo de um quarto de casal confortável?",
        answer:
          "Um quarto de casal funcional deve ter pelo menos 10 a 12 m² (cerca de 3,2 × 3,5 m) para acomodar cama Queen, duas mesas de cabeceira e guarda-roupa embutido.",
      },
      {
        question: "As medidas estão em metros ou em pés?",
        answer:
          "Apresentamos todas as medidas no sistema métrico (metros e centímetros) e no sistema imperial (pés e polegadas) para máxima praticidade.",
      },
    ],
  },

  "pt-calculator": {
    slug: "calculator",
    category: "pt/calculator",
    title: "Calculadoras de Área e Metros Quadrados",
    metaDescription:
      "Calculadoras gratuitas de reforma e projeto: calcule metros quadrados de quartos, pisos, azulejos e quantidade de tinta com precisão.",
    h1: "Calculadoras de Área e Metragem Quadrada",
    canonicalUrl: `${SITE_URL}/pt/calculator/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Início", href: "/pt/" },
      { name: "Calculadoras", href: "/pt/calculator/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/calculator/`,
      es: `${SITE_URL}/es/calculator/`,
      pt: `${SITE_URL}/pt/calculator/`,
      de: `${SITE_URL}/de/calculator/`,
      "x-default": `${SITE_URL}/calculator/`,
    },
    faqs: [
      {
        question: "Quais calculadoras estão inclusas nesta seção?",
        answer:
          "Inclui a Calculadora de Metros Quadrados (retângulos, cômodos em L e janelas salientes), além de estimativas de caixas de piso e latas de tinta.",
      },
      {
        question: "Como calcular a quantidade de piso para uma reforma?",
        answer:
          "Calcule a área do cômodo (m²) e adicione 10% de margem de corte e quebra (ou 15% para instalação diagonal ou espinha de peixe). Divida pela metragem por caixa informada pelo fabricante.",
      },
      {
        question: "Quantos litros de tinta são necessários por metro quadrado?",
        answer:
          "Em média, 1 litro de tinta de boa qualidade cobre cerca de 10 a 12 metros quadrados por demão em paredes lisas e previamente emassadas.",
      },
      {
        question: "Como calcular a área de um cômodo em L?",
        answer:
          "Divida o cômodo em dois retângulos imaginários, calcule o comprimento × largura de cada um e some as duas áreas.",
      },
      {
        question: "O cálculo funciona para cômodos medidos em pés ou metros?",
        answer:
          "Nossas calculadoras possuem seletores alternáveis em um clique entre Metros (m) e Pés (ft).",
      },
    ],
  },

  "pt-cm-to-feet": {
    slug: "cm-to-feet",
    category: "pt/converter",
    title: "CM para Pés – Conversor de Centímetros para Pés e Polegadas",
    metaDescription:
      "Converta centímetros em pés e polegadas instantaneamente. Calculadora gratuita com alturas comuns (160cm, 170cm, 180cm, 200cm) e tabela de 1 a 300 cm.",
    h1: "Conversor de CM para Pés e Polegadas",
    canonicalUrl: `${SITE_URL}/pt/converter/cm-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Início", href: "/pt/" },
      { name: "Conversores", href: "/pt/converter/" },
      { name: "CM para Pés", href: "/pt/converter/cm-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-feet/`,
      es: `${SITE_URL}/es/converter/cm-to-feet/`,
      pt: `${SITE_URL}/pt/converter/cm-to-feet/`,
      de: `${SITE_URL}/de/converter/cm-to-feet/`,
      "x-default": `${SITE_URL}/converter/cm-to-feet/`,
    },
    faqs: [
      {
        question: "Como converter centímetros em pés e polegadas?",
        answer:
          "Divida o valor em centímetros por 30,48 para obter pés decimais. Para obter pés e polegadas: divida cm por 2,54 para achar o total em polegadas; divida por 12 para achar os pés inteiros e o resto são as polegadas (ex.: 180 cm = 5′ 10,87″).",
      },
      {
        question: "Quanto é 180 cm em pés e polegadas?",
        answer:
          "180 cm equivalem a 5,9055 pés decimais, ou exatamente 5 pés e 10,87 polegadas (aprox. 5′ 11″).",
      },
      {
        question: "Quanto é 170 cm e 175 cm em pés?",
        answer:
          "170 cm equivalem a 5,5774 pés (5′ 6,93″). 175 cm equivalem a 5,7415 pés (5′ 8,90″).",
      },
      {
        question: "Quanto é 200 cm em pés?",
        answer:
          "200 cm (2 metros) equivalem a 6,5617 pés, ou 6 pés e 6,74 polegadas (6′ 6 3/4″). É o comprimento padrão de colchões e portas residenciais.",
      },
      {
        question: "Quantos centímetros tem um pé?",
        answer:
          "Um pé equivale exatamente a 30,48 centímetros (ou 0,3048 metros).",
      },
    ],
  },

  "pt-cm-to-inches": {
    slug: "cm-to-inches",
    category: "pt/converter",
    title: "CM para Polegadas – Conversor com Frações e Tabela Completa",
    metaDescription:
      "Converta centímetros para polegadas com precisão decimal e fracionária (1/2, 1/4, 1/8). Tabela de conversão de 1 a 200 cm para marcenaria e construção.",
    h1: "Conversor de CM para Polegadas",
    canonicalUrl: `${SITE_URL}/pt/converter/cm-to-inches/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Início", href: "/pt/" },
      { name: "Conversores", href: "/pt/converter/" },
      { name: "CM para Polegadas", href: "/pt/converter/cm-to-inches/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-inches/`,
      es: `${SITE_URL}/es/converter/cm-to-inches/`,
      pt: `${SITE_URL}/pt/converter/cm-to-inches/`,
      de: `${SITE_URL}/de/converter/cm-to-inches/`,
      "x-default": `${SITE_URL}/converter/cm-to-inches/`,
    },
    faqs: [
      {
        question: "Como converter centímetros para polegadas?",
        answer:
          "Divida o valor em centímetros por 2,54 (ou multiplique por 0,3937). Por exemplo, 50 cm ÷ 2,54 = 19,685 polegadas.",
      },
      {
        question: "Quantas polegadas tem 1 cm?",
        answer:
          "1 centímetro equivale a aproximadamente 0,3937 polegadas.",
      },
      {
        question: "Quanto é 100 cm em polegadas?",
        answer:
          "100 cm equivalem exatamente a 39,3701 polegadas (aprox. 39 3/8″).",
      },
      {
        question: "Como ler frações de polegada em marcenaria?",
        answer:
          "Em marcenaria e ferramentas de corte, as polegadas são subdivididas em metades (1/2), quartos (1/4), oitavos (1/8) e dezesseis avos (1/16). Nossa calculadora indica a fração mais próxima automaticamente.",
      },
      {
        question: "Quanto é 25,4 mm em polegadas?",
        answer:
          "25,4 mm (ou 2,54 cm) equivale exatamente a 1 polegada inteira.",
      },
    ],
  },

  "pt-inches-to-feet": {
    slug: "inches-to-feet",
    category: "pt/converter",
    title: "Polegadas para Pés – Conversor Rápido e Tabela (1 a 200 in)",
    metaDescription:
      "Converta polegadas para pés decimais e pés com polegadas. Calculadora grátis com fórmula e tabela pré-renderizada de 1 a 200 polegadas.",
    h1: "Conversor de Polegadas para Pés",
    canonicalUrl: `${SITE_URL}/pt/converter/inches-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Início", href: "/pt/" },
      { name: "Conversores", href: "/pt/converter/" },
      { name: "Polegadas para Pés", href: "/pt/converter/inches-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/inches-to-feet/`,
      es: `${SITE_URL}/es/converter/inches-to-feet/`,
      pt: `${SITE_URL}/pt/converter/inches-to-feet/`,
      de: `${SITE_URL}/de/converter/inches-to-feet/`,
      "x-default": `${SITE_URL}/converter/inches-to-feet/`,
    },
    faqs: [
      {
        question: "Como converter polegadas para pés?",
        answer:
          "Para converter polegadas em pés, divida a quantidade de polegadas por 12. O quociente inteiro é o número de pés e o restante são as polegadas adicionais (ex.: 75 polegadas ÷ 12 = 6 pés e 3 polegadas / 6′ 3″).",
      },
      {
        question: "Quantas polegadas há em um pé?",
        answer: "Há exatamente 12 polegadas em 1 pé.",
      },
      {
        question: "Quanto é 60 polegadas em pés?",
        answer:
          "60 polegadas equivalem a exatamente 5 pés (5′ 0″). É a largura exata de um colchão Queen.",
      },
      {
        question: "Quanto é 72 polegadas e 84 polegadas em pés?",
        answer:
          "72 polegadas equivalem a 6 pés (6′ 0″). 84 polegadas equivalem a 7 pés (7′ 0″), altura de portas residenciais padrão.",
      },
      {
        question: "Como converter pés e polegadas de volta para polegadas?",
        answer:
          "Multiplique os pés por 12 e some as polegadas restantes. Exemplo: 5 pés e 10 polegadas = (5 × 12) + 10 = 70 polegadas.",
      },
    ],
  },

  "pt-standard-bedroom-size": {
    slug: "standard-bedroom-size",
    category: "pt/dimensions",
    title: "Tamanho Padrão de Quarto – Casal e Solteiro",
    metaDescription:
      "Guia completo de medidas de quarto: suíte master, quarto de casal padrão, quarto de hóspedes e infantil. Calculadora de circulação de cama King e Queen.",
    h1: "Tamanho Padrão de Quarto e Medidas Residenciais",
    canonicalUrl: `${SITE_URL}/pt/dimensions/standard-bedroom-size/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Início", href: "/pt/" },
      { name: "Medidas", href: "/pt/dimensions/" },
      { name: "Medidas de Quarto", href: "/pt/dimensions/standard-bedroom-size/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/standard-bedroom-size/`,
      es: `${SITE_URL}/es/dimensions/standard-bedroom-size/`,
      pt: `${SITE_URL}/pt/dimensions/standard-bedroom-size/`,
      de: `${SITE_URL}/de/dimensions/standard-bedroom-size/`,
      "x-default": `${SITE_URL}/dimensions/standard-bedroom-size/`,
    },
    faqs: [
      {
        question: "Qual o tamanho padrão de uma suíte master de casal?",
        answer:
          "Uma suíte master padrão tem entre 18 e 25 m² (cerca de 4,3 × 4,9 m / 14 × 16 ft), permitindo cama King Size, duas mesas de cabeceira grandes, cômoda e passagem para closet integrado.",
      },
      {
        question: "Qual o tamanho ideal para um quarto de casal comum?",
        answer:
          "Um quarto de casal médio típico tem cerca de 12 a 14 m² (3,5 × 3,5 m a 3,6 × 4,0 m), perfeito para uma cama Queen Size (1,58 × 1,98 m) e guarda-roupa planejado.",
      },
      {
        question: "Qual o tamanho mínimo para um quarto de solteiro ou de hóspedes?",
        answer:
          "Normas de edificação recomendam área mínima de 8 a 9 m² (cerca de 2,7 × 3,0 m), o suficiente para cama de solteiro, mesinha de cabeceira e guarda-roupa.",
      },
      {
        question: "Quais são as medidas dos colchões mais comuns no Brasil e Portugal?",
        answer:
          "Solteiro: 88 × 188 cm; Casal padrão: 138 × 188 cm; Queen: 158 × 198 cm; King: 193 × 203 cm.",
      },
      {
        question: "Quanto espaço livre deve sobrar nas laterais da cama?",
        answer:
          "Recomenda-se um mínimo de 60 cm para circulação básica e 75 a 90 cm para circulação confortável com abertura completa de portas de armários.",
      },
    ],
  },

  /* ════════════════════════════════════════════
   *  PHASE 4 – GERMAN (DE) EXPANSION
   * ════════════════════════════════════════════ */

  "de-home": {
    slug: "de",
    category: "de",
    title: "SizeRule – Einheitenrechner & Raumgrößen",
    metaDescription:
      "Zoll in Fuß, cm in Fuß und cm in Zoll umrechnen. Kostenlose Rechner, Standard-Raummaße und vollständige Umrechnungstabellen für Handwerk & Inneneinrichtung.",
    h1: "Einheitenrechner, Raumgrößen & Grundriss-Rechner",
    canonicalUrl: `${SITE_URL}/de/`,
    schemaType: "WebApplication",
    breadcrumbs: [{ name: "Startseite", href: "/de/" }],
    alternateLanguages: {
      en: `${SITE_URL}/`,
      es: `${SITE_URL}/es/`,
      pt: `${SITE_URL}/pt/`,
      de: `${SITE_URL}/de/`,
      "x-default": `${SITE_URL}/`,
    },
    faqs: [
      {
        question: "Welche Werkzeuge bietet SizeRule auf Deutsch an?",
        answer:
          "SizeRule bietet sofortige Einheitenrechner (cm in Fuß, cm in Zoll, Zoll in Fuß), Architektur-Leitfäden für Standard-Raumgrößen mit interaktiven Rechnern und vorgerenderte Umrechnungstabellen für Handwerk und Planung.",
      },
      {
        question: "Sind die Rechner und Tabellen kostenlos?",
        answer:
          "Ja, alle Werkzeuge auf SizeRule sind zu 100 % kostenlos, ohne Anmeldung, Download oder versteckte Kosten.",
      },
      {
        question: "Wie genau sind die Umrechnungen zwischen Zoll und Zentimetern?",
        answer:
          "Alle Berechnungen basieren auf den internationalen Standarddefinitionen (1 Zoll = 25,4 mm = 2,54 cm; 1 Fuß = 30,48 cm = 12 Zoll) mit bis zu 4 Dezimalstellen und Handwerker-Bruchwerten.",
      },
      {
        question: "Wie berechne ich die Quadratmeter eines Zimmers?",
        answer:
          "Multiplizieren Sie die Raumlänge mit der Raumbreite in Metern (z.B. 4 m × 3,5 m = 14 m²). Für Räume in Fuß teilen Sie die Quadratfuß durch 10,764, um Quadratmeter zu erhalten.",
      },
      {
        question: "Wie viel Durchgangsbreite sollte man um ein Bett lassen?",
        answer:
          "Innenarchitekten empfehlen mindestens 60 bis 75 cm freie Durchgangsbreite an beiden Bettseiten und am Fußende, um Schranktüren und Schubladen ungehindert öffnen zu können.",
      },
    ],
  },

  "de-converter": {
    slug: "converter",
    category: "de/converter",
    title: "Einheitenrechner – Zoll, Fuß und Zentimeter Maßeinheiten",
    metaDescription:
      "Kostenlose Längen- und Abstandsumrechner für Handwerk, Schreinerei und Architektur. Rechnen Sie zwischen Zoll, Fuß und Zentimetern um.",
    h1: "Einheitenrechner & Digitales Maßband",
    canonicalUrl: `${SITE_URL}/de/converter/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Startseite", href: "/de/" },
      { name: "Einheitenrechner", href: "/de/converter/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/`,
      es: `${SITE_URL}/es/converter/`,
      pt: `${SITE_URL}/pt/converter/`,
      de: `${SITE_URL}/de/converter/`,
      "x-default": `${SITE_URL}/converter/`,
    },
    faqs: [
      {
        question: "Welche Umrechner sind in dieser Kategorie verfügbar?",
        answer:
          "Sie finden präzise Rechner für Zentimeter in Zoll (mit gängigen Handwerker-Brüchen), Zentimeter in Fuß & Zoll sowie Zoll in Fuß mit vollständigen Schnellreferenztabellen.",
      },
      {
        question: "Was ist die offizielle Formel für die Umrechnung von Zoll in Zentimeter?",
        answer:
          "Zentimeter = Zoll × 2,54. Umgekehrt gilt: Zoll = Zentimeter ÷ 2,54. 1 Fuß entspricht 12 Zoll bzw. 30,48 Zentimetern.",
      },
      {
        question: "Kann ich die Rechner auf der Baustelle auf dem Smartphone nutzen?",
        answer:
          "Ja, alle Seiten sind mobil optimiert und laden extrem schnell für die direkte Nutzung vor Ort beim Holzzuschnitt oder Möbelkauf.",
      },
      {
        question: "Wie kopiere ich das Ergebnis mit einem Klick?",
        answer:
          "Jeder Rechner besitzt eine 'Ergebnis kopieren'-Schaltfläche, die das formatierte Ergebnis direkt in die Zwischenablage speichert.",
      },
      {
        question: "Werden Bruchteile von Zoll wie 1/2, 1/4 und 1/8 unterstützt?",
        answer:
          "Ja, der Zentimeter-in-Zoll-Rechner zeigt neben der Dezimalzahl automatisch den gerundeten Handwerker-Bruchwert an.",
      },
    ],
  },

  "de-dimensions": {
    slug: "dimensions",
    category: "de/dimensions",
    title: "Standard-Raummaße & Möbelabstände – Architektur-Ratgeber",
    metaDescription:
      "Vollständiger Leitfaden für Raummaße: Standard-Schlafzimmer, Mindestabstände im kleinen Bad, Küchenarbeitsplatten und Durchgangsbreiten.",
    h1: "Standard-Raummaße & Möbelabstände",
    canonicalUrl: `${SITE_URL}/de/dimensions/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Startseite", href: "/de/" },
      { name: "Raummaße", href: "/de/dimensions/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/`,
      es: `${SITE_URL}/es/dimensions/`,
      pt: `${SITE_URL}/pt/dimensions/`,
      de: `${SITE_URL}/de/dimensions/`,
      "x-default": `${SITE_URL}/dimensions/`,
    },
    faqs: [
      {
        question: "Welche Raummaße-Leitfäden stehen zur Verfügung?",
        answer:
          "Wir bieten fundierte Architektur-Leitfäden für Schlafzimmergrößen, Badabstände, ergonomische Küchenarbeitsplatten, TV-Sitzabstände und Esstischabmessungen.",
      },
      {
        question: "Welche DIN-Normen und Bauvorschriften werden referenziert?",
        answer:
          "Unsere Leitfäden orientieren sich an der DIN 18040 (Barrierefreies Bauen), den Bauordnungen der Bundesländer sowie internationalen Richtlinien der NKBA und Neufert Bauentwurfslehre.",
      },
      {
        question: "Wie viel Bewegungsfläche benötigt man in Fluren und Zimmern?",
        answer:
          "Für Hauptdurchgänge werden 80 bis 90 cm empfohlen. Zwischen Bett und Wand oder Schrank genügen 60 bis 70 cm Mindestabstand.",
      },
      {
        question: "Wie groß sollte ein Schlafzimmer für ein Doppelbett sein?",
        answer:
          "Ein komfortables Schlafzimmer für ein Doppelbett (180 × 200 cm) sollte mindestens 14 bis 16 m² Grundfläche aufweisen.",
      },
      {
        question: "Sind die Maßangaben in Metern oder Fuß angegeben?",
        answer:
          "Alle Maße sind vollständig zweisprachig in metrischen Maßen (Meter/cm) und angloamerikanischen Maßen (Fuß/Zoll) aufgeführt.",
      },
    ],
  },

  "de-calculator": {
    slug: "calculator",
    category: "de/calculator",
    title: "Flächen- & Raumrechner – Quadratmeter, Fliesen & Wandfarbe",
    metaDescription:
      "Kostenlose Rechner für Renovierung und Grundrissplanung: Berechnen Sie Quadratmeter, Fliesenbedarf und Farbmenge mit präzisen Formeln.",
    h1: "Flächen- & Grundriss-Rechner",
    canonicalUrl: `${SITE_URL}/de/calculator/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Startseite", href: "/de/" },
      { name: "Rechner", href: "/de/calculator/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/calculator/`,
      es: `${SITE_URL}/es/calculator/`,
      pt: `${SITE_URL}/pt/calculator/`,
      de: `${SITE_URL}/de/calculator/`,
      "x-default": `${SITE_URL}/calculator/`,
    },
    faqs: [
      {
        question: "Welche Rechner bietet die Flächen-Sektion?",
        answer:
          "Sie bietet den Raum-Quadratmeter-Rechner für rechteckige und L-förmige Grundrisse sowie Materialkalkulatoren für Fliesenpakete und Wandfarben.",
      },
      {
        question: "Wie berechnet man die Wandfläche für den Farbkauf?",
        answer:
          "Umfang (2 × Länge + 2 × Breite) mit der Raumhöhe multiplizieren und die Flächen von Fenstern und Türen abziehen. Ein Liter Wandfarbe reicht für ca. 6 bis 8 m² pro Anstrich.",
      },
      {
        question: "Wie viel Verschnitt sollte man beim Fliesenlegen einplanen?",
        answer:
          "Bei gerader Verlegung rechnet man 10 % Verschnitt hinzu, bei diagonaler Verlegung oder Fischgrätmuster 15 % Verschnitt.",
      },
      {
        question: "Wie teilt man L-förmige Räume auf?",
        answer:
          "Zerlegen Sie die Fläche in zwei Rechtecke A und B, berechnen Sie für beide Länge × Breite und addieren Sie beide Flächen.",
      },
      {
        question: "Werden Quadratfuß und Quadratmeter gleichzeitig berechnet?",
        answer:
          "Ja, alle Ergebnisse zeigen immer sowohl Quadratmeter (m²) als auch Square Feet (sq ft) an.",
      },
    ],
  },

  "de-cm-to-inches": {
    slug: "cm-to-inches",
    category: "de/converter",
    title: "CM in Zoll Umrechnen – Zentimeter in Zoll Tabelle & Rechner",
    metaDescription:
      "Zentimeter in Zoll (Inches) sofort umrechnen mit Dezimal- und Bruchwerten (1/2, 1/4, 1/8). Inklusive Tabelle von 1 bis 200 cm für Möbelbau und Handwerk.",
    h1: "CM in Zoll Umrechner",
    canonicalUrl: `${SITE_URL}/de/converter/cm-to-inches/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Startseite", href: "/de/" },
      { name: "Einheitenrechner", href: "/de/converter/" },
      { name: "CM in Zoll", href: "/de/converter/cm-to-inches/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-inches/`,
      es: `${SITE_URL}/es/converter/cm-to-inches/`,
      pt: `${SITE_URL}/pt/converter/cm-to-inches/`,
      de: `${SITE_URL}/de/converter/cm-to-inches/`,
      "x-default": `${SITE_URL}/converter/cm-to-inches/`,
    },
    faqs: [
      {
        question: "Wie rechne ich cm in Zoll (Inches) um?",
        answer:
          "Teilen Sie den Zentimeterwert durch 2,54 (oder multiplizieren Sie mit 0,03937). Beispiel: 25,4 cm ÷ 2,54 = genau 10 Zoll.",
      },
      {
        question: "Wie viel Zoll sind 1 cm?",
        answer:
          "1 Zentimeter entspricht ungefähr 0,3937 Zoll.",
      },
      {
        question: "Wie viel Zoll sind 100 cm?",
        answer:
          "100 cm (1 Meter) entsprechen 39,3701 Zoll (ca. 39 3/8″).",
      },
      {
        question: "Was bedeutet das Zoll-Symbol (″)?",
        answer:
          "Das doppelte Strichsymbol (″) steht international für Zoll bzw. Inch, während das einfache Strichsymbol (′) für Fuß (Feet) steht.",
      },
      {
        question: "Wie rechne ich Zoll wieder in Zentimeter um?",
        answer:
          "Multiplizieren Sie die Zollanzahl mit 2,54. Beispiel: 8 Zoll × 2,54 = 20,32 cm.",
      },
    ],
  },

  "de-cm-to-feet": {
    slug: "cm-to-feet",
    category: "de/converter",
    title: "CM in Fuß Umrechnen – Zentimeter in Feet & Inches Rechner",
    metaDescription:
      "Zentimeter in Fuß und Zoll präzise umrechnen. Kostenloser Rechner mit gängigen Körpergrößen (160cm, 175cm, 180cm, 200cm) und 1 bis 300 cm Tabelle.",
    h1: "CM in Fuß & Zoll Umrechner",
    canonicalUrl: `${SITE_URL}/de/converter/cm-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Startseite", href: "/de/" },
      { name: "Einheitenrechner", href: "/de/converter/" },
      { name: "CM in Fuß", href: "/de/converter/cm-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-feet/`,
      es: `${SITE_URL}/es/converter/cm-to-feet/`,
      pt: `${SITE_URL}/pt/converter/cm-to-feet/`,
      de: `${SITE_URL}/de/converter/cm-to-feet/`,
      "x-default": `${SITE_URL}/converter/cm-to-feet/`,
    },
    faqs: [
      {
        question: "Wie rechnet man cm in Fuß und Zoll um?",
        answer:
          "Teilen Sie die Zentimeter durch 30,48 für Dezimalfuß. Für Fuß und Zoll teilen Sie cm durch 2,54 für Gesamtzoll, teilen durch 12 für ganze Fuß und der Rest sind die verbleibenden Zoll (z.B. 180 cm = 5′ 10,87″).",
      },
      {
        question: "Wie viel Fuß sind 180 cm Körpergröße?",
        answer:
          "180 cm entsprechen 5,9055 Dezimalfuß, was genau 5 Fuß und 10,87 Zoll (gerundet 5′ 11″) entspricht.",
      },
      {
        question: "Wie viel Fuß sind 170 cm und 175 cm?",
        answer:
          "170 cm entsprechen 5,5774 Fuß (5′ 6,93″). 175 cm entsprechen 5,7415 Fuß (5′ 8,90″).",
      },
      {
        question: "Wie viel Fuß sind 200 cm?",
        answer:
          "200 cm (2 Meter) entsprechen 6,5617 Fuß bzw. 6 Fuß und 6,74 Zoll (6′ 6 3/4″).",
      },
      {
        question: "Wie viele Zentimeter hat ein Fuß?",
        answer:
          "Ein internationaler Fuß hat exakt 30,48 Zentimeter.",
      },
    ],
  },

  "de-inches-to-feet": {
    slug: "inches-to-feet",
    category: "de/converter",
    title: "Zoll in Fuß Umrechnen – Inches to Feet Rechner & Tabelle",
    metaDescription:
      "Zoll in Dezimalfuß und Fuß mit Zoll sofort umrechnen. Kostenloser Rechner mit Formelerklärung und Tabelle von 1 bis 200 Zoll.",
    h1: "Zoll in Fuß Umrechner",
    canonicalUrl: `${SITE_URL}/de/converter/inches-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Startseite", href: "/de/" },
      { name: "Einheitenrechner", href: "/de/converter/" },
      { name: "Zoll in Fuß", href: "/de/converter/inches-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/inches-to-feet/`,
      es: `${SITE_URL}/es/converter/inches-to-feet/`,
      pt: `${SITE_URL}/pt/converter/inches-to-feet/`,
      de: `${SITE_URL}/de/converter/inches-to-feet/`,
      "x-default": `${SITE_URL}/converter/inches-to-feet/`,
    },
    faqs: [
      {
        question: "Wie rechnet man Zoll in Fuß um?",
        answer:
          "Teilen Sie die Anzahl der Zoll durch 12. Das ganzzahlige Ergebnis sind die vollen Fuß, der verbleibende Rest die restlichen Zoll (z.B. 75 Zoll ÷ 12 = 6 Fuß und 3 Zoll / 6′ 3″).",
      },
      {
        question: "Wie viele Zoll hat ein Fuß?",
        answer: "Ein Fuß besteht aus genau 12 Zoll.",
      },
      {
        question: "Wie viel Fuß sind 60 Zoll?",
        answer:
          "60 Zoll entsprechen genau 5 Fuß (5′ 0″), der Standardbreite eines Queen-Size-Bettes.",
      },
      {
        question: "Wie viel Fuß sind 72 Zoll und 84 Zoll?",
        answer:
          "72 Zoll sind genau 6 Fuß (6′ 0″). 84 Zoll sind genau 7 Fuß (7′ 0″), die typische Höhe für Zimmertüren.",
      },
      {
        question: "Wie rechnet man Fuß und Zoll wieder in reine Zoll um?",
        answer:
          "Multiplizieren Sie die Fuß mit 12 und zählen Sie die verbleibenden Zoll hinzu (z.B. 6 Fuß 2 Zoll = 6 × 12 + 2 = 74 Zoll).",
      },
    ],
  },

  "de-standard-bedroom-size": {
    slug: "standard-bedroom-size",
    category: "de/dimensions",
    title: "Standard Schlafzimmergröße & Raummaße – Ratgeber & Rechner",
    metaDescription:
      "Elternschlafzimmer, Gästezimmer und Kinderzimmer: Mindestmaße in Quadratmetern und Durchgangsbreiten. Inklusive Betten-Passform-Rechner für King und Queen.",
    h1: "Standard Schlafzimmergröße & Raummaße",
    canonicalUrl: `${SITE_URL}/de/dimensions/standard-bedroom-size/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Startseite", href: "/de/" },
      { name: "Raummaße", href: "/de/dimensions/" },
      { name: "Standard-Schlafzimmergröße", href: "/de/dimensions/standard-bedroom-size/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/standard-bedroom-size/`,
      es: `${SITE_URL}/es/dimensions/standard-bedroom-size/`,
      pt: `${SITE_URL}/pt/dimensions/standard-bedroom-size/`,
      de: `${SITE_URL}/de/dimensions/standard-bedroom-size/`,
      "x-default": `${SITE_URL}/dimensions/standard-bedroom-size/`,
    },
    faqs: [
      {
        question: "Wie groß sollte ein Elternschlafzimmer (Master Bedroom) sein?",
        answer:
          "Ein komfortables Elternschlafzimmer hat typischerweise 16 bis 22 m² (ca. 4,3 × 4,9 m), sodass ein 180×200 cm oder 200×200 cm Doppelbett, zwei Nachttische und ein großer Kleiderschrank problemlos Platz finden.",
      },
      {
        question: "Was ist die Mindestgröße für ein Schlafzimmer mit Doppelbett?",
        answer:
          "Als funktionale Mindestgröße gelten 12 bis 14 m² (ca. 3,5 × 3,6 m), um beidseitig mindestens 60 cm Gehbereich zu gewährleisten.",
      },
      {
        question: "Wie groß ist ein kleines Gästezimmer oder Kinderzimmer?",
        answer:
          "Für ein Gäste- oder Kinderzimmer mit Einzelbett reichen 8 bis 10 m² (z.B. 2,8 × 3,2 m) für Bett, Schreibtisch und Schrank.",
      },
      {
        question: "Welche Standard-Bettgrößen gibt es in Deutschland und Europa?",
        answer:
          "Gängige Maße: Einzelbett (90 × 200 cm / 100 × 200 cm), Französisches Bett (140 × 200 cm), Doppelbett (160 × 200 cm / 180 × 200 cm) und King Size (200 × 200 cm).",
      },
      {
        question: "Wie viel Abstand muss vor dem Kleiderschrank frei bleiben?",
        answer:
          "Vor Drehtürenschränken sollten mindestens 80 bis 90 cm frei bleiben, um Türen ganz öffnen und davor stehen zu können. Bei Schiebetürenschränken genügen 60 cm.",
      },
    ],
  },
};

export function getPageData(key: string): PageData {
  const page = pagesData[key];
  if (!page) {
    throw new Error(`Page data not found for key: ${key}`);
  }
  return page;
}

export function getAllPages(): PageData[] {
  return Object.values(pagesData);
}

export function buildPageMetadata(key: string, overrides: Partial<Metadata> = {}): Metadata {
  const page = getPageData(key);
  const isSpanish = key.startsWith("es-") || page.canonicalUrl.includes("/es/");
  const isPortuguese = key.startsWith("pt-") || page.canonicalUrl.includes("/pt/");
  const isGerman = key.startsWith("de-") || page.canonicalUrl.includes("/de/");

  let ogImageUrl = "/og/default-og.png";
  let ogAlt = "SizeRule.com - Free Unit Converters & Room Size Guides";
  let ogLocale = "en_US";

  if (isSpanish) {
    ogAlt = "SizeRule.com - Conversores de Unidades y Medidas de Habitaciones Gratis";
    ogLocale = "es_ES";
  } else if (isPortuguese) {
    ogAlt = "SizeRule.com - Conversores de Medidas e Guia de Tamanho de Quartos";
    ogLocale = "pt_BR";
  } else if (isGerman) {
    ogAlt = "SizeRule.com - Einheitenrechner, Raumgrößen & Grundriss-Rechner";
    ogLocale = "de_DE";
  }

  if (
    page.category === "Converter" ||
    key.includes("converter") ||
    key.includes("feet") ||
    key.includes("inches") ||
    key.includes("meters") ||
    key.includes("mm")
  ) {
    ogImageUrl = "/og/converters-og.png";
    if (isSpanish) {
      ogAlt = `${page.title} – Tabla de Conversión Rápida y Medidas Exactas`;
    } else if (isPortuguese) {
      ogAlt = `${page.title} – Tabela de Conversão Rápida e Medidas Exatas`;
    } else if (isGerman) {
      ogAlt = `${page.title} – Präzise Umrechnungstabelle & Maße`;
    } else {
      ogAlt = `${page.title} – Precision Conversion Table & Visual Tape Measure`;
    }
  } else if (
    page.category === "Dimensions" ||
    key.includes("bedroom") ||
    key.includes("bathroom") ||
    key.includes("kitchen") ||
    key.includes("dining") ||
    key.includes("tv-size") ||
    key.includes("square-footage") ||
    key.includes("layout-planner") ||
    key.includes("tile") ||
    key.includes("paint") ||
    key.includes("rug") ||
    key.includes("bed")
  ) {
    ogImageUrl = "/og/dimensions-og.png";
    if (isSpanish) {
      ogAlt = `${page.title} – Medidas Estándar de Habitaciones y Diagramas Arquitectónicos`;
    } else if (isPortuguese) {
      ogAlt = `${page.title} – Medidas Padrão de Cômodos e Diagramas Arquitetônicos`;
    } else if (isGerman) {
      ogAlt = `${page.title} – Standard-Raummaße & Architekturdiagramme`;
    } else {
      ogAlt = `${page.title} – Architectural Room Dimensions & Clearance Diagram`;
    }
  }

  // Titles that already contain the brand skip the "%s | SizeRule" template
  // (avoids "Privacy Policy – SizeRule | SizeRule").
  const baseMetadata: Metadata = {
    title: page.title.includes("SizeRule") ? { absolute: page.title } : page.title,
    description: page.metaDescription,
    alternates: {
      canonical: page.canonicalUrl,
      ...(page.alternateLanguages ? { languages: page.alternateLanguages } : {}),
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      url: page.canonicalUrl,
      siteName: "SizeRule",
      locale: ogLocale,
      type: page.schemaType === "Article" ? "article" : "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.metaDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
  };

  return {
    ...baseMetadata,
    ...overrides,
  };
}

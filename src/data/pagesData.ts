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
    en: string;
    es: string;
    "x-default": string;
  };
}

const SITE_URL = "https://sizerule.com";

export const pagesData: Record<string, PageData> = {
  home: {
    slug: "",
    category: "",
    title: "SizeRule – Free Unit Converters, Room Dimension Guides & Space Calculators",
    metaDescription:
      "Instantly convert inches to feet, cm to feet, cm to inches, and explore standard room dimensions. Free calculators with pre-rendered conversion tables for quick reference.",
    h1: "Your Go-To Resource for Unit Conversions & Room Dimensions",
    canonicalUrl: `${SITE_URL}/`,
    schemaType: "WebApplication",
    breadcrumbs: [{ name: "Home", href: "/" }],
    alternateLanguages: {
      en: `${SITE_URL}/`,
      es: `${SITE_URL}/es/`,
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
      "Convert inches to feet and feet to inches instantly. Free calculator with copy button, formula explanation, and a pre-rendered conversion table from 1 to 200 inches.",
    h1: "Inches to Feet Converter",
    canonicalUrl: `${SITE_URL}/converter/inches-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/inches-to-feet/" },
      { name: "Inches to Feet", href: "/converter/inches-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/inches-to-feet/`,
      es: `${SITE_URL}/es/converter/inches-to-feet/`,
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
      "Convert centimeters to feet and inches instantly. Free calculator with popular heights (90cm, 150cm, 180cm, 213cm, 240cm, 280cm) and a full conversion table.",
    h1: "CM to Feet & Inches Converter",
    canonicalUrl: `${SITE_URL}/converter/cm-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/cm-to-feet/" },
      { name: "CM to Feet", href: "/converter/cm-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-feet/`,
      es: `${SITE_URL}/es/converter/cm-to-feet/`,
      "x-default": `${SITE_URL}/converter/cm-to-feet/`,
    },
    faqs: [
      {
        question: "How do I convert cm to feet?",
        answer:
          "Divide the centimeter value by 30.48 to get feet. For example, 180 cm ÷ 30.48 = 5.906 feet, or 5 feet 10.87 inches.",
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
      "Convert centimeters to inches instantly. Free calculator with copy button, formula, and a comprehensive pre-rendered conversion table for quick reference.",
    h1: "CM to Inches Converter",
    canonicalUrl: `${SITE_URL}/converter/cm-to-inches/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Converters", href: "/converter/cm-to-inches/" },
      { name: "CM to Inches", href: "/converter/cm-to-inches/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-inches/`,
      es: `${SITE_URL}/es/converter/cm-to-inches/`,
      "x-default": `${SITE_URL}/converter/cm-to-inches/`,
    },
    faqs: [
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
      {
        question: "What is 100 cm in inches?",
        answer: "100 cm equals approximately 39.37 inches.",
      },
    ],
  },

  "standard-bedroom-size": {
    slug: "standard-bedroom-size",
    category: "dimensions",
    title: "Standard Bedroom Sizes – Master, Medium, Small & Kids Room Dimensions (ft & m)",
    metaDescription:
      "Complete guide to standard bedroom sizes: Master bedroom (14×16 ft), medium (12×12 ft), small (10×10 ft), and kids rooms. Includes an interactive room square footage and bed fit visualizer.",
    h1: "Standard Bedroom Sizes Guide",
    canonicalUrl: `${SITE_URL}/dimensions/standard-bedroom-size/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/standard-bedroom-size/" },
      { name: "Standard Bedroom Size", href: "/dimensions/standard-bedroom-size/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/standard-bedroom-size/`,
      es: `${SITE_URL}/es/dimensions/standard-bedroom-size/`,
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
    title: "Small Bathroom Dimensions – Average Sizes for Half, ¾, Full & Master Bath (2025 Guide)",
    metaDescription:
      "Explore average and small bathroom dimensions for half baths, three-quarter baths, full baths, and master baths. Includes an interactive Bathroom Minimum Clearance & Layout Checker calculator.",
    h1: "Small & Average Bathroom Dimensions Guide",
    canonicalUrl: `${SITE_URL}/dimensions/small-bathroom-dimensions/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/standard-bedroom-size/" },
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
    title: "Standard Kitchen Counter Height – Countertop, Island & Cabinet Height Guide (2025)",
    metaDescription:
      "Learn the standard kitchen countertop height (36 in), island height, and wall cabinet height. Includes an interactive Kitchen Ergonomic Height & Work Triangle Calculator.",
    h1: "Standard Kitchen Counter, Island & Cabinet Height Guide",
    canonicalUrl: `${SITE_URL}/dimensions/standard-kitchen-counter-height/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/standard-bedroom-size/" },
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
    title: "What Size TV for a Bedroom? Viewing Distance Calculator & Size Guide (2025)",
    metaDescription:
      "Find the ideal TV size for your bedroom based on viewing distance. Interactive Viewing Distance to TV Size Calculator outputs screen size in inches and optimal mounting height.",
    h1: "Bedroom TV Size Guide & Viewing Distance Calculator",
    canonicalUrl: `${SITE_URL}/dimensions/bedroom-tv-size/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/standard-bedroom-size/" },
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
    title: "Standard Dining Table Height – Counter vs Bar Height & Seating Capacity Calculator",
    metaDescription:
      "Guide to standard dining table heights (28–30 in), counter-height (34–36 in), and bar-height (40–42 in) tables. Interactive calculator for table size and seating capacity by room size.",
    h1: "Dining Table Height, Size & Seating Capacity Guide",
    canonicalUrl: `${SITE_URL}/dimensions/dining-table-height/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Dimensions", href: "/dimensions/standard-bedroom-size/" },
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
    title: "Room Square Footage Calculator – Multi-Shape Area Calculator (Rectangle, L-Shape, Bay Window)",
    metaDescription:
      "Calculate room square footage for rectangles, L-shapes, and bay windows. Instant sq ft, sq m, flooring, and paint estimates. Free multi-shape area calculator.",
    h1: "Room Square Footage & Area Calculator",
    canonicalUrl: `${SITE_URL}/calculator/room-square-footage/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Calculators", href: "/calculator/room-square-footage/" },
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
    title: "Free 2D Room Layout Planner – Drag & Drop Furniture Visualizer (No Signup)",
    metaDescription:
      "Plan your room layout with our free interactive 2D room planner. Enter room dimensions, drag and drop furniture (beds, sofas, desks, dining tables), and see available floor space instantly.",
    h1: "2D Room Layout Planner & Furniture Visualizer",
    canonicalUrl: `${SITE_URL}/tools/2d-room-layout-planner/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Home", href: "/" },
      { name: "Tools", href: "/tools/2d-room-layout-planner/" },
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
   *  TRUST / E-E-A-T PAGES
   * ════════════════════════════════════════════ */

  about: {
    slug: "about",
    category: "legal",
    title: "About SizeRule – Free Measurement Tools & Room Dimension Guides",
    metaDescription:
      "Learn about SizeRule, a free resource for unit conversions, room dimension guides, and space-planning calculators. Built for homeowners, designers, and DIY enthusiasts.",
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
    title: "SizeRule – Conversor de Unidades, Medidas de Habitaciones y Planos 2D Gratis",
    metaDescription:
      "Calculadoras y conversores de unidades en español. Convertir cm a pies, pulgadas a pies, medidas estándar de dormitorios y habitaciones. 100% gratis.",
    h1: "Conversores de Unidades y Medidas Estándar de Habitaciones",
    canonicalUrl: `${SITE_URL}/es/`,
    schemaType: "WebApplication",
    breadcrumbs: [{ name: "Inicio", href: "/es/" }],
    alternateLanguages: {
      en: `${SITE_URL}/`,
      es: `${SITE_URL}/es/`,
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
    title: "Convertir CM a Pies y Pulgadas – Calculadora y Tabla de Centímetros a Pies",
    metaDescription:
      "Convierte de centímetros a pies y pulgadas al instante. Calculadora gratis con alturas populares (90cm, 150cm, 180cm, 213cm), fórmula y tabla completa de 1 a 300 cm.",
    h1: "Convertidor de CM a Pies y Pulgadas",
    canonicalUrl: `${SITE_URL}/es/converter/cm-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Conversores", href: "/es/converter/cm-to-feet/" },
      { name: "CM a Pies", href: "/es/converter/cm-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-feet/`,
      es: `${SITE_URL}/es/converter/cm-to-feet/`,
      "x-default": `${SITE_URL}/converter/cm-to-feet/`,
    },
    faqs: [
      {
        question: "¿Cómo se convierten centímetros a pies?",
        answer:
          "Para convertir de centímetros a pies, divide el valor en centímetros entre 30,48 (ya que 1 pie equivale exactamente a 30,48 cm). Por ejemplo, 180 cm ÷ 30,48 = 5,9055 pies decimales, o 5 pies y 11 pulgadas.",
      },
      {
        question: "¿Cuánto es 170 cm en pies y pulgadas?",
        answer:
          "170 cm equivale a 5,577 pies decimales, lo que corresponde a 5 pies y 7 pulgadas (5′ 7″).",
      },
      {
        question: "¿Cuánto es 180 cm en pies y pulgadas?",
        answer:
          "180 cm equivale a 5,906 pies decimales, lo que corresponde a 5 pies y 11 pulgadas (5′ 11″).",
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
      "Convierte centímetros a pulgadas al instante. Calculadora precisa con fracciones de pulgada (1/2, 1/4, 1/8), fórmula y tabla de conversión pre-renderizada de 1 a 200 cm.",
    h1: "Convertidor de CM a Pulgadas",
    canonicalUrl: `${SITE_URL}/es/converter/cm-to-inches/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Conversores", href: "/es/converter/cm-to-inches/" },
      { name: "CM a Pulgadas", href: "/es/converter/cm-to-inches/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/cm-to-inches/`,
      es: `${SITE_URL}/es/converter/cm-to-inches/`,
      "x-default": `${SITE_URL}/converter/cm-to-inches/`,
    },
    faqs: [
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
    title: "Convertir Pulgadas a Pies – Calculadora y Tabla de Conversión (1–200 in)",
    metaDescription:
      "Convierte pulgadas a pies y pies a pulgadas al instante. Calculadora gratis con botón de copia, fórmula explicada y tabla de referencia de 1 a 200 pulgadas.",
    h1: "Convertidor de Pulgadas a Pies",
    canonicalUrl: `${SITE_URL}/es/converter/inches-to-feet/`,
    schemaType: "WebApplication",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Conversores", href: "/es/converter/inches-to-feet/" },
      { name: "Pulgadas a Pies", href: "/es/converter/inches-to-feet/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/converter/inches-to-feet/`,
      es: `${SITE_URL}/es/converter/inches-to-feet/`,
      "x-default": `${SITE_URL}/converter/inches-to-feet/`,
    },
    faqs: [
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
      {
        question: "¿Cómo convertir pulgadas a metros o centímetros?",
        answer:
          "1 pulgada equivale a 2,54 cm (0,0254 metros). Multiplica las pulgadas por 2,54 para obtener centímetros, o divide entre 39,37 para metros.",
      },
    ],
  },

  "es-standard-bedroom-size": {
    slug: "standard-bedroom-size",
    category: "es/dimensions",
    title: "Medidas Estándar de Dormitorios – Guía de Tamaños de Habitaciones (m y ft)",
    metaDescription:
      "Guía completa de medidas de dormitorios: recámara principal (14×16 ft / 4.3×4.9 m), mediana, pequeña e infantil. Incluye calculadora interactiva de espacio y cama.",
    h1: "Medidas Estándar de Dormitorios y Habitaciones",
    canonicalUrl: `${SITE_URL}/es/dimensions/standard-bedroom-size/`,
    schemaType: "Article",
    breadcrumbs: [
      { name: "Inicio", href: "/es/" },
      { name: "Medidas", href: "/es/dimensions/standard-bedroom-size/" },
      { name: "Medidas de Dormitorios", href: "/es/dimensions/standard-bedroom-size/" },
    ],
    alternateLanguages: {
      en: `${SITE_URL}/dimensions/standard-bedroom-size/`,
      es: `${SITE_URL}/es/dimensions/standard-bedroom-size/`,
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

  let ogImageUrl = "/og/default-og.png";
  let ogAlt = isSpanish
    ? "SizeRule.com - Conversores de Unidades y Medidas de Habitaciones Gratis"
    : "SizeRule.com - Free Unit Converters & Room Size Guides";

  if (page.category === "Converter" || key.includes("converter") || key.includes("feet") || key.includes("inches")) {
    ogImageUrl = "/og/converters-og.png";
    ogAlt = isSpanish
      ? `${page.title} – Tabla de Conversión Rápida y Medidas Exactas`
      : `${page.title} – Precision Conversion Table & Visual Tape Measure`;
  } else if (
    page.category === "Dimensions" ||
    key.includes("bedroom") ||
    key.includes("bathroom") ||
    key.includes("kitchen") ||
    key.includes("dining") ||
    key.includes("tv-size") ||
    key.includes("square-footage") ||
    key.includes("layout-planner")
  ) {
    ogImageUrl = "/og/dimensions-og.png";
    ogAlt = isSpanish
      ? `${page.title} – Medidas Estándar de Habitaciones y Diagramas Arquitectónicos`
      : `${page.title} – Architectural Room Dimensions & Clearance Diagram`;
  }

  const baseMetadata: Metadata = {
    title: page.title,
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
      locale: isSpanish ? "es_ES" : "en_US",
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

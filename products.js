/* =====================================================================
   THE WORLD OF NIA CLARK — DIGITAL BOUTIQUE PRODUCTS
   ---------------------------------------------------------------------
   Everything shown in the boutique comes from this file.
   Edit the text between quotation marks; keep the commas and brackets.

   Copy, features and formats come from your NIA_CLARK_DIGITAL_BOUTIQUE
   listing (08_Product_Descriptions).

   PRICES — the ONE place prices are set (single source of truth).
     All prices are US dollars (USD). Every price on the site (cards,
     pop-ups, bundle contents lists, bundle savings) is read from the
     price: lines below, so a product can never show two different prices.
     Bundle savings are calculated automatically:
       savings = sum of the included products' prices − bundle price.
     Prices confirmed by the site owner on 16 December 2026
     (bundles 14 and 15 updated the same day to $39.99 and $69.99).

   FOR EACH PRODUCT YOU CAN EDIT
     name         The product title.
     tagline      Short summary shown on the product card.
     description  The main description (shown in the preview pop-up).
     format/pages Shown in the pop-up, e.g. "A4 printable & fillable PDF · 13 pages".
     features     "What's included" bullet points (pop-up).
     price        A plain number in US dollars (USD), e.g.  price: 12.99,
                  (no quotation marks, no $ sign). The site always shows
                  it as "$12.99 USD" with two decimals.
                  Use "PRICE_REQUIRED" to show "Price coming soon".
                  Bundles automatically show "Worth $X separately · Save $Y",
                  calculated from the prices of the products they include.
     categories   Boutique filters it appears under:
                  "fashion", "beauty", "lifestyle", "planning", "bundles"
     cover        Main image on the product card (A4 cover).
     previews     Extra images for the pop-up gallery. The FIRST one is
                  shown when a visitor hovers/taps the card.
     thumbnail    Square Beacons thumbnail (used in bundle contents lists).
     beaconsUrl   The product's OWN Beacons checkout page.
                  "BEACONS_URL_REQUIRED" disables the Buy Now button.
     includes     (bundles only) ids of the products inside the bundle.

   ⚠ The paid PDF files are NOT part of this website. They are delivered
     by Beacons only. Never upload them to the GitHub repository.
   ===================================================================== */

window.NIA_CATEGORIES = [
  {
    "id": "all",
    "label": "All Pieces"
  },
  {
    "id": "fashion",
    "label": "Fashion & Style"
  },
  {
    "id": "beauty",
    "label": "Beauty & Haircare"
  },
  {
    "id": "lifestyle",
    "label": "Lifestyle & Self-Care"
  },
  {
    "id": "planning",
    "label": "Planning & Organisation"
  },
  {
    "id": "bundles",
    "label": "Bundles & Collections"
  }
];

window.NIA_PRODUCTS = [

  /* ---------------------------------------------------------- 1 */
  {
    id: "everyday-style-wardrobe-planner",
    type: "product",
    name: "The Everyday Style and Wardrobe Planner",
    tagline: "A printable and fillable planner to discover your personal style, organise your closet and plan outfits you love.",
    description: "Turn a full closet into a wardrobe that truly works for you. The Everyday Style & Wardrobe Planner guides you from personal style discovery to a complete wardrobe inventory, an organised closet and outfits planned ahead, so getting dressed feels easy and joyful again.",
    format: "A4 printable & fillable PDF",
    pages: 13,
    features: [
      "Personal Style Discovery",
      "Wardrobe Inventory",
      "Closet Organisation",
      "Wardrobe Essentials Checklist",
      "Outfit Planning",
      "Shopping Wish List",
      "Personal Style Goals",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 12.99,
    categories: ["fashion", "planning"],
    cover: "assets/products/covers/01-everyday-style-wardrobe-planner.jpg",
    previews: [
      "assets/products/previews/01-everyday-style-wardrobe-planner-1.jpg",
      "assets/products/thumbnails/01-everyday-style-wardrobe-planner.jpg"
    ],
    thumbnail: "assets/products/thumbnails/01-everyday-style-wardrobe-planner.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/dfb984b0-d078-4b8c-a9ff-f7879d8d3ff3"
  },

  /* ---------------------------------------------------------- 2 */
  {
    id: "capsule-wardrobe-guide",
    type: "product",
    name: "The Capsule Wardrobe Guide",
    tagline: "An elegant guide and workbook for building a versatile capsule wardrobe that fits your life.",
    description: "Fewer pieces, more outfits. The Capsule Wardrobe Guide explains exactly how a capsule wardrobe works, then walks you through colour palettes, essential categories, decluttering, seasonal planning and intentional shopping, with worksheets to plan, build and review your own capsule.",
    format: "A4 printable & fillable PDF",
    pages: 13,
    features: [
      "Understanding a Capsule Wardrobe",
      "Building a Versatile Wardrobe",
      "Essential Clothing Categories",
      "Colour Coordination",
      "Outfit Combination Examples",
      "Wardrobe Decluttering Checklist",
      "Seasonal Wardrobe Planning",
      "Shopping Intentionally",
      "Capsule Wardrobe Worksheets",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 12.99,
    categories: ["fashion"],
    cover: "assets/products/covers/02-capsule-wardrobe-guide.jpg",
    previews: [
      "assets/products/previews/02-capsule-wardrobe-guide-1.jpg",
      "assets/products/thumbnails/02-capsule-wardrobe-guide.jpg"
    ],
    thumbnail: "assets/products/thumbnails/02-capsule-wardrobe-guide.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/e662171c-d5ee-4774-81bc-b39a55944ab8"
  },

  /* ---------------------------------------------------------- 3 */
  {
    id: "outfit-planning-styling-workbook",
    type: "product",
    name: "The Outfit Planning and Styling Workbook",
    tagline: "Plan daily, weekly and occasion outfits, experiment with colour and record your personal styling notes.",
    description: "The Outfit Planning & Styling Workbook makes every outfit feel intentional. Plan looks for the day, the week and special occasions, play with colour combinations and accessories, collect inspiration and keep a personal rulebook of what works for you.",
    format: "A4 printable & fillable PDF",
    pages: 10,
    features: [
      "Daily Outfit Planner",
      "Weekly Outfit Planner",
      "Occasion Outfit Planning",
      "Colour Combination Worksheets",
      "Accessory Planning",
      "Outfit Inspiration",
      "Shopping Checklist",
      "Personal Styling Notes",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 11.99,
    categories: ["fashion", "planning"],
    cover: "assets/products/covers/03-outfit-planning-styling-workbook.jpg",
    previews: [
      "assets/products/previews/03-outfit-planning-styling-workbook-1.jpg",
      "assets/products/thumbnails/03-outfit-planning-styling-workbook.jpg"
    ],
    thumbnail: "assets/products/thumbnails/03-outfit-planning-styling-workbook.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/d0a50f53-8428-4353-be7a-7908fe96de1d"
  },

  /* ---------------------------------------------------------- 4 */
  {
    id: "beauty-skincare-tracker",
    type: "product",
    name: "The Beauty and Skincare Tracker",
    tagline: "Organise your skincare routines, beauty products, appointments and monthly beauty goals in one place.",
    description: "The Beauty & Skincare Tracker keeps your rituals beautifully organised: morning and evening routines, a product inventory with opening dates, shopping lists, consistency trackers, appointments and gentle monthly goals. An organisational tool only, with no medical claims.",
    format: "A4 printable & fillable PDF",
    pages: 10,
    features: [
      "Skincare Routine Planner",
      "Morning & Evening Routine Tracker",
      "Beauty Product Inventory",
      "Product Shopping List",
      "Skincare Consistency Tracker",
      "Beauty Appointment Planner",
      "Monthly Beauty Goals",
      "Personal Beauty Notes",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 10.99,
    categories: ["beauty"],
    cover: "assets/products/covers/04-beauty-skincare-tracker.jpg",
    previews: [
      "assets/products/previews/04-beauty-skincare-tracker-1.jpg",
      "assets/products/thumbnails/04-beauty-skincare-tracker.jpg"
    ],
    thumbnail: "assets/products/thumbnails/04-beauty-skincare-tracker.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/84478e80-32a8-4e2a-9859-19892b07b27a"
  },

  /* ---------------------------------------------------------- 5 */
  {
    id: "haircare-routine-planner",
    type: "product",
    name: "The Haircare Routine Planner",
    tagline: "Plan wash days, track hair products and appointments, and schedule protective styles and treatments.",
    description: "The Haircare Routine Planner brings your whole hair routine together. Build your hair profile, plan wash days step by step, keep track of products, stylists and protective styles, and follow weekly and monthly schedules that keep treatments and trims on track.",
    format: "A4 printable & fillable PDF",
    pages: 13,
    features: [
      "Haircare Routine Planning",
      "Wash-Day Planner",
      "Hair Product Inventory",
      "Haircare Shopping List",
      "Protective Style Planning",
      "Hair Appointment Tracker",
      "Hair Goals",
      "Weekly & Monthly Schedules",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 10.99,
    categories: ["beauty"],
    cover: "assets/products/covers/05-haircare-routine-planner.jpg",
    previews: [
      "assets/products/previews/05-haircare-routine-planner-1.jpg",
      "assets/products/thumbnails/05-haircare-routine-planner.jpg"
    ],
    thumbnail: "assets/products/thumbnails/05-haircare-routine-planner.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/d719f17a-594d-438d-b84d-73ab6fcf8a8d"
  },

  /* ---------------------------------------------------------- 6 */
  {
    id: "self-care-wellness-journal",
    type: "product",
    name: "The Self Care and Wellness Journal",
    tagline: "Gentle journaling pages for self-care planning, reflection, gratitude, boundaries and rest.",
    description: "The Self-Care & Wellness Journal is a calm space to check in with yourself. Plan self-care that genuinely restores you, reflect daily and weekly, practise gratitude, explore boundaries, plan rest and notice your moods over time.",
    format: "A4 printable & fillable PDF",
    pages: 12,
    features: [
      "Self-Care Planning",
      "Self-Care Activity Lists",
      "Daily Reflection",
      "Weekly Wellness Check-In",
      "Gratitude Prompts",
      "Personal Boundaries",
      "Rest & Relaxation Planning",
      "Mood Reflection",
      "Personal Goals",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 11.99,
    categories: ["lifestyle", "beauty"],
    cover: "assets/products/covers/06-self-care-wellness-journal.jpg",
    previews: [
      "assets/products/previews/06-self-care-wellness-journal-1.jpg",
      "assets/products/thumbnails/06-self-care-wellness-journal.jpg"
    ],
    thumbnail: "assets/products/thumbnails/06-self-care-wellness-journal.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/29210b58-c273-4ae2-a8c8-d2e26bf93dbc"
  },

  /* ---------------------------------------------------------- 7 */
  {
    id: "lifestyle-reset-planner",
    type: "product",
    name: "The Lifestyle Reset Planner",
    tagline: "A complete life reset: audit, goals, weekly reset checklists, routines, habits and decluttering.",
    description: "Ready for a fresh start? The Lifestyle Reset Planner guides you through an honest life audit, meaningful goal setting, a weekly reset routine, habit tracking, room-by-room decluttering and monthly reflection, helping you feel organised and like yourself again.",
    format: "A4 printable & fillable PDF",
    pages: 11,
    features: [
      "Life Audit",
      "Personal Goal Setting",
      "Weekly Reset Checklist",
      "Morning & Evening Routines",
      "Habit Tracker",
      "Decluttering Checklist",
      "Personal Organisation",
      "Monthly Reflections",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 12.99,
    categories: ["lifestyle", "planning"],
    cover: "assets/products/covers/07-lifestyle-reset-planner.jpg",
    previews: [
      "assets/products/previews/07-lifestyle-reset-planner-1.jpg",
      "assets/products/thumbnails/07-lifestyle-reset-planner.jpg"
    ],
    thumbnail: "assets/products/thumbnails/07-lifestyle-reset-planner.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/eb374cf3-223a-4711-b354-b1f9ef45b017"
  },

  /* ---------------------------------------------------------- 8 */
  {
    id: "morning-night-routine-planner",
    type: "product",
    name: "The Morning and Night Routine Planner",
    tagline: "Design calm morning and evening routines, plan your days and track and refine your habits.",
    description: "The Morning & Night Routine Planner helps you begin and end each day with intention. Build both routines step by step, plan your daily schedule and priorities, track your habits and use weekly reviews and improvement worksheets to refine them.",
    format: "A4 printable & fillable PDF",
    pages: 10,
    features: [
      "Morning Routine Builder",
      "Evening Routine Builder",
      "Daily Schedule",
      "Habit Tracking",
      "Weekly Routine Review",
      "Productivity Planning",
      "Reflection Pages",
      "Routine Improvement",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 9.99,
    categories: ["lifestyle", "planning"],
    cover: "assets/products/covers/08-morning-night-routine-planner.jpg",
    previews: [
      "assets/products/previews/08-morning-night-routine-planner-1.jpg",
      "assets/products/thumbnails/08-morning-night-routine-planner.jpg"
    ],
    thumbnail: "assets/products/thumbnails/08-morning-night-routine-planner.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/59f3efd9-e3a3-4c2a-84ad-c7f27031d4c4"
  },

  /* ---------------------------------------------------------- 9 */
  {
    id: "weekly-monthly-life-planner",
    type: "product",
    name: "The Weekly and Monthly Life Planner",
    tagline: "An undated monthly, weekly and daily planner with goals, appointments, task lists, notes and reviews.",
    description: "Start any month. The Weekly & Monthly Life Planner includes important dates, a monthly calendar, monthly goals, weekly planning spreads, daily priorities, appointments, a master task list, lined and dotted notes and a monthly review.",
    format: "A4 printable & fillable PDF",
    pages: 12,
    features: [
      "Important Dates",
      "Monthly Calendar",
      "Monthly Goals",
      "Weekly Planning",
      "Daily Priorities",
      "Appointments",
      "Task Lists",
      "Notes Pages",
      "Monthly Review",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 12.99,
    categories: ["planning"],
    cover: "assets/products/covers/09-weekly-monthly-life-planner.jpg",
    previews: [
      "assets/products/previews/09-weekly-monthly-life-planner-1.jpg",
      "assets/products/thumbnails/09-weekly-monthly-life-planner.jpg"
    ],
    thumbnail: "assets/products/thumbnails/09-weekly-monthly-life-planner.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/daf0959a-f4eb-461a-86de-a9d12e8941cc"
  },

  /* ---------------------------------------------------------- 10 */
  {
    id: "travel-in-style-planner",
    type: "product",
    name: "The Travel in Style Planner",
    tagline: "Plan every trip in style: research, budget, itinerary, outfits, packing, expenses and memories.",
    description: "The Travel in Style Planner keeps every detail of your trip together, from destination research and budget to accommodation, itinerary, outfit planning, packing and travel essentials checklists, an expense log and pages for your favourite memories.",
    format: "A4 printable & fillable PDF",
    pages: 11,
    features: [
      "Destination Research",
      "Trip Budget",
      "Accommodation Details",
      "Travel Itinerary",
      "Packing Checklist",
      "Travel Outfit Planner",
      "Travel Essentials List",
      "Travel Expenses",
      "Trip Memories & Reflections",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 11.99,
    categories: ["lifestyle", "planning", "fashion"],
    cover: "assets/products/covers/10-travel-in-style-planner.jpg",
    previews: [
      "assets/products/previews/10-travel-in-style-planner-1.jpg",
      "assets/products/thumbnails/10-travel-in-style-planner.jpg"
    ],
    thumbnail: "assets/products/thumbnails/10-travel-in-style-planner.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/0b75f573-0122-4c4c-8113-e0417ccebdec"
  },

  /* ---------------------------------------------------------- 11 */
  {
    id: "vision-board-goal-setting-kit",
    type: "product",
    name: "The Vision Board and Goal Setting Kit",
    tagline: "Create your vision board, set clear goals, build action plans and track your progress all year.",
    description: "The Vision Board & Goal Setting Kit helps you dream clearly and plan practically. Create a vision board across eight life areas, set clear goals, build step-by-step action plans, map monthly goals, use affirmations and track progress with quarterly reflections.",
    format: "A4 printable & fillable PDF",
    pages: 11,
    features: [
      "Vision Board Worksheets",
      "Life Category Planning",
      "Personal Goal Setting",
      "Goal Action Plans",
      "Monthly Goals",
      "Affirmation Pages",
      "Progress Tracking",
      "Reflection Worksheets",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 10.99,
    categories: ["lifestyle", "planning"],
    cover: "assets/products/covers/11-vision-board-goal-setting-kit.jpg",
    previews: [
      "assets/products/previews/11-vision-board-goal-setting-kit-1.jpg",
      "assets/products/thumbnails/11-vision-board-goal-setting-kit.jpg"
    ],
    thumbnail: "assets/products/thumbnails/11-vision-board-goal-setting-kit.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/135b438e-0e81-477f-9add-ddd99d9944bc"
  },

  /* ---------------------------------------------------------- 12 */
  {
    id: "personal-budget-savings-planner",
    type: "product",
    name: "The Personal Budget and Savings Planner",
    tagline: "A gentle monthly budgeting system with income and expense trackers, savings goals and challenges.",
    description: "The Personal Budget & Savings Planner gives you calm clarity about your money: a monthly budget, income and expense trackers, savings goals, a 52-week savings challenge and 30-day no-spend challenge, a shopping budget and monthly reviews. An organisational tool, not financial advice.",
    format: "A4 printable & fillable PDF",
    pages: 11,
    features: [
      "Monthly Budget",
      "Income Tracker",
      "Expense Tracker",
      "Savings Goals",
      "Savings Challenges",
      "Shopping Budget",
      "Spending Reflection",
      "Monthly Financial Review",
      "Welcome page with instructions and contents",
      "Fillable fields for typing in most PDF readers",
      "Printer-friendly A4 layout (prints on US Letter with “fit to page”)"
    ],
    price: 11.99,
    categories: ["planning"],
    cover: "assets/products/covers/12-personal-budget-savings-planner.jpg",
    previews: [
      "assets/products/previews/12-personal-budget-savings-planner-1.jpg",
      "assets/products/thumbnails/12-personal-budget-savings-planner.jpg"
    ],
    thumbnail: "assets/products/thumbnails/12-personal-budget-savings-planner.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/7ecb6ca1-b5ca-44da-83c9-ba49727e83d7"
  },

  /* ---------------------------------------------------------- 13 */
  {
    id: "ultimate-lifestyle-bundle",
    type: "bundle",
    name: "The Ultimate Lifestyle Bundle",
    tagline: "Four lifestyle planners in one bundle: reset, routines, weekly and monthly planning and goal setting.",
    description: "The Ultimate Lifestyle Bundle combines The Lifestyle Reset Planner, The Morning & Night Routine Planner, The Weekly & Monthly Life Planner and The Vision Board & Goal Setting Kit in one beautifully presented PDF with its own cover, introduction and contents.",
    format: "A4 printable & fillable PDF",
    pages: 47,
    features: [
      "Bundle cover, welcome page and contents",
      "Fillable fields throughout",
      "Continuous page numbering"
    ],
    includes: [
      "lifestyle-reset-planner",
      "morning-night-routine-planner",
      "weekly-monthly-life-planner",
      "vision-board-goal-setting-kit"
    ],
    price: 29.99,
    categories: ["bundles", "lifestyle", "planning"],
    cover: "assets/products/covers/13-ultimate-lifestyle-bundle.jpg",
    previews: [
      "assets/products/previews/13-ultimate-lifestyle-bundle-1.jpg",
      "assets/products/thumbnails/13-ultimate-lifestyle-bundle.jpg"
    ],
    thumbnail: "assets/products/thumbnails/13-ultimate-lifestyle-bundle.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/111cfc2d-822a-42ce-a060-221a8d968577"
  },

  /* ---------------------------------------------------------- 14 */
  {
    id: "beauty-style-bundle",
    type: "bundle",
    name: "The Beauty and Style Bundle",
    tagline: "Six fashion and beauty planners: wardrobe, capsule, outfits, skincare, haircare and self-care.",
    description: "The Beauty & Style Bundle brings together all three Fashion & Style planners and all three Beauty & Self-Care planners in one elegant PDF with its own cover, introduction and contents. The complete edit for looking and feeling your best.",
    format: "A4 printable & fillable PDF",
    pages: 74,
    features: [
      "Bundle cover, welcome page and contents",
      "Fillable fields throughout",
      "Continuous page numbering"
    ],
    includes: [
      "everyday-style-wardrobe-planner",
      "capsule-wardrobe-guide",
      "outfit-planning-styling-workbook",
      "beauty-skincare-tracker",
      "haircare-routine-planner",
      "self-care-wellness-journal"
    ],
    price: 39.99,
    categories: ["bundles", "fashion", "beauty"],
    cover: "assets/products/covers/14-beauty-style-bundle.jpg",
    previews: [
      "assets/products/previews/14-beauty-style-bundle-1.jpg",
      "assets/products/thumbnails/14-beauty-style-bundle.jpg"
    ],
    thumbnail: "assets/products/thumbnails/14-beauty-style-bundle.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/994ee0dc-1047-47ec-923c-b3211767246d"
  },

  /* ---------------------------------------------------------- 15 */
  {
    id: "complete-nia-clark-collection",
    type: "bundle",
    name: "The Complete NIA CLARK Collection",
    tagline: "The flagship collection: all twelve NIA CLARK planners in one premium PDF.",
    description: "The Complete NIA CLARK Collection is the flagship edition of the digital boutique. All twelve planners, guides, journals and kits across Fashion & Style, Beauty & Self-Care, Lifestyle & Organisation and Travel & Personal Goals, gathered into one premium PDF with a contents page that takes you straight to each one.",
    format: "A4 printable & fillable PDF",
    pages: 140,
    features: [
      "Bundle cover, welcome page and contents",
      "Fillable fields throughout",
      "Continuous page numbering"
    ],
    includes: [
      "everyday-style-wardrobe-planner",
      "capsule-wardrobe-guide",
      "outfit-planning-styling-workbook",
      "beauty-skincare-tracker",
      "haircare-routine-planner",
      "self-care-wellness-journal",
      "lifestyle-reset-planner",
      "morning-night-routine-planner",
      "weekly-monthly-life-planner",
      "travel-in-style-planner",
      "vision-board-goal-setting-kit",
      "personal-budget-savings-planner"
    ],
    price: 69.99,
    categories: ["bundles"],
    cover: "assets/products/covers/15-complete-nia-clark-collection.jpg",
    previews: [
      "assets/products/previews/15-complete-nia-clark-collection-1.jpg",
      "assets/products/thumbnails/15-complete-nia-clark-collection.jpg"
    ],
    thumbnail: "assets/products/thumbnails/15-complete-nia-clark-collection.jpg",
    beaconsUrl: "https://shop.beacons.ai/itsniaclark/d9b4f6ce-d7eb-410b-9777-4ba23f45a4b3"
  }
];

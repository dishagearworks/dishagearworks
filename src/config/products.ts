/**
 * ────────────────────────────────────────────────────────────────────────
 *  PRODUCT LIST — single source of truth for product pages.
 *  Content sourced from the DISHA GEARWORKS SEO Product Content Pack.
 *  Wording is intentionally safe/factual ("as per requirement", "for Indian
 *  combine harvester applications") — no overclaiming.
 * ────────────────────────────────────────────────────────────────────────
 *  Images live in /public/images/products/. Leave `image: ""` to show the
 *  branded placeholder automatically.
 * ────────────────────────────────────────────────────────────────────────
 */

export type Spec = { label: string; value: string };
export type FAQ = { q: string; a: string };

export type Product = {
  slug: string;
  /** Short catalogue name — used in cards, nav, breadcrumbs, related links. */
  title: string;
  /** SEO-friendly H1 shown on the detail page. */
  heading: string;
  /** Short intro / product-card description. */
  description: string;
  /** Leave "" to use the auto placeholder. */
  image: string;
  /** Descriptive alt text for the product image. */
  imageAlt: string;
  /** Optional small caption shown under the product image on the detail page
   *  (e.g. to flag that a render is an illustration, not the exact part). */
  imageNote?: string;
  /** For transparent / background-removed images: show contained (no crop). */
  imageContain?: boolean;
  /** Optional additional product views (same product, different angles). */
  images?: { src: string; alt: string }[];
  /** SEO meta. */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Full product description paragraphs. */
  fullDescription: string[];
  /** Technical specification rows. */
  specs: Spec[];
  /** Optional sub-heading for the main specs table (used when a product has two distinct spec sets). */
  specsHeading?: string;
  /** Optional additional, clearly-separated spec blocks (e.g. distinct product lines on the same page). */
  secondarySpecs?: { heading: string; intro?: string; specs: Spec[] }[];
  /**
   * Optional reference list, e.g. the bearing numbers a housing is designed for.
   * These are reference numbers only — NOT DISHA GEARWORKS part numbers, and not
   * tied to any specific application or machine.
   */
  references?: {
    /** small label above the heading; defaults to "References". */
    eyebrow?: string;
    heading: string;
    intro?: string;
    /** optional grid of reference numbers/codes (omit for a plain enquiry block). */
    items?: string[];
    sendItems?: string[];
    note?: string;
  };
  /** Optional "Quality Checks" section — confirmed checks only, no invented claims. */
  qualityChecks?: { label: string; text: string }[];
  features: string[];
  applications: string[];
  /** Materials & manufacturing detail bullets. */
  materials: string[];
  customManufacturing: string;
  faqs: FAQ[];
  /** Slugs of related products to cross-link. */
  related: string[];
  /** Product-specific CTA line. */
  ctaText: string;
};

export const products: Product[] = [
  {
    slug: "sprockets",
    title: "Sprockets",
    heading: "Simplex Sprockets for Combine Harvesters and Agricultural Machinery",
    description:
      "EN8 simplex sprockets — 3/4\" (19.05 mm) 13–52 teeth and 5/8\" (15.875 mm) 12–63 teeth, custom pitch to order, in five constructions from plain plate to round or square welded hubs.",
    image: "/images/products/sprockets.jpg",
    imageAlt:
      "Simplex sprocket for combine harvester chain drive manufactured by DISHA GEARWORKS",
    metaTitle: "Simplex Sprocket Manufacturer – EN8, 5/8\" & 3/4\" Pitch | DISHA GEARWORKS",
    metaDescription:
      "EN8 simplex sprockets — 3/4\" 13–52 teeth, 5/8\" 12–63 teeth, custom pitch to order. Five constructions: plain plate or round/square welded hub, on one or both sides.",
    keywords: [
      "sprockets manufacturer India",
      "combine harvester sprockets",
      "agricultural machinery sprockets",
      "EN8 sprockets",
      "simplex sprocket manufacturer",
      "sprocket manufacturer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures simplex sprockets for combine harvester and agricultural machinery chain drives. They are supplied as standard items or made to a buyer's drawing or sample, for OEMs, distributors, exporters and the replacement market.",
      "Two standard chain pitches are made: 3/4 inch (19.05 mm) with 13 to 52 teeth, and 5/8 inch (15.875 mm) with 12 to 63 teeth. Custom pitches can be made to requirement, and the sprockets are made from EN8.",
      "Each sprocket is available in five constructions: (1) plain plate, (2) a round welded hub on one side, (3) a round welded hub on both sides, (4) a square welded hub on one side, or (5) a square welded hub on both sides.",
      "Bores are finished to suit the shaft. The available bore depends on the sprocket's tooth size and construction — not every bore fits every variant — so it is confirmed for each part; a pilot bore is also available for finishing in-house.",
      "To get a quotation, share the chain pitch, tooth count and construction — or send a photo or the old sprocket as a sample, and it can be reverse-engineered to match.",
    ],
    specs: [
      { label: "Product type", value: "Simplex sprockets" },
      { label: "Chain pitch", value: "3/4 inch (19.05 mm) and 5/8 inch (15.875 mm); custom pitch to requirement" },
      { label: "Teeth — 3/4 inch", value: "13–52 teeth" },
      { label: "Teeth — 5/8 inch", value: "12–63 teeth" },
      { label: "Constructions", value: "Plain plate; round welded hub (one or both sides); square welded hub (one or both sides)" },
      { label: "Bore", value: "Pilot, or finished to suit — the available bore depends on tooth size and construction (confirmed per part)" },
      { label: "Material", value: "EN8" },
      { label: "Manufacturing basis", value: "Standard range, or as per sample / drawing" },
      { label: "Target buyers", value: "OEMs, distributors, exporters and replacement market" },
    ],
    features: [
      "3/4\" (19.05 mm): 13–52 teeth",
      "5/8\" (15.875 mm): 12–63 teeth",
      "Custom pitch to requirement",
      "Five constructions — plain plate or welded hub",
      "Round or square welded hub, on one or both sides",
      "EN8 material",
      "Bore confirmed per part (by tooth size and construction)",
    ],
    applications: [
      "Combine harvester chain drives",
      "Agricultural machinery power transmission",
      "OEM assembly supply",
      "Replacement / spare-part supply",
      "Distributor and export bulk supply",
    ],
    materials: [
      "EN8 simplex sprockets",
      "Plain plate, or a round or square welded hub (one or both sides)",
      "Bore finished to suit — availability depends on tooth size and construction",
      "Custom tooth count or pitch to drawing or sample",
    ],
    customManufacturing:
      "Beyond the standard range, sprockets are made to your drawing or sample — custom tooth count, pitch, construction (plain plate or a round or square welded hub, on one or both sides) and bore. Because the available bore depends on the tooth size and construction, share the pitch, tooth count and construction (or send the old sprocket) and the bore is confirmed for that part.",
    faqs: [
      { q: "Which sprocket pitches do you manufacture?", a: "Two standard simplex pitches: 3/4 inch (19.05 mm) and 5/8 inch (15.875 mm). Custom pitches can be made to requirement." },
      { q: "What tooth range is available?", a: "On 3/4 inch, 13 to 52 teeth; on 5/8 inch, 12 to 63 teeth." },
      { q: "What constructions are available?", a: "Five: plain plate; round welded hub on one side; round welded hub on both sides; square welded hub on one side; and square welded hub on both sides." },
      { q: "What bore can I get?", a: "The bore is finished to suit the shaft. The available bore depends on the sprocket's tooth size and construction, so it is confirmed per part; a pilot bore is also available." },
      { q: "Which material are the sprockets made from?", a: "EN8." },
      { q: "Can you make a sprocket from my sample or drawing?", a: "Yes. Send a drawing, a photo or the old sprocket, and it can be manufactured to match." },
    ],
    related: ["kaim-sets", "pulleys", "shafts", "hubs", "bushes", "combine-harvester-components", "custom-cnc-components"],
    ctaText:
      "Need simplex sprockets in bulk? Send the chain pitch, tooth count and construction — or a photo of the old sprocket — and DISHA GEARWORKS will confirm the bore and send a quotation.",
  },
  {
    slug: "kaim-sets",
    title: "Kaim Sets",
    heading: "Kaim Sets for Agricultural Machinery",
    description:
      "EN8 28-tooth kaim sets with a choice of 30 mm or 35 mm bore and No. 5 or No. 6 pin (killi), made to sample, drawing or requirement.",
    image: "/images/products/sprockets.jpg",
    imageAlt:
      "28-tooth kaim set for agricultural machinery manufactured by DISHA GEARWORKS, Punjab India",
    metaTitle: "Kaim Set Manufacturer – 28 Teeth, 30/35 mm Bore | DISHA GEARWORKS",
    metaDescription:
      "EN8 28-tooth kaim sets with 30 mm or 35 mm bore and No. 5 or No. 6 pin (killi), made to sample, drawing or requirement in Punjab, India.",
    keywords: [
      "kaim set manufacturer",
      "kaim set 28 teeth",
      "EN8 kaim set",
      "agricultural machinery kaim set",
      "kaim set manufacturer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures kaim sets for agricultural machinery, supplied as standard items or made to a buyer's drawing or sample for OEMs, distributors, exporters and the replacement market.",
      "Kaim sets are made in 28 teeth from EN8, with a choice of 30 mm or 35 mm bore and a No. 5 or No. 6 pin (killi). Share the bore and pin size you need, or send the old part as a sample, and it can be matched.",
      "Each part is inspected before dispatch. For a quotation, share the bore, pin (killi) size and quantity, or send a photo or sample.",
    ],
    specs: [
      { label: "Product type", value: "Kaim sets" },
      { label: "Teeth", value: "28 teeth" },
      { label: "Bore", value: "30 mm or 35 mm" },
      { label: "Pin (killi)", value: "No. 5 or No. 6" },
      { label: "Material", value: "EN8" },
      { label: "Manufacturing basis", value: "Standard range, or as per sample / drawing" },
      { label: "Target buyers", value: "OEMs, distributors, exporters and replacement market" },
    ],
    features: [
      "28 teeth",
      "30 mm or 35 mm bore",
      "No. 5 or No. 6 pin (killi)",
      "EN8 material",
      "Made to sample or drawing",
      "Inspection before dispatch",
    ],
    applications: [
      "Agricultural machinery",
      "OEM assembly supply",
      "Replacement / spare-part supply",
      "Distributor and export bulk supply",
    ],
    materials: [
      "EN8 material",
      "28-tooth kaim sets with 30 mm or 35 mm bore",
      "No. 5 or No. 6 pin (killi)",
      "Inspection before dispatch",
    ],
    customManufacturing:
      "Kaim sets can be manufactured to your drawing or sample. Share the bore (30 or 35 mm), the pin (killi) size (No. 5 or No. 6) and quantity, or send a photo or the old part, for a quotation.",
    faqs: [
      { q: "How many teeth do the kaim sets have?", a: "28 teeth." },
      { q: "What bore options are available?", a: "30 mm or 35 mm." },
      { q: "Which pin (killi) sizes are available?", a: "No. 5 or No. 6." },
      { q: "Which material are the kaim sets made from?", a: "EN8." },
      { q: "Can you make a kaim set from my sample?", a: "Yes. Send a photo, drawing or the old part, and it can be manufactured to match." },
    ],
    related: ["sprockets", "speed-changer", "shafts", "combine-harvester-components"],
    ctaText:
      "Need kaim sets? Send the bore, pin (killi) size and quantity — or a photo of the old part — and request a quote from DISHA GEARWORKS.",
  },
  {
    slug: "pulleys",
    title: "Pulleys",
    heading: "Cast Iron Pulleys for Combine Harvesters and Agricultural Machinery",
    description:
      "Cast iron single-groove V-belt (2.5\"–14\" OD) and double-belt drive (3\"–9\" OD) pulleys, each with its own belt profiles and set bores. Also E-belt drive (10–16\" OD, taper bore) and engine pulleys (10–12\"), plus flat-belt and three-groove pulleys to drawing or sample.",
    image: "/images/products/pulleys.jpg",
    imageAlt:
      "Cast iron pulley for combine harvester manufactured by DISHA GEARWORKS in Punjab, India",
    metaTitle: "V-Belt Pulley Manufacturer – Single-Groove & Double-Belt | DISHA GEARWORKS",
    metaDescription:
      "Cast iron V-belt pulleys: single-groove (2.5\"–14\" OD, A/B/C) and double-belt drive (3\"–9\" OD, B/C) lines, each with set bores. Also E-belt drive (10–16\", taper bore), flat-belt and three-groove pulleys.",
    keywords: [
      "pulley manufacturer India",
      "cast iron pulley manufacturer",
      "combine harvester pulley",
      "agricultural machinery pulleys",
      "V belt pulley manufacturer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures cast iron pulleys for combine harvesters, tractor implements, threshers and general agricultural machinery applications. Pulleys are used for reliable belt-driven power transmission, and accurate machining is important for alignment, fitment and reduced vibration during operation.",
      "The standard single-groove catalogue covers single-groove V-belt pulleys. In outside diameters of 2.5, 3, 3.5, 4, 4.5 and 5 inches they are made in A and B belt profiles, with a pilot, 15 mm or 20 mm bore. In outside diameters of 6, 7, 8, 9, 10, 11, 12, 13 and 14 inches they are made in A, B and C belt profiles, with a pilot, 25, 30, 35, 40 or 45 mm bore. These outside-diameter, profile and bore options apply to single-groove pulleys; other pulley types are made to your drawing.",
      "DISHA GEARWORKS also makes a separate line of double-belt drive pulleys, set out in the specifications below. Specifications and availability differ by pulley type; confirm the required dimensions and belt profile when enquiring.",
      "Both the single-groove and double-belt drive pulleys are manufactured in cast iron and supplied with a machined and painted finish. Balancing is available to support smoother operation in rotating applications. Checks carried out include balancing, a bore-diameter check and a check of the finish.",
      "DISHA GEARWORKS supplies OEMs, exporters and bulk buyers looking for agricultural machinery pulleys from Punjab, India. Hubs for both the single-groove and double-belt drive pulleys can be made to the customer's requirement. When requesting a quotation, confirm the pulley line (single-groove, double-belt or E-belt), the pulley size or sizes — both sizes for a double-belt pair — the belt profile, the bore, the hub requirement (with hub dimensions or a drawing) and the application, with a sample photo or drawing. For E-belt drive pulleys, provide your required diameter, taper details and balancing requirements.",
    ],
    specs: [
      { label: "Product type", value: "Single-groove V-belt pulleys (standard catalogue); other types made to drawing" },
      { label: "Standard outside diameters", value: "2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 11, 12, 13 and 14 inch" },
      { label: "Belt profiles", value: "A and B on 2.5–5 inch; A, B and C on 6–14 inch" },
      { label: "Bores — 2.5 to 5 inch", value: "Pilot, 15 mm or 20 mm" },
      { label: "Bores — 6 to 14 inch", value: "Pilot, 25, 30, 35, 40 or 45 mm" },
      { label: "Material", value: "Cast iron" },
      { label: "Balancing", value: "Available" },
      { label: "Surface finish", value: "Machined and painted" },
      { label: "Hub", value: "Made to the customer's requirement — provide hub dimensions or a drawing" },
      { label: "Manufacturing basis", value: "Standard single-groove catalogue, or as per sample / drawing" },
    ],
    specsHeading: "Single-groove V-belt pulleys",
    secondarySpecs: [
      {
        heading: "Double-belt drive pulleys",
        intro:
          "A separate line from the single-groove pulleys above. Specifications and availability differ by pulley type; confirm the required dimensions and belt profile when enquiring. Pulley sizes are paired to the customer's requirement (for example, a 9-inch pulley with a 7-inch pulley).",
        specs: [
          { label: "Outside diameters", value: "3 to 9 inch in half-inch steps (3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5 and 9 inch)" },
          { label: "Belt profile B", value: "3 to 9 inch" },
          { label: "Belt profile C", value: "4 to 9 inch" },
          { label: "Bore options", value: "Pilot, 25, 30 or 35 mm" },
          { label: "Material", value: "Cast iron" },
          { label: "Surface finish", value: "Machined and painted" },
          { label: "Balancing", value: "Available" },
          { label: "Pairing", value: "Pulley sizes paired to the customer's requirement (for example, a 9-inch with a 7-inch)" },
          { label: "Hub", value: "Made to the customer's requirement — provide hub dimensions or a drawing" },
        ],
      },
      {
        heading: "E-belt drive pulleys",
        intro:
          "A separate option from the single-groove and double-belt pulleys above. Specifications and availability differ by pulley type — provide your required diameter, taper details and balancing requirements when requesting a quotation.",
        specs: [
          { label: "Outside diameter", value: "10 to 16 inch (confirm your required diameter)" },
          { label: "Bore", value: "Taper bore — provide your taper details" },
          { label: "Balancing", value: "Available on request" },
        ],
      },
      {
        heading: "Engine pulleys",
        intro:
          "A separate option, made in three sizes. Specifications and availability differ by pulley type — confirm your requirement when enquiring.",
        specs: [
          { label: "Sizes", value: "10, 11 and 12 inch" },
        ],
      },
    ],
    features: [
      "Single-groove V-belt pulleys, 2.5\" to 14\" OD",
      "Profiles A & B on 2.5–5\"; A, B & C on 6–14\"",
      "Bores (2.5–5\"): pilot, 15 or 20 mm",
      "Bores (6–14\"): pilot, 25, 30, 35, 40 or 45 mm",
      "Cast iron, machined and painted; balancing available",
      "Other pulley types made to your drawing",
    ],
    applications: [
      "Combine harvester belt drive systems",
      "Tractor implements",
      "Threshers",
      "General agricultural machinery power transmission",
      "OEM and replacement pulley supply",
    ],
    materials: [
      "Cast iron — both the single-groove and double-belt pulleys",
      "Machined finish and painted finish",
      "Balancing available",
      "Bore/keyway machining as per requirement",
      "Checks: balancing, bore diameter and finish",
    ],
    customManufacturing:
      "Flat-belt and three-groove pulleys are also manufactured, including to your drawing or sample. Sizes beyond the standard single-groove and double-belt ranges are made to your sample or drawing, to the belt profile, outside diameter, groove count, bore and keyway you need. Share a sample photo or measurements for a faster quotation.",
    faqs: [
      { q: "What types of pulleys do you manufacture?", a: "Single-groove V-belt, double-belt drive, E-belt drive and engine pulleys, plus flat-belt and three-groove pulleys. Flat-belt and three-groove pulleys can also be made to your drawing or sample." },
      { q: "Do you make engine pulleys?", a: "Yes, as a separate option in 10, 11 and 12 inch sizes. Confirm your requirement when you enquire." },
      { q: "What single-groove outside diameters and belt profiles are available?", a: "Single-groove pulleys from 2.5 to 5 inch come in A and B profiles; 6 to 14 inch come in A, B and C profiles." },
      { q: "What single-groove bore options are there?", a: "On 2.5 to 5 inch pulleys: a pilot, 15 mm or 20 mm bore. On 6 to 14 inch pulleys: a pilot, 25, 30, 35, 40 or 45 mm bore. These are the set bore choices for single-groove pulleys." },
      { q: "Do you make double-belt drive pulleys?", a: "Yes, as a separate line. They come in outside diameters from 3 to 9 inch (in half-inch steps), in B profile (3 to 9 inch) and C profile (4 to 9 inch), with a pilot, 25, 30 or 35 mm bore. Sizes are paired to your requirement — for example a 9-inch with a 7-inch. Specifications and availability differ by pulley type; confirm the required dimensions and belt profile when enquiring." },
      { q: "Do you make E-belt drive pulleys?", a: "Yes, as a separate option, in outside diameters from 10 to 16 inch with a taper bore; balancing is available on request. Provide your required diameter, taper details and balancing requirements when you enquire." },
      { q: "Which material is used?", a: "Both the single-groove and double-belt drive pulleys are made in cast iron." },
      { q: "Are pulleys balanced?", a: "Balancing is available as per the product requirement." },
      { q: "Can the hub be made to our requirement?", a: "Yes. Hubs for both the single-groove and double-belt drive pulleys are made to the customer's requirement — send the hub dimensions or a drawing when you enquire." },
    ],
    related: ["sprockets", "shafts", "hubs", "custom-cnc-components", "combine-harvester-components"],
    ctaText:
      "Need pulleys in bulk? Confirm the pulley line (single-groove, double-belt or E-belt), the pulley size or sizes, belt profile, bore, hub (with dimensions or a drawing) and application — for E-belt, the diameter, taper details and balancing — or send a sample or drawing, and DISHA GEARWORKS will send a quotation.",
  },
  {
    slug: "bearing-housings",
    title: "Bearing Housings",
    heading: "Bearing Housing Manufacturer for Combine Harvesters and Tractors",
    description:
      "Custom bearing housings for combine harvesters and tractors, including flange, cast and machined housings with machined bearing seats and painted finish.",
    image: "/images/products/bearing-housings.jpg",
    imageAlt:
      "Custom machined bearing housing for combine harvester manufactured by DISHA GEARWORKS, Punjab India",
    metaTitle: "Bearing Housing Manufacturer, India — Combine & Tractor | DISHA GEARWORKS",
    metaDescription:
      "Bearing housing manufacturer in Punjab, India — flange, cast and machined housings for combine harvesters and tractors, made to your drawing, sample or bearing number. Export enquiries welcome.",
    keywords: [
      "bearing housing manufacturer",
      "combine harvester bearing housing",
      "tractor bearing housing",
      "flange housing manufacturer India",
      "custom bearing housing Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures bearing housings for combine harvesters, tractors and agricultural machinery assemblies. Bearing housings are important for supporting rotating shafts, maintaining alignment and protecting bearing fitment in field-use machinery. The product is suitable for OEMs, exporters, dealers and replacement market buyers looking for custom machined housings from Punjab, India.",
      "The product range includes flange housings, custom housings and cast/machined housings as per sample, drawing and application requirement. Bearing sizes supported are those commonly used in combine harvesters and tractors. Materials can include cast iron, mild steel and alloy steel as per part requirement. Bearing seats are machined to tolerance, and sealed or special fitment can be provided where required.",
      "Surface finish options include machined finish and painting. Each part is inspected before dispatch with measuring tools such as vernier, micrometer, bore gauge, height gauge and custom gauges where required. This helps buyers receive housings with proper fitment and alignment for the intended assembly.",
      "For accurate quotation, buyers should share bearing number/size, bore/seat dimensions, mounting hole pattern, housing type, sample photo or drawing.",
    ],
    specs: [
      { label: "Product type", value: "Bearing housings" },
      { label: "Supported sizes", value: "Bearing sizes used in combine harvesters and tractors" },
      { label: "Housing types", value: "Flange housing, custom housing, cast housing and machined housing" },
      { label: "Materials", value: "Cast iron, mild steel, alloy steel" },
      { label: "Bearing seat", value: "Machined to tolerance" },
      { label: "Fitment", value: "Sealed fit / special fitment available as per requirement" },
      { label: "Surface finish", value: "Machined finish and painted finish" },
      { label: "Manufacturing basis", value: "As per sample, drawing and custom requirement" },
    ],
    references: {
      heading: "Bearing Housings for the Following Bearing Numbers",
      intro:
        "We manufacture bearing housings for the bearing numbers listed below. Housing designs and mounting arrangements can vary for the same bearing number. Please share a drawing, sample, photographs or dimensions so we can confirm the housing you need.",
      items: [
        "6214", "6307", "6208", "6309", "1888180", "6215", "6211", "2210", "6310",
        "6308", "22218", "32208", "32210", "6205", "6204", "6207", "6206", "6311", "6312",
      ],
      sendItems: [
        "The bearing number",
        "Required quantity",
        "A drawing, sample or clear photographs",
        "Housing dimensions and mounting details, if available",
      ],
      note: "We can also review your drawing or sample for custom bearing-housing requirements.",
    },
    features: [
      "Custom bearing housing manufacturing",
      "Flange, cast and machined housing options",
      "Machined bearing seats",
      "Sealed / special fitment available",
      "Cast iron, mild steel and alloy steel options",
      "Inspection before dispatch",
    ],
    applications: [
      "Combine harvester rotating assemblies",
      "Tractor assemblies",
      "Shaft support applications",
      "Agricultural machinery bearing support",
      "OEM / replacement spare parts",
    ],
    materials: [
      "Cast iron, mild steel and alloy steel",
      "Machined bearing seat",
      "Machined and painted finish",
      "Inspection with standard / custom measuring tools",
      "Bearing seats machined to tolerances down to ±0.005 mm, as per drawing.",
    ],
    customManufacturing:
      "Bearing housings can be manufactured as per sample, drawing, bearing number, mounting hole pattern, seat dimensions and fitment requirement.",
    faqs: [
      { q: "What types of bearing housings do you manufacture?", a: "Flange, custom, cast and machined bearing housings can be manufactured." },
      { q: "Can you machine bearing seats to tolerance?", a: "Yes. Bearing seats are machined to tolerance." },
      { q: "Which materials are available?", a: "Cast iron, mild steel and alloy steel are available as per requirement." },
      { q: "Can you provide sealed or special fitment?", a: "Yes. Sealed fit or special fitment can be provided as per requirement." },
      { q: "Can you manufacture as per sample?", a: "Yes. Manufacturing can be done as per sample and drawing." },
    ],
    related: ["shafts", "hubs", "flanges", "combine-harvester-components", "custom-cnc-components"],
    ctaText:
      "Send bearing size, housing sample, drawing or fitment details to request a bearing housing quotation from DISHA GEARWORKS.",
  },
  {
    slug: "5-speed-gdr-gearbox-assembly",
    title: "5 Speed GDR Gear Box Full Assembly",
    heading: "5 Speed GDR Gearbox Assembly for Combine Harvesters",
    description:
      "Complete 5 Speed GDR Gearbox full assembly for Indian combine harvester applications, manufactured with 20MnCr5/EN8 gears, EN8 shafts and cast iron housing.",
    image: "/images/products/5-speed-gdr-gearbox-assembly.jpg",
    imageAlt:
      "5 Speed GDR Gearbox full assembly for combine harvester manufactured by DISHA GEARWORKS",
    metaTitle: "5 Speed GDR Gearbox Assembly Manufacturer in India | DISHA GEARWORKS",
    metaDescription:
      "5 Speed GDR Gearbox assembly for combine harvesters, made with EN8 shafts, cast iron housing and tested quality by DISHA GEARWORKS.",
    keywords: [
      "5 Speed GDR Gearbox",
      "5 Speed GDR Gearbox assembly",
      "combine harvester gearbox manufacturer",
      "GDR gearbox manufacturer India",
      "combine harvester gearbox assembly Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures 5 Speed GDR Gearbox full assemblies for Indian combine harvester applications, with a strong focus on OEM and export requirements. The assembly is designed for demanding field conditions where reliable power transmission, heavy load capacity, gear alignment and long service life are important for harvesting performance.",
      "The gearbox is supplied as a full assembly and includes the required gearbox components such as gears, shafts, bearings, housing and related internal parts as per the final assembly requirement. Gears are manufactured using 20MnCr5 and EN8 as per component requirement, while shafts are manufactured in EN8 and the housing is made from cast iron. Carburizing is available for gears and selected components where required for wear resistance and service durability.",
      "Each gearbox assembly is inspected before dispatch, and gearbox/reduction assemblies are tested as part of the quality process. DISHA GEARWORKS also supports manufacturing as per sample, drawing and custom requirement, making this product suitable for OEM buyers, dealers, exporters and replacement market customers who need dependable combine harvester gearbox assemblies from Punjab, India.",
      "For the best enquiry response, buyers should share the required gearbox model, sample photos, drawings, quantity requirement and application details.",
    ],
    specs: [
      { label: "Product type", value: "Complete 5 Speed GDR Gearbox full assembly" },
      { label: "Variants", value: "Simple and 4x4" },
      { label: "Application", value: "Combine harvester applications in India" },
      { label: "Included parts", value: "Full assembly with gears, shafts, bearings, housing and related components as per requirement" },
      { label: "Gear material", value: "20MnCr5 / EN8 as per component requirement" },
      { label: "Shaft material", value: "EN8" },
      { label: "Housing material", value: "Cast iron" },
      { label: "Heat treatment", value: "Carburizing available / used as per component requirement" },
      { label: "Testing", value: "Assembly tested before dispatch" },
      { label: "Target buyers", value: "OEMs, exporters, dealers and replacement market buyers" },
      { label: "Customization", value: "As per sample, drawing and order requirement" },
    ],
    features: [
      "Complete assembly supply",
      "Heavy load capacity for field use",
      "Carburized gears as per requirement",
      "EN8 shafts and cast iron housing",
      "Precision-focused gear alignment and timing",
      "Suitable for OEM and export enquiries",
    ],
    applications: [
      "Combine harvester gearbox replacement",
      "OEM combine harvester assembly supply",
      "Agricultural machinery power transmission",
      "Dealer and exporter spare part supply",
    ],
    materials: [
      "Gears: 20MnCr5 / EN8 as per component requirement",
      "Shafts: EN8",
      "Housing: cast iron",
      "Machined and inspected before dispatch",
      "Carburizing available for selected gearbox parts",
      "Critical bores and shaft fits machined to tolerances down to ±0.005 mm, as per drawing.",
    ],
    customManufacturing:
      "DISHA GEARWORKS can manufacture and supply 5 Speed GDR Gearbox assemblies as per sample, drawing or custom order requirement. Buyers can share product photos, old samples, technical drawings or application details for quotation.",
    faqs: [
      { q: "Do you manufacture 5 Speed GDR Gearbox assemblies for combine harvesters?", a: "Yes. DISHA GEARWORKS manufactures 5 Speed GDR Gearbox full assemblies for Indian combine harvester applications." },
      { q: "Which variants are available?", a: "Two variants are made: Simple and 4x4. Confirm which one you need when you enquire." },
      { q: "What materials are used in the gearbox?", a: "Gears are made using 20MnCr5 and EN8 as per requirement, shafts are made in EN8 and the housing is cast iron." },
      { q: "Is the gearbox tested before dispatch?", a: "Yes. Gearbox and reduction assemblies are tested before dispatch as part of the quality process." },
      { q: "Can you manufacture as per sample or drawing?", a: "Yes. Manufacturing can be done as per sample, drawing and custom requirement." },
      { q: "Who can buy this product?", a: "The product is suitable for OEMs, exporters, dealers, farmers and replacement market buyers." },
    ],
    related: ["4-speed-gdr-gearbox-assembly", "reduction-body-assembly", "shafts", "combine-harvester-components"],
    ctaText:
      "Need a 5 Speed GDR Gearbox assembly? Send your sample, drawing or product photo on WhatsApp and request a quote from DISHA GEARWORKS.",
  },
  {
    slug: "4-speed-gdr-gearbox-assembly",
    title: "4 Speed GDR Gearbox Full Assembly",
    heading: "4 Speed GDR Gearbox Assembly for Combine Harvesters",
    description:
      "Robust 4 Speed GDR Gearbox full assembly for combine harvesters, with 3 forward gears and 1 reverse gear, manufactured for OEM and export requirements.",
    image: "/images/products/4-speed-gdr-gearbox-assembly.jpg",
    imageAlt:
      "4 Speed GDR Gearbox full assembly for combine harvester manufactured by DISHA GEARWORKS",
    metaTitle: "4 Speed GDR Gearbox Assembly Manufacturer | DISHA GEARWORKS India",
    metaDescription:
      "4 Speed GDR Gearbox assembly for combine harvesters with EN8 shafts, cast iron housing, carburized gears and tested dispatch quality.",
    keywords: [
      "4 Speed GDR Gearbox",
      "4 Speed GDR Gearbox assembly",
      "combine harvester gearbox supplier",
      "agricultural gearbox manufacturer Punjab",
      "GDR gearbox manufacturer",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures 4 Speed GDR Gearbox full assemblies for Indian combine harvester applications. This gearbox assembly is suitable for buyers who require dependable replacement or OEM supply for agricultural machinery power transmission systems. It is especially relevant for OEMs, exporters, dealers and replacement market buyers looking for consistent manufacturing from Punjab, India.",
      "As provided, the 4 Speed GDR Gearbox configuration includes 3 forward gears and 1 reverse gear. The assembly uses 20MnCr5 and EN8 gears as per component requirement, EN8 shafts and a cast iron housing. Carburizing is used for gears / selected components as per requirement to improve wear resistance in demanding field applications.",
      "The gearbox is supplied as a complete assembly, with internal gearbox parts included as per the final assembly requirement. Each gearbox/reduction assembly is tested before dispatch, and parts are inspected using measuring tools such as vernier, micrometer, bore gauge, height gauge and custom measuring gauges where required.",
      "Buyers should share the existing sample, gearbox photos, drawing, quantity requirement and combine harvester application for accurate quotation.",
    ],
    specs: [
      { label: "Product type", value: "4 Speed GDR Gearbox full assembly" },
      { label: "Variants", value: "Simple and 4x4" },
      { label: "Configuration", value: "3 forward gears and 1 reverse gear" },
      { label: "Application", value: "Combine harvester applications in India" },
      { label: "Included parts", value: "Complete assembly as per requirement" },
      { label: "Gear material", value: "20MnCr5 / EN8 as per component requirement" },
      { label: "Shaft material", value: "EN8" },
      { label: "Housing material", value: "Cast iron" },
      { label: "Heat treatment", value: "Carburizing as per component requirement" },
      { label: "Testing", value: "Tested before dispatch" },
      { label: "Target buyers", value: "OEMs, exporters, dealers and replacement buyers" },
    ],
    features: [
      "3 forward gears and 1 reverse gear",
      "Complete gearbox assembly supply",
      "Carburizing available for gears / selected parts",
      "EN8 shafts and cast iron housing",
      "Manufactured for Indian combine harvester applications",
      "Suitable for OEM and export enquiries",
    ],
    applications: [
      "Combine harvester gearbox assembly",
      "OEM agricultural machinery production",
      "Replacement spare part supply",
      "Dealer and exporter distribution",
    ],
    materials: [
      "Gear material: 20MnCr5 / EN8",
      "Shaft material: EN8",
      "Housing / body material: cast iron",
      "Machined, inspected and assembly-tested before dispatch",
      "Surface finish as per component requirement",
      "Critical bores and shaft fits machined to tolerances down to ±0.005 mm, as per drawing.",
    ],
    customManufacturing:
      "DISHA GEARWORKS can manufacture 4 Speed GDR Gearbox assemblies as per sample, drawing and custom requirement. This is useful for old/discontinued applications, replacement needs and bulk supply enquiries.",
    faqs: [
      { q: "What is the configuration of the 4 Speed GDR Gearbox?", a: "The provided configuration is 3 forward gears and 1 reverse gear." },
      { q: "Which variants are available?", a: "Two variants are made: Simple and 4x4. Confirm which one you need when you enquire." },
      { q: "Is it used in combine harvesters?", a: "Yes. It is manufactured for Indian combine harvester applications." },
      { q: "What materials are used?", a: "Gears are made from 20MnCr5/EN8 as per requirement, shafts from EN8 and housing from cast iron." },
      { q: "Can you supply for OEM and export orders?", a: "Yes. OEM and export buyers are a main focus, along with dealers and replacement market customers." },
      { q: "Is the assembly tested?", a: "Yes. Gearbox/reduction assemblies are tested before dispatch." },
    ],
    related: ["5-speed-gdr-gearbox-assembly", "reduction-body-assembly", "shafts", "combine-harvester-components"],
    ctaText:
      "Send your 4 Speed GDR Gearbox sample, drawing or requirement details to get a quotation from DISHA GEARWORKS.",
  },
  {
    slug: "reduction-body-assembly",
    title: "Reduction Body Full Assembly",
    heading: "Reduction Body Assembly for Combine Harvester Front Wheel Applications",
    description:
      "Complete reduction body assembly for combine harvester front wheel applications, supplied as assembly or body with hubs, bearings and related components as required.",
    image: "/images/products/reduction-body-assembly.jpg",
    imageAlt:
      "Reduction body full assembly for combine harvester front wheel by DISHA GEARWORKS, Punjab India",
    metaTitle: "Reduction Body Assembly Manufacturer for Combine Harvesters | DISHA GEARWORKS",
    metaDescription:
      "Reduction body assembly for combine harvester front wheels in Small-head (2210 bearing) and Large-head (6310 bearing) body variants, with brake drum or disc brake options, 20MnCr5 gears and EN8 shafts.",
    keywords: [
      "reduction body assembly",
      "combine harvester reduction body",
      "front wheel reduction body",
      "agricultural machinery reduction assembly",
      "reduction body manufacturer India",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures Reduction Body Full Assemblies for combine harvester front wheel applications. As provided, the assembly is used in a set of two, with one reduction body on each side of the front wheels. This product is important for buyers who need reliable speed reduction, braking support and power transfer performance in agricultural field conditions.",
      "The assembly can be supplied as a complete unit or as the body only, depending on buyer requirement. The complete assembly may include housing, bearings, reduction body, hubs and related parts as per order requirement. The body/housing material is mild steel as provided, gears are manufactured using 20MnCr5 and shafts are manufactured in EN8. Bearings are included when the assembly is ordered as a full unit.",
      "Two body variants are made: a Small-head body, which takes a 2210 bearing, and a Large-head body, which takes a 6310 bearing. Both body variants are available with either a brake drum (one common drum size) or a disc brake in 10, 11, 12, 13 or 14 inch disc diameter. Tell us the body variant and brake you need when enquiring, and we will confirm the configuration.",
      "Reduction body assemblies are tested before dispatch, and individual parts are inspected using measuring instruments such as vernier, micrometer, bore gauge, height gauge and custom measuring gauges where required. Surface finish can include machined and painted finish as per component requirement.",
      "Buyers should share the sample, product photo, side requirement, assembly details and quantity requirement for accurate quotation.",
    ],
    specs: [
      { label: "Product type", value: "Reduction Body Full Assembly" },
      { label: "Application area", value: "Front wheel application in combine harvesters" },
      { label: "Set information", value: "Used as set of 2, one on each side, as provided" },
      { label: "Available as", value: "Complete assembly or body only" },
      { label: "Body variants", value: "Small-head body (2210 bearing) or Large-head body (6310 bearing)" },
      { label: "Brake options", value: "Brake drum (one common size), or disc brake (10, 11, 12, 13 or 14 inch disc diameter)" },
      { label: "Included parts", value: "Housing, bearing, reduction body, hubs and related parts as per requirement" },
      { label: "Body / housing material", value: "Mild steel" },
      { label: "Gear material", value: "20MnCr5" },
      { label: "Shaft material", value: "EN8" },
      { label: "Main function", value: "Speed reduction, braking support and power transfer" },
      { label: "Testing", value: "Tested before dispatch" },
    ],
    secondarySpecs: [
      {
        heading: "Body variants",
        intro: "The reduction body is made in two variants, each identified by its bearing.",
        specs: [
          { label: "Small-head body", value: "2210 bearing" },
          { label: "Large-head body", value: "6310 bearing" },
        ],
      },
      {
        heading: "Brake options",
        intro:
          "Both body variants are available with either brake option. The brake drum is one common size (the drum diameter is not specified); for the disc brake, the sizes are the disc diameter.",
        specs: [
          { label: "Brake drum", value: "One common size" },
          { label: "Disc brake", value: "10, 11, 12, 13 or 14 inch disc diameter" },
        ],
      },
    ],
    features: [
      "Small-head and Large-head body variants",
      "Brake drum or disc brake options",
      "Complete assembly or body-only supply",
      "Front wheel combine harvester application",
      "20MnCr5 gears and EN8 shafts",
      "Tested before dispatch",
    ],
    applications: [
      "Combine harvester front wheel assembly",
      "Reduction and braking support system",
      "Agricultural machinery replacement assemblies",
      "OEM / export spare part supply",
    ],
    materials: [
      "Body / housing: mild steel",
      "Gears: 20MnCr5",
      "Shafts: EN8",
      "Bearings included in full assembly",
      "Machined and painted finish as required",
      "Critical bores and shaft fits machined to tolerances down to ±0.005 mm, as per drawing.",
    ],
    customManufacturing:
      "DISHA GEARWORKS can supply the reduction body as a complete assembly or as body-only, based on sample, drawing, product photo or order requirement.",
    faqs: [
      { q: "Where is the reduction body used?", a: "As provided, it is used at the front wheels of combine harvesters, usually as a set of two." },
      { q: "Can you supply the complete assembly?", a: "Yes. It can be supplied as a complete assembly or as the body only." },
      { q: "Which body variants are available?", a: "Two: a Small-head body, which takes a 2210 bearing, and a Large-head body, which takes a 6310 bearing." },
      { q: "What brake options are available?", a: "Both body variants are available with either a brake drum (one common drum size) or a disc brake in 10, 11, 12, 13 or 14 inch disc diameter." },
      { q: "What materials are used?", a: "The body/housing is mild steel, gears are 20MnCr5 and shafts are EN8 as provided." },
      { q: "Are bearings included?", a: "Bearings are included when ordered as a complete assembly." },
      { q: "Is it tested before dispatch?", a: "Yes. Assemblies are tested before dispatch." },
    ],
    related: ["5-speed-gdr-gearbox-assembly", "4-speed-gdr-gearbox-assembly", "hubs", "shafts", "bearing-housings"],
    ctaText:
      "Need a reduction body assembly or body-only supply? Send your sample/photo and request a quote from DISHA GEARWORKS.",
  },
  {
    slug: "speed-changer",
    title: "Speed Changer",
    heading: "Speed Changer Manufacturer for Combine Harvesters",
    description:
      "Cast iron speed changer for combine harvesters — available as a complete assembly or as individual parts, in 135, 136 and 137 mm diameters. Minor changes may apply to suit your machine.",
    image: "/images/products/speed-changer.webp",
    imageContain: true,
    imageAlt:
      "Cast iron combine harvester speed changer manufactured by DISHA GEARWORKS, Punjab India — front view",
    images: [
      {
        src: "/images/products/speed-changer-angled.webp",
        alt: "Combine harvester speed changer by DISHA GEARWORKS — angled view",
      },
      {
        src: "/images/products/speed-changer-side.webp",
        alt: "Combine harvester speed changer by DISHA GEARWORKS — side view",
      },
    ],
    metaTitle: "Combine Harvester Speed Changer Manufacturer, India | DISHA GEARWORKS",
    metaDescription:
      "DISHA GEARWORKS manufactures cast iron speed changers for combine harvesters in Punjab, India — complete assemblies and individual parts, in 135, 136 and 137 mm diameters. Share your machine details to confirm the configuration.",
    keywords: [
      "combine harvester speed changer",
      "speed changer manufacturer",
      "speed changer parts",
      "combine harvester speed changer manufacturer India",
      "speed changer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures speed changers for combine harvesters. The unit is supplied as a complete speed changer assembly, and individual speed changer parts are also available.",
      "The speed changer is made in cast iron and is available in 135, 136 and 137 mm diameters. Minor changes may be required depending on the machine, so please share your requirements and we will confirm the right configuration.",
      "When enquiring, tell us whether you need a complete assembly or an individual part, along with your machine details and quantity. A photograph, sample or drawing, where available, helps us confirm the configuration or the part you need.",
    ],
    specs: [
      { label: "Product type", value: "Speed changer — complete assembly or individual parts" },
      { label: "Material", value: "Cast iron" },
      { label: "Available diameters", value: "135, 136 and 137 mm" },
      { label: "Range", value: "Minor changes to suit the machine" },
      { label: "Supply", value: "Complete assembly and individual speed changer parts" },
      { label: "Manufacturing basis", value: "As per machine requirement, sample or drawing" },
    ],
    references: {
      eyebrow: "Enquiries",
      heading: "Speed Changer Enquiries",
      intro:
        "We supply the complete speed changer assembly as well as individual speed changer parts, in 135, 136 and 137 mm diameters. Minor changes may be required depending on the machine, so please share your requirements so we can confirm the right configuration.",
      sendItems: [
        "Whether you need a complete assembly or an individual part",
        "Your machine details and the quantity required",
        "A photograph, sample or drawing, where available, to help confirm the configuration or part",
      ],
      note: "Share your details and we will confirm the complete assembly or the individual part that suits your machine.",
    },
    qualityChecks: [
      { label: "Component balancing", text: "The two outer pulley faces and the centre impeller are individually balanced on dedicated balancing equipment before assembly." },
      { label: "Bearing fit", text: "The bearing fit is checked with appropriate equipment before assembly." },
      { label: "Greasing", text: "Components are properly greased during assembly." },
      { label: "Dimensional checks", text: "Important dimensions are checked." },
      { label: "Assembly check", text: "Components are checked for correct fitment." },
      { label: "Visual & finish checks", text: "The product is checked for visible defects and finish." },
    ],
    features: [
      "Complete speed changer assembly",
      "Individual speed changer parts available",
      "Cast iron construction",
      "135, 136 and 137 mm diameters",
      "Minor changes to suit your machine",
      "Made to your machine requirement, sample or drawing",
    ],
    applications: [
      "Combine harvesters",
      "OEM supply",
      "Replacement and spare-part supply",
    ],
    materials: [
      "Cast iron",
      "Supplied as a complete assembly or as individual parts",
      "Made to your machine requirement, sample or drawing",
    ],
    customManufacturing:
      "We make the speed changer in 135, 136 and 137 mm diameters. Minor changes may be required depending on the machine, so share your machine details and a photograph, sample or drawing, and we will confirm the complete assembly or the individual part you need.",
    faqs: [
      { q: "Do you sell the complete speed changer or individual parts?", a: "Both. DISHA GEARWORKS supplies the complete speed changer assembly and individual speed changer parts." },
      { q: "What material is the speed changer made from?", a: "Cast iron." },
      { q: "What diameters are available?", a: "The speed changer is available in 135, 136 and 137 mm diameters. Minor changes may be required depending on the machine, so please share your requirements to confirm the configuration." },
      { q: "What should I send for a quotation?", a: "Let us know whether you need a complete assembly or an individual part, your machine details and quantity, and send a photograph, sample or drawing where available." },
    ],
    related: ["pulleys", "shafts", "bearing-housings", "combine-harvester-components", "custom-cnc-components"],
    ctaText:
      "Need a speed changer or a speed changer part? Tell us your machine details and quantity, and send a photo, sample or drawing — DISHA GEARWORKS will send a quotation.",
  },
  {
    slug: "shafts",
    title: "Shafts",
    heading: "CNC Machined Shafts for Combine Harvesters and Tractors",
    description:
      "EN8 shafts for combine harvesters and tractors, manufactured from 30 mm to 60 mm diameter and up to 6 feet length with turning, grinding, keyway, slotting and threading options. EN15 axle shafts (42 mm, 16 splines, 10–37 inch) are also made.",
    image: "/images/products/shafts.jpg",
    imageAlt:
      "Illustration of a stepped steel shaft with keyway and splined end",
    imageNote: "Illustration. Actual part made to your drawing or sample.",
    metaTitle: "EN8 Shaft Manufacturer for Combine Harvesters & Tractors | DISHA GEARWORKS",
    metaDescription:
      "EN8 shafts from 30–60 mm diameter and up to 6 ft length with CNC turning, grinding, keyway and threading options. Plus EN15 axle shafts — 42 mm, 16 splines, 10–37 in.",
    keywords: [
      "EN8 shaft manufacturer",
      "combine harvester shaft",
      "tractor shaft manufacturer",
      "CNC machined shafts",
      "agricultural machinery shaft manufacturer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures shafts for combine harvesters, tractors and agricultural machinery applications. These include custom machined shafts used in gearbox, transmission, drive and support applications, manufactured as per sample, drawing and order requirement.",
      "The provided shaft range includes diameters from 30 mm to 60 mm and lengths up to 6 feet. Shafts are manufactured in EN8, with CNC turning and grinding available. Keyway, threading, slotting and drilling operations are available as per requirement, making the product suitable for replacement parts, OEM use and export enquiries.",
      "Shafts are inspected before dispatch using measuring tools such as vernier, micrometer, bore gauge, height gauge and custom measuring gauges where required. Heat treatment can be reviewed as per component requirement where applicable.",
      "Buyers searching for EN8 shafts, CNC machined shafts and agricultural machinery shaft manufacturers in Punjab, India can share shaft diameter, length, spline/keyway details, threading requirements, bearing seat dimensions, drawing or sample photos for accurate quotation.",
    ],
    specs: [
      { label: "Product type", value: "Shafts for combine harvesters, tractors and agricultural machinery" },
      { label: "Diameter range", value: "30 mm to 60 mm" },
      { label: "Length range", value: "Up to 6 feet" },
      { label: "Material", value: "EN8" },
      { label: "Processes", value: "CNC turning, grinding, keyway, threading, slotting, drilling" },
      { label: "Heat treatment", value: "Reviewed as per component requirement" },
      { label: "Manufacturing basis", value: "As per sample, drawing and custom requirement" },
      { label: "Inspection", value: "Vernier, micrometer, bore gauge, height gauge and custom gauges where required" },
    ],
    specsHeading: "Machined shafts (EN8)",
    secondarySpecs: [
      {
        heading: "Axle shafts (EN15)",
        intro:
          "A separate line of axle shafts in EN15. The confirmed specifications are below — send your required length, with a sample or drawing, for a quotation.",
        specs: [
          { label: "Length range", value: "10 to 37 inch" },
          { label: "Axle diameter", value: "42 mm" },
          { label: "Splines", value: "16" },
          { label: "Material", value: "EN15" },
        ],
      },
    ],
    features: [
      "30 mm to 60 mm diameter range",
      "Up to 6 feet length",
      "EN8 material",
      "CNC turning and grinding available",
      "Keyway, threading, slotting and drilling options",
      "Suitable for OEM / export and replacement needs",
    ],
    applications: [
      "Combine harvester shafts",
      "Tractor shafts",
      "Gearbox and transmission shafts",
      "Input / output shaft applications",
      "Agricultural machinery replacement parts",
    ],
    materials: [
      "EN8 shaft manufacturing",
      "CNC turning and grinding",
      "Keyway, threading, slotting and drilling as required",
      "Machined finish; painted finish if applicable to part type",
      "Critical diameters held to tolerances down to ±0.005 mm, as per drawing.",
    ],
    customManufacturing:
      "Shafts can be manufactured as per sample, drawing, worn-out part, application requirement or custom size. Buyers should share diameter, length, bearing seat dimensions, keyway/spline details and quantity requirement.",
    faqs: [
      { q: "What shaft sizes do you manufacture?", a: "The provided range is 30 mm to 60 mm diameter and up to 6 feet length." },
      { q: "Which material is used for shafts?", a: "EN8 is used for shafts as provided." },
      { q: "Is grinding available?", a: "Yes. Both CNC turning and grinding are available." },
      { q: "Can you make keyway and threading?", a: "Yes. Keyway, threading, slotting and drilling are available as per requirement." },
      { q: "Can shafts be made from a sample?", a: "Yes. Shafts can be manufactured as per sample and drawing." },
      { q: "Do you make axle shafts?", a: "Yes. Axle shafts are made in EN15, with a 42 mm axle diameter, 16 splines and a length range of 10 to 37 inches. Send your required length, with a sample or drawing, for a quotation." },
    ],
    related: ["sprockets", "pulleys", "hubs", "bearing-housings", "custom-cnc-components"],
    ctaText:
      "Need custom EN8 shafts? Share diameter, length, drawing or sample photo and request a quote from DISHA GEARWORKS.",
  },
  {
    slug: "hubs",
    title: "Hubs",
    heading: "Hubs for Combine Harvesters, Tractors and Agricultural Implements",
    description:
      "Custom hubs for combine harvesters, tractors and implements, manufactured in MS, cast iron and EN8 with keyway, spline, bolt hole and custom mounting options.",
    image: "/images/products/hubs.jpg",
    imageAlt:
      "Illustration of a flanged steel hub with bolt holes",
    imageNote: "Illustration. Actual part made to your drawing or sample.",
    metaTitle: "Agricultural Machinery Hub Manufacturer | DISHA GEARWORKS Punjab India",
    metaDescription:
      "Custom hubs for combine harvesters, tractors and implements in MS, CI and EN8 with bore, keyway, spline and bolt hole options.",
    keywords: [
      "hub manufacturer India",
      "agricultural machinery hubs",
      "combine harvester hubs",
      "tractor hub manufacturer",
      "custom hub manufacturer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures hubs used in combine harvesters, tractors, agricultural implements and related machinery assemblies. Hub applications can include wheel hubs, pulley hubs, sprocket hubs, gearbox hubs and other custom mounting components as per machine requirement.",
      "Hubs are manufactured as per sample, drawing and custom requirement, with bore size, bolt pattern and mounting arrangement produced as per the buyer's application. Mounting options can include keyway, spline, bolt holes and other custom features. Materials include mild steel, cast iron and EN8 as provided. Surface finish options include machined and painted finish.",
      "Hubs are universal and repeatable, making them suitable for bulk manufacturing. DISHA GEARWORKS can support dealers, OEMs, exporters and replacement market buyers who need custom agricultural machinery hubs from Punjab, India.",
      "Each part is inspected before dispatch using suitable measuring tools such as vernier, micrometer, bore gauge, height gauge and custom gauges where required. Buyers should share bore size, mounting type, bolt hole PCD, sample photo, drawing and quantity requirement for accurate quotation.",
    ],
    specs: [
      { label: "Product type", value: "Hubs for agricultural machinery" },
      { label: "Hub types", value: "Wheel hub, pulley hub, sprocket hub, gearbox hub and custom hubs" },
      { label: "Applications", value: "Combine harvesters, tractors, implements and machinery assemblies" },
      { label: "Bore size", value: "As per requirement" },
      { label: "Mounting options", value: "Keyway, spline, bolt holes and custom mounting" },
      { label: "Materials", value: "Mild steel, cast iron, EN8" },
      { label: "Surface finish", value: "Machined and painted" },
      { label: "Manufacturing basis", value: "As per sample, drawing and custom requirement" },
    ],
    features: [
      "Custom hub manufacturing",
      "MS, cast iron and EN8 options",
      "Keyway, spline and bolt-hole mounting",
      "Machined and painted finish",
      "Suitable for combine harvesters, tractors and implements",
      "Bulk / OEM / export suitable",
    ],
    applications: [
      "Wheel hub applications",
      "Pulley hub applications",
      "Sprocket hub applications",
      "Gearbox / mounting hub applications",
      "Agricultural machinery custom assemblies",
    ],
    materials: [
      "Mild steel, cast iron and EN8 as per requirement",
      "Machined finish and painted finish",
      "Custom bore, bolt hole and mounting machining",
      "Inspection before dispatch",
    ],
    customManufacturing:
      "Hubs can be manufactured as per sample, drawing, bore size, bolt pattern, spline/keyway requirement and application details.",
    faqs: [
      { q: "What types of hubs do you manufacture?", a: "Wheel hubs, pulley hubs, sprocket hubs, gearbox hubs and custom hubs can be manufactured." },
      { q: "Which materials are used?", a: "Mild steel, cast iron and EN8 are used as per requirement." },
      { q: "Can bolt holes and keyways be customized?", a: "Yes. Keyway, spline, bolt holes and custom mounting options are available." },
      { q: "Can you manufacture hubs for exports or bulk orders?", a: "Yes. OEM, export and bulk requirements can be handled as per order requirement." },
      { q: "Can you make hubs from a sample?", a: "Yes. Manufacturing can be done as per sample and drawing." },
    ],
    related: ["sprockets", "pulleys", "shafts", "flanges", "custom-cnc-components"],
    ctaText:
      "Need custom hubs in bulk? Share bore size, bolt pattern, sample photo or drawing and request a quote from DISHA GEARWORKS.",
  },
  {
    slug: "flanges",
    title: "Flanges",
    heading: "Custom Flanges for Agricultural Machinery Assemblies",
    description:
      "Custom flanges manufactured as per sample, drawing and requirement for agricultural machinery, gearbox, shaft mounting and bearing applications.",
    image: "/images/products/flanges.jpg",
    imageAlt:
      "Custom machined flange for agricultural machinery by DISHA GEARWORKS, Punjab India",
    metaTitle: "Custom Flange Manufacturer for Agricultural Machinery | DISHA GEARWORKS",
    metaDescription:
      "Custom flanges for agricultural machinery, gearbox, shaft and bearing applications manufactured as per sample or drawing in Punjab, India.",
    keywords: [
      "custom flange manufacturer",
      "agricultural machinery flanges",
      "machined flange manufacturer India",
      "gearbox flange manufacturer",
      "flange manufacturer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures custom flanges for agricultural machinery, gearbox assemblies, shaft mounting, bearing support and other machine applications. Most flange details are produced as per requirement, so flanges are manufactured to your part design rather than fixed sizes.",
      "Flanges can be manufactured in round, square, bearing flange, gearbox flange and other custom forms based on drawing, sample or application requirement. Diameter range, hole pattern, material, finish and mounting details are finalized according to your part design and machine application.",
      "DISHA GEARWORKS supports sample-based and drawing-based flange manufacturing, making this product suitable for OEMs, exporters, dealers and replacement market buyers who need custom agricultural machinery flanges from Punjab, India. Parts are machined and inspected before dispatch using standard and custom measuring equipment where required.",
      "For accurate quotation, buyers should share flange OD/ID, thickness, hole PCD, number of holes, material requirement, surface finish, drawing or sample photo.",
    ],
    specs: [
      { label: "Product type", value: "Custom flanges" },
      { label: "Flange types", value: "Round, square, bearing flange, gearbox flange and custom flanges" },
      { label: "Diameter range", value: "As per requirement" },
      { label: "Hole pattern", value: "As per requirement" },
      { label: "Material", value: "As per requirement" },
      { label: "Surface finish", value: "As per requirement" },
      { label: "Applications", value: "Agricultural machinery, gearbox, shaft mounting, bearing support and custom assemblies" },
      { label: "Manufacturing basis", value: "As per sample, drawing and custom requirement" },
    ],
    features: [
      "Fully custom flange manufacturing",
      "Round, square and special flange options",
      "Hole pattern as per drawing",
      "Suitable for gearbox and shaft mounting",
      "Sample / drawing-based manufacturing",
      "OEM / export enquiry suitable",
    ],
    applications: [
      "Agricultural machinery assemblies",
      "Gearbox mounting",
      "Shaft mounting",
      "Bearing support",
      "Custom OEM components",
    ],
    materials: [
      "Material selected as per buyer requirement",
      "Machined finish / painted finish as applicable",
      "CNC / VMC machining as per flange design",
      "Inspection before dispatch",
    ],
    customManufacturing:
      "Flanges are manufactured as per sample, drawing, OD/ID, thickness, hole PCD, bolt pattern, mounting style and material requirement.",
    faqs: [
      { q: "Do you manufacture standard or custom flanges?", a: "DISHA GEARWORKS focuses on custom flanges manufactured as per sample, drawing and requirement." },
      { q: "Can hole pattern be customized?", a: "Yes. Hole pattern can be manufactured as per requirement." },
      { q: "Which materials are available?", a: "Material is selected as per buyer requirement." },
      { q: "Can you manufacture gearbox or bearing flanges?", a: "Yes. Gearbox flanges, bearing flanges and other custom flanges can be manufactured as per sample or drawing." },
      { q: "What details are needed for quotation?", a: "OD/ID, thickness, hole PCD, material, finish, sample photo or drawing are helpful." },
    ],
    related: ["bearing-housings", "shafts", "hubs", "custom-cnc-components", "combine-harvester-components"],
    ctaText:
      "Send flange drawing, sample photo, hole pattern and material requirement to get a custom flange quotation from DISHA GEARWORKS.",
  },
  {
    slug: "bushes",
    title: "Bushes",
    heading: "Bushes for Combine Harvesters, Tractors and Wear Assemblies",
    description:
      "Plain, bronze and steel bushes manufactured as per sample or drawing for rotating assemblies, wear points and agricultural machinery applications.",
    image: "/images/products/bushes.jpg",
    imageAlt:
      "Plain, bronze and steel bushes for agricultural machinery by DISHA GEARWORKS, Punjab India",
    metaTitle: "Bush Manufacturer for Agricultural Machinery | DISHA GEARWORKS India",
    metaDescription:
      "Plain, bronze and steel bushes for combine harvesters, tractors and wear assemblies, made as per sample, drawing and custom size.",
    keywords: [
      "bush manufacturer India",
      "bronze bush manufacturer",
      "combine harvester bushes",
      "tractor bushes",
      "agricultural machinery bushes",
      "custom bush manufacturer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures bushes for combine harvesters, tractors and agricultural machinery applications. Bushes are used in rotating assemblies, wear points and support locations where proper fitment, surface finish and material selection are important for smooth operation and service life.",
      "The provided bush types include plain bushes, bronze bushes and steel bushes. Material, ID/OD, length and dimensions are manufactured as per requirement. Heat treatment or surface hardening is available as per part requirement. Bushes can be supplied for both rotating assemblies and wear-point applications depending on the machine design.",
      "DISHA GEARWORKS can manufacture bushes as per sample, drawing, worn-out part or custom size requirement. This product is useful for dealers, OEMs, exporters and replacement market buyers who need regular bulk supply of agricultural machinery bushes from Punjab, India.",
      "Each bush is inspected before dispatch using suitable measuring tools such as vernier, micrometer, bore gauge, height gauge and custom gauges where required. Buyers should share ID, OD, length, material preference, oil groove requirement if any, sample photo or drawing for accurate quotation.",
    ],
    specs: [
      { label: "Product type", value: "Bushes" },
      { label: "Bush types", value: "Plain bush, bronze bush, steel bush" },
      { label: "Material", value: "As per requirement" },
      { label: "ID / OD range", value: "As per requirement" },
      { label: "Length range", value: "As per requirement" },
      { label: "Heat treatment", value: "Available as per requirement" },
      { label: "Applications", value: "Rotating assemblies and wear points" },
      { label: "Manufacturing basis", value: "As per sample, drawing and custom requirement" },
    ],
    features: [
      "Plain, bronze and steel bush options",
      "Custom ID/OD and length",
      "Heat treatment as per requirement",
      "Suitable for wear points and rotating assemblies",
      "Sample / drawing-based manufacturing",
      "Good product for bulk / export enquiries",
    ],
    applications: [
      "Combine harvester bushes",
      "Tractor bushes",
      "Rotating assemblies",
      "Wear points",
      "Agricultural machinery replacement parts",
    ],
    materials: [
      "Bronze, steel and other materials as per requirement",
      "Heat treatment / surface hardening as per part requirement",
      "Machined finish as per requirement",
      "Inspection before dispatch",
    ],
    customManufacturing:
      "Bushes can be manufactured as per sample, drawing, ID/OD, length, material and wear application. If oil grooves are needed, mention this clearly in the enquiry.",
    faqs: [
      { q: "What types of bushes do you manufacture?", a: "Plain bushes, bronze bushes and steel bushes can be manufactured." },
      { q: "Can you manufacture custom sizes?", a: "Yes. ID, OD and length can be manufactured as per sample or drawing." },
      { q: "Is heat treatment available?", a: "Yes. Heat treatment/surface hardening is available as per requirement." },
      { q: "Where are these bushes used?", a: "They are used in rotating assemblies and wear points in agricultural machinery." },
      { q: "Do you make oil groove bushes?", a: "Oil groove availability can be confirmed on enquiry. Buyers can mention the requirement when sending details." },
    ],
    related: ["sleeves", "sprockets", "shafts", "hubs", "custom-cnc-components", "combine-harvester-components"],
    ctaText:
      "Need custom bushes in bulk? Share ID, OD, length, material or sample photo and request a quote from DISHA GEARWORKS.",
  },
  {
    slug: "sleeves",
    title: "Sleeves",
    heading: "Custom Sleeves for Gearbox, Shaft and Bearing Support Applications",
    description:
      "Custom sleeves for shaft support, bearing support, spacing and protection applications, manufactured as per sample, drawing and requirement.",
    image: "/images/products/sleeves.jpg",
    imageAlt:
      "Illustration of a grooved steel sleeve",
    imageNote: "Illustration. Actual part made to your drawing or sample.",
    metaTitle: "Custom Sleeve Manufacturer for Agricultural Machinery | DISHA GEARWORKS",
    metaDescription:
      "Custom sleeves for gearbox, shaft, bearing and spacer applications manufactured as per sample, drawing and requirement in Punjab, India.",
    keywords: [
      "custom sleeve manufacturer",
      "agricultural machinery sleeves",
      "shaft sleeve manufacturer",
      "bearing sleeve manufacturer",
      "gearbox sleeve manufacturer Punjab",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures custom sleeves for agricultural machinery, gearbox, shaft mounting and bearing support applications. Sleeves are produced as per sample, drawing and custom requirement.",
      "Sleeves are generally used for spacing, alignment, protection and support in rotating or mounted assemblies. DISHA GEARWORKS can manufacture sleeves as per sample, drawing, worn-out part or custom requirement for OEMs, exporters, dealers and replacement market buyers.",
      "Alongside fully custom sleeves, DISHA GEARWORKS makes thresher sleeves and gaidrum sleeves in standard outside diameters with a choice of bore at each end. Standard sizes are listed in the specifications below; other sizes can be made to sample or drawing.",
      "Send your sleeve sample, drawing, ID/OD, length, material and application details for quotation. Each custom part is inspected before dispatch using measuring tools such as vernier, micrometer, bore gauge, height gauge and custom gauges where required.",
    ],
    specsHeading: "Custom sleeves (made to requirement)",
    specs: [
      { label: "Product type", value: "Custom sleeves" },
      { label: "Sleeve types", value: "Shaft, spacer, bearing or gearbox sleeves as per requirement" },
      { label: "ID / OD / length range", value: "As per requirement" },
      { label: "Material", value: "As per requirement" },
      { label: "Heat treatment", value: "As per component requirement" },
      { label: "Surface finish", value: "As per requirement" },
      { label: "Applications", value: "Gearbox, shaft mounting, bearing support and custom agricultural machinery assemblies" },
      { label: "Manufacturing basis", value: "As per sample, drawing and custom requirement" },
    ],
    secondarySpecs: [
      {
        heading: "Thresher sleeves",
        intro:
          "Made in three outside diameters, with the bore at each end selected from the standard options below. Dimensions are the outside diameter and the bore at each end, in millimetres.",
        specs: [
          { label: "Outside diameter", value: "75, 76 or 77 mm" },
          { label: "Bore (each end)", value: "40, 45 or 55 mm" },
          {
            label: "Bore combinations (end 1 – end 2)",
            value: "40–40, 45–45, 55–55, 45–55 or 40–45 mm",
          },
          { label: "Manufacturing basis", value: "Standard sizes above, or as per sample / drawing" },
        ],
      },
      {
        heading: "Gaidrum sleeves",
        intro:
          "Made in three outside diameters, with the bore at each end selected from the standard options below. Dimensions are the outside diameter and the bore at each end, in millimetres.",
        specs: [
          { label: "Outside diameter", value: "120, 121 or 122 mm" },
          { label: "Bore (each end)", value: "40, 45 or 55 mm" },
          {
            label: "Bore combinations (end 1 – end 2)",
            value: "40–40, 45–45, 55–55 or 45–55 mm",
          },
          { label: "Manufacturing basis", value: "Standard sizes above, or as per sample / drawing" },
        ],
      },
    ],
    features: [
      "Custom sleeve manufacturing",
      "Useful for shaft, bearing and gearbox support applications",
      "Manufactured as per sample / drawing",
      "Suitable for OEM and replacement enquiries",
      "Inspection before dispatch",
    ],
    applications: [
      "Gearbox sleeves",
      "Shaft mounting sleeves",
      "Bearing support sleeves",
      "Spacer sleeves",
      "Agricultural machinery custom assemblies",
    ],
    materials: [
      "Material finalized as per buyer requirement",
      "Machined finish or other finish as confirmed",
      "Heat treatment as per component requirement",
      "Inspection before dispatch",
    ],
    customManufacturing:
      "Sleeves can be manufactured as per sample, drawing, ID, OD, length, material, fitment and application requirement. Buyers should share photos or drawings for quotation.",
    faqs: [
      { q: "Do you manufacture custom sleeves?", a: "Yes. Sleeves can be manufactured as per sample, drawing and custom requirement." },
      { q: "Which sleeve types are available?", a: "Shaft, spacer, bearing and gearbox sleeve applications can be covered as per requirement. Thresher sleeves and gaidrum sleeves are also made in standard sizes." },
      { q: "What sizes do thresher and gaidrum sleeves come in?", a: "Thresher sleeves are made in 75, 76 and 77 mm outside diameters, and gaidrum sleeves in 120, 121 and 122 mm, each with a choice of bore at each end. See the specifications above for the standard bore combinations, or send your requirement." },
      { q: "What details are needed for quotation?", a: "ID, OD, length, material, sample photo, drawing and application details are useful." },
      { q: "Can sleeves be made for agricultural machinery?", a: "Yes. Sleeves can be made for agricultural machinery and custom assembly requirements." },
      { q: "Are heat treatment and finish available?", a: "Heat treatment and finish can be confirmed for the specific sleeve as per requirement." },
    ],
    related: ["bushes", "shafts", "bearing-housings", "custom-cnc-components", "combine-harvester-components"],
    ctaText:
      "Need a custom sleeve? Send ID, OD, length, drawing or sample photo and request a quote from DISHA GEARWORKS.",
  },
  {
    slug: "combine-harvester-components",
    title: "Combine Harvester Components",
    heading: "Combine Harvester Spare Parts Manufacturer in Punjab, India",
    description:
      "Combine harvester components including gearbox parts, sprockets, pulleys, shafts, housings, bushes, sleeves, reduction assemblies, axles and speed changers.",
    image: "/images/products/combine-harvester-components.jpg",
    imageAlt:
      "Illustration of a sprocket, pulley, hub, sleeve and shaft for combine harvesters",
    imageNote: "Illustration. Actual part made to your drawing or sample.",
    metaTitle: "Combine Harvester Spare Parts Manufacturer in Punjab India | DISHA GEARWORKS",
    metaDescription:
      "Combine harvester spare parts including gearbox parts, sprockets, pulleys, shafts, housings, bushes, axles and assemblies.",
    keywords: [
      "combine harvester spare parts manufacturer",
      "agricultural machinery parts India",
      "combine harvester components Punjab",
      "combine harvester parts exporter India",
      "OEM agricultural spare parts",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures combine harvester components and agricultural machinery spare parts in Punjab, India, for buyers who need a reliable manufacturer for multiple combine harvester spare parts.",
      "The product range includes gearbox parts, sprockets, pulleys, shafts, housings, bushes, sleeves, reduction assemblies, axles and speed changers. DISHA GEARWORKS can supply both complete assemblies and individual spare parts as per buyer requirement. Parts can be manufactured as per sample, drawing, old/discontinued part or custom size requirement.",
      "Common materials include EN8, cast iron and mild steel as per component requirement. Heat treatment and finish options are available where applicable. Every part is inspected before dispatch, and gearbox/reduction assemblies are tested before dispatch. Surface finishes include machined and painted options depending on the part type.",
      "DISHA GEARWORKS serves OEMs, exporters, dealers, farmers and replacement market buyers, with special focus on export-ready universal bulk components such as sprockets, pulleys, hubs and bushes, for many commonly used combine harvester applications.",
    ],
    specs: [
      { label: "Product category", value: "Combine harvester components" },
      { label: "Product range", value: "Gearbox parts, sprockets, pulleys, shafts, housings, bushes, sleeves, reduction assemblies, axles, speed changers" },
      { label: "Supply type", value: "Complete assemblies and individual spare parts" },
      { label: "Manufacturing basis", value: "As per sample, drawing, old part and custom requirement" },
      { label: "Materials", value: "EN8, cast iron, mild steel as per component requirement" },
      { label: "Heat treatment", value: "Available as per component requirement" },
      { label: "Finish options", value: "Machined and painted finish where applicable" },
      { label: "Target buyers", value: "OEMs, exporters, dealers, farmers and replacement buyers" },
      { label: "Location focus", value: "Made in Punjab, India; export enquiries welcome worldwide" },
    ],
    features: [
      "Wide range of combine harvester parts",
      "Complete assemblies and individual parts",
      "Sample / drawing-based manufacturing",
      "Old / discontinued part manufacturing support",
      "EN8, CI and MS material options",
      "OEM / export and bulk supply focus",
    ],
    applications: [
      "Combine harvester gearbox systems",
      "Chain drive and belt drive systems",
      "Front wheel / reduction assemblies",
      "Shaft and housing assemblies",
      "Replacement and OEM spare part supply",
    ],
    materials: [
      "EN8, cast iron and mild steel as per component requirement",
      "Heat treatment available where applicable",
      "Machined and painted finish options",
      "Inspection before dispatch",
      "Gearbox / reduction assemblies tested before dispatch",
    ],
    customManufacturing:
      "DISHA GEARWORKS can manufacture combine harvester components as per sample, drawing, old part, discontinued part or custom requirement. Buyers can send product photos or samples for reverse engineering and quotation.",
    faqs: [
      { q: "What combine harvester parts do you manufacture?", a: "Gearbox parts, sprockets, pulleys, shafts, housings, bushes, sleeves, reduction assemblies, axles, speed changers and related parts." },
      { q: "Can you manufacture discontinued or old parts?", a: "Yes. Parts can be manufactured as per old sample, drawing or custom requirement." },
      { q: "Do you supply complete assemblies?", a: "Yes. Complete assemblies and individual spare parts can both be supplied." },
      { q: "Which buyers do you serve?", a: "OEMs, exporters, dealers, farmers and replacement market buyers." },
      { q: "Which materials are used?", a: "EN8, cast iron and mild steel are commonly used as per component requirement." },
    ],
    related: ["speed-changer", "5-speed-gdr-gearbox-assembly", "4-speed-gdr-gearbox-assembly", "sprockets", "pulleys", "shafts", "custom-cnc-components"],
    ctaText:
      "Need combine harvester spare parts or complete assemblies? Send your sample, drawing or product photo to DISHA GEARWORKS for quotation.",
  },
  {
    slug: "custom-cnc-components",
    title: "Custom CNC Components",
    heading: "Custom CNC Components for Agricultural Machinery and OEMs",
    description:
      "Custom CNC turned and VMC machined components for agriculture, automotive, industrial and OEM applications, with turning up to 350 mm diameter and 700 mm length.",
    image: "/images/products/custom-cnc-components.jpg",
    imageAlt:
      "Custom CNC turned and VMC machined component by DISHA GEARWORKS, Punjab India",
    metaTitle: "Custom CNC Components Manufacturer in Punjab India | DISHA GEARWORKS",
    metaDescription:
      "Custom CNC turned and VMC machined components up to 350 mm dia, EN8, CI, MS, SS and aluminium for OEM and bulk orders.",
    keywords: [
      "custom CNC components manufacturer",
      "CNC machining Punjab",
      "CNC turned components India",
      "VMC machining manufacturer",
      "OEM machined components India",
      "agricultural CNC parts",
    ],
    fullDescription: [
      "DISHA GEARWORKS manufactures custom CNC components for agricultural machinery, automotive, industrial and OEM applications. The company is ready to explore broader industries while keeping agriculture as a strong manufacturing base. This page is suited to OEMs, exporters and bulk buyers looking for CNC turned and VMC machined components from Punjab, India.",
      "CNC turning capacity provided is up to 350 mm diameter and 700 mm length. VMC milling capacity has been provided as part size approximately 750 mm x 800 mm length and 450 mm x 480 mm width. Materials machined include EN8, cast iron, mild steel, stainless steel and aluminium. Production can include prototype, small batch and bulk orders, with main focus on bulk production.",
      "Capabilities include threading, boring, keyway, milling, drilling, tapping and slotting. Customers can send drawings, samples or both. Reverse engineering is available for old or existing parts where drawings are not available. Surface finish options include machined and painted finish as per part requirement.",
      "Inspection tools include vernier, micrometer, bore gauge, height gauge and custom measuring gauges where required. Buyers can send drawings, samples, material, quantity and tolerance/fitment details for quotation.",
    ],
    specs: [
      { label: "Product type", value: "Custom CNC turned and VMC machined components" },
      { label: "CNC turning capacity", value: "Up to 350 mm diameter and 700 mm length" },
      { label: "VMC milling capacity", value: "Approx. 750 x 800 mm length and 450 x 480 mm width as provided" },
      { label: "Materials machined", value: "EN8, cast iron, mild steel, stainless steel, aluminium and others as per requirement" },
      { label: "Quantity range", value: "Prototype, small batch and bulk production; main focus on bulk" },
      { label: "Industries served", value: "Agriculture, automotive, industrial, OEM and other industries" },
      { label: "Capabilities", value: "Threading, boring, keyway, milling, drilling, tapping, slotting" },
      { label: "Reverse engineering", value: "Available" },
      { label: "Surface finish", value: "Machined and painted finish" },
    ],
    features: [
      "CNC turning and VMC machining",
      "Up to 350 mm diameter CNC turning",
      "Reverse engineering available",
      "Bulk production focus",
      "Multiple material machining capability",
      "Inspection with standard / custom gauges",
    ],
    applications: [
      "Agricultural machinery components",
      "OEM machined parts",
      "Automotive machined components",
      "Industrial components",
      "Custom replacement parts",
    ],
    materials: [
      "EN8, cast iron, mild steel, stainless steel, aluminium and other materials as per requirement",
      "Machined and painted finish options",
      "Threading, boring, keyway, milling, drilling, tapping and slotting operations",
      "Inspection before dispatch",
    ],
    customManufacturing:
      "Custom CNC components can be manufactured as per drawing, sample, CAD file, worn-out part or bulk order requirement. Buyers should share material, quantity, dimensions, tolerance/fitment details and finish requirement.",
    faqs: [
      { q: "What is your CNC turning capacity?", a: "The provided CNC turning capacity is up to 350 mm diameter and 700 mm length." },
      { q: "What is your VMC milling capacity?", a: "The provided VMC part size is approximately 750 x 800 mm length and 450 x 480 mm width." },
      { q: "Which materials can you machine?", a: "EN8, cast iron, mild steel, stainless steel, aluminium and other materials as per requirement." },
      { q: "Do you offer reverse engineering?", a: "Yes. Reverse engineering is available from samples or existing parts." },
      { q: "Do you handle bulk production?", a: "Yes. Prototype and small batch are possible, but the main focus can be bulk production." },
    ],
    related: ["shafts", "hubs", "flanges", "bearing-housings", "combine-harvester-components"],
    ctaText:
      "Send your drawing, sample, material and quantity requirement to request a custom CNC machining quote from DISHA GEARWORKS.",
  },
];

/** Look up a single product by its URL slug (used by /products/[slug]). */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Related products to cross-link from a detail page (internal linking / SEO). */
export function getRelatedProducts(slug: string, count = 3): Product[] {
  const current = getProductBySlug(slug);
  if (current?.related?.length) {
    const list = current.related
      .map((s) => getProductBySlug(s))
      .filter((p): p is Product => Boolean(p))
      .slice(0, count);
    if (list.length) return list;
  }
  // Fallback: the items that follow, wrapping around.
  const i = products.findIndex((p) => p.slug === slug);
  if (i === -1) return products.slice(0, count);
  return Array.from({ length: count }, (_, k) => products[(i + k + 1) % products.length]);
}

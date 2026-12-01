import type { CategorySlug } from "./categories";

/**
 * FORME product catalog.
 * All products, prices and specifications are fictional portfolio content.
 */

export type Availability = "in-stock" | "low-stock" | "made-to-order";

export type ProductImage = {
  src: string;
  alt: string;
  /** CSS object-position used when the image is cropped into a frame. */
  focus?: string;
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: CategorySlug;
  shortDescription: string;
  description: string[];
  material: string;
  dimensions: string;
  specifications: { label: string; value: string }[];
  availability: Availability;
  featured: boolean;
  isNew?: boolean;
  /** ISO date the piece joined the collection — used for "newest" sorting. */
  addedAt: string;
  images: ProductImage[];
};

export const availabilityLabel: Record<Availability, { label: string; detail: string }> = {
  "in-stock": { label: "In stock", detail: "Ready to ship in 3–5 business days." },
  "low-stock": { label: "Low stock", detail: "Only a few remain from the current production run." },
  "made-to-order": {
    label: "Made to order",
    detail: "Crafted for you in our partner workshop. Ships in 6–8 weeks.",
  },
};

const img = (slug: string, alt: string, focus?: string): ProductImage => ({
  src: `/images/products/${slug}.jpg`,
  alt,
  focus,
});

const detail = (slug: string, n: 1 | 2, alt: string): ProductImage => ({
  src: `/images/products/${slug}-detail-${n}.jpg`,
  alt,
});

export const products: Product[] = [
  {
    slug: "atelier-lounge-chair",
    name: "Atelier Lounge Chair",
    price: 2180,
    category: "furniture",
    shortDescription: "A low, sculptural lounge chair in steam-bent oak with a supple leather seat.",
    description: [
      "The Atelier Lounge Chair began as a single folded line: one continuous sweep of steam-bent oak that becomes both leg and armrest. The result is a chair that feels light in a room, yet holds the body with surprising generosity.",
      "Its cradled seat is upholstered in full-grain leather that softens and deepens in tone with use. Set it by a window, pair it with the Noma Side Table, and let it become the quiet centre of a reading corner.",
    ],
    material: "Steam-bent oak plywood, full-grain leather",
    dimensions: "W 31 × D 28 × H 29 in (79 × 72 × 74 cm)",
    specifications: [
      { label: "Seat height", value: "15 in (38 cm)" },
      { label: "Frame", value: "Oak plywood, natural oil finish" },
      { label: "Upholstery", value: "Full-grain leather, ivory" },
      { label: "Weight", value: "26 lb (12 kg)" },
      { label: "Assembly", value: "Delivered fully assembled" },
    ],
    availability: "in-stock",
    featured: true,
    addedAt: "2026-09-14",
    images: [
      img("atelier-lounge-chair", "Atelier Lounge Chair in light oak with an ivory leather seat, beside a potted palm.", "50% 62%"),
      detail("atelier-lounge-chair", 1, "Close view of the cradled ivory leather seat of the Atelier Lounge Chair."),
      detail("atelier-lounge-chair", 2, "Detail of the steam-bent oak base meeting the timber floor."),
    ],
  },
  {
    slug: "cove-lounge-sofa",
    name: "Cove Lounge Sofa",
    price: 4650,
    category: "furniture",
    shortDescription: "A deep, low-slung three-seater in burnished tan leather on slender steel legs.",
    description: [
      "Cove is our answer to the long evening. A deep seat, loose back cushions and arms set low enough to lean across, all finished in aniline leather that develops a rich patina over years of use.",
      "The frame is built from kiln-dried hardwood with sinuous springs, and rests on slim powder-coated legs that lift it visually from the floor.",
    ],
    material: "Aniline leather, kiln-dried hardwood, powder-coated steel",
    dimensions: "W 94 × D 38 × H 31 in (239 × 97 × 79 cm)",
    specifications: [
      { label: "Seat depth", value: "25 in (64 cm)" },
      { label: "Seat height", value: "17 in (43 cm)" },
      { label: "Cushions", value: "Feather-wrapped foam, removable" },
      { label: "Leather", value: "Aniline, cognac tan" },
      { label: "Weight", value: "128 lb (58 kg)" },
    ],
    availability: "made-to-order",
    featured: true,
    addedAt: "2026-06-02",
    images: [
      img("cove-lounge-sofa", "Cove Lounge Sofa in tan leather with a grey wool throw, next to a vase of dried pampas grass.", "62% 50%"),
      detail("cove-lounge-sofa", 1, "Loose tan leather back cushions on the Cove Lounge Sofa."),
      detail("cove-lounge-sofa", 2, "A grey wool throw draped over the arm of the Cove Lounge Sofa."),
    ],
  },
  {
    slug: "forma-dining-table",
    name: "Forma Dining Table",
    price: 3280,
    category: "furniture",
    shortDescription: "A solid oak dining table with tapered legs and a softly bevelled top. Seats six.",
    description: [
      "Forma is drawn with restraint: a solid oak top with a gently bevelled edge, carried on four tapered legs set slightly inward so every seat remains comfortable.",
      "Each table is finished by hand with a hard-wax oil that protects the timber while leaving it warm and tactile to the touch. Pair with the Terra Dining Chair for a complete setting.",
    ],
    material: "Solid white oak, hard-wax oil",
    dimensions: "W 79 × D 36 × H 29.5 in (200 × 92 × 75 cm)",
    specifications: [
      { label: "Seats", value: "6 comfortably" },
      { label: "Top thickness", value: "1.2 in (3 cm)" },
      { label: "Finish", value: "Natural hard-wax oil" },
      { label: "Weight", value: "121 lb (55 kg)" },
      { label: "Assembly", value: "Legs attach with concealed fixings" },
    ],
    availability: "made-to-order",
    featured: true,
    addedAt: "2026-03-20",
    images: [
      img("forma-dining-table", "Forma Dining Table in natural oak with matching chairs beneath a sculptural ring pendant.", "50% 78%"),
      detail("forma-dining-table", 1, "The Forma Dining Table and its tapered oak legs in a bright dining room."),
    ],
  },
  {
    slug: "terra-dining-chair",
    name: "Terra Dining Chair",
    price: 640,
    category: "furniture",
    shortDescription: "An upholstered dining chair with a curved back and solid ash legs.",
    description: [
      "Terra brings the comfort of a lounge chair to the dining table. Its wing-like back curves gently around the shoulders, while the seat is upholstered in a hard-wearing wool blend.",
      "Solid ash legs are left pale and natural, with a fine shadow line where they meet the upholstered shell.",
    ],
    material: "Wool-blend upholstery, solid ash",
    dimensions: "W 21 × D 23 × H 35 in (53 × 58 × 89 cm)",
    specifications: [
      { label: "Seat height", value: "18.5 in (47 cm)" },
      { label: "Upholstery", value: "Wool blend, warm grey" },
      { label: "Legs", value: "Solid ash, clear matte lacquer" },
      { label: "Weight", value: "15 lb (7 kg)" },
      { label: "Sold as", value: "Single chair" },
    ],
    availability: "in-stock",
    featured: false,
    addedAt: "2026-04-11",
    images: [
      img("terra-dining-chair", "Terra Dining Chair with a curved grey upholstered back and pale ash legs.", "50% 60%"),
      detail("terra-dining-chair", 1, "Curved back and seat of the Terra Dining Chair in grey wool."),
      detail("terra-dining-chair", 2, "Solid ash legs of the Terra Dining Chair."),
    ],
  },
  {
    slug: "noma-side-table",
    name: "Noma Side Table",
    price: 520,
    category: "furniture",
    shortDescription: "A cantilevered oak side table that slides over a sofa arm and stores your current reads.",
    description: [
      "Noma is part table, part bookshelf. Its cantilevered top slides over the arm of a sofa or the edge of a bed, while the open base holds magazines and the books you are halfway through.",
      "Made from solid oak with visible grain and splayed legs, it is a small piece with a strong architectural line.",
    ],
    material: "Solid oak, natural oil",
    dimensions: "W 20 × D 14 × H 24 in (51 × 36 × 61 cm)",
    specifications: [
      { label: "Top", value: "20 × 14 in (51 × 36 cm)" },
      { label: "Max load", value: "22 lb (10 kg)" },
      { label: "Finish", value: "Natural oil" },
      { label: "Weight", value: "17 lb (8 kg)" },
    ],
    availability: "in-stock",
    featured: true,
    isNew: true,
    addedAt: "2026-11-03",
    images: [
      img("noma-side-table", "Noma Side Table in oak with books on its lower shelf and a cup on top.", "45% 55%"),
      detail("noma-side-table", 1, "The cantilevered oak top and splayed legs of the Noma Side Table."),
      detail("noma-side-table", 2, "Books stored in the open base of the Noma Side Table."),
    ],
  },
  {
    slug: "haven-sideboard",
    name: "Haven Sideboard",
    price: 2960,
    category: "furniture",
    shortDescription: "A long, low sideboard in warm oak with natural cane door panels.",
    description: [
      "Haven pairs the precision of cabinetry with the texture of hand-woven cane. Four sliding doors conceal generous storage, while the open centre bay displays ceramics and records.",
      "The cane panels let air circulate and catch the light differently throughout the day, giving the piece a gentle, living surface.",
    ],
    material: "Oak veneer on solid oak frame, natural cane",
    dimensions: "W 71 × D 18 × H 30 in (180 × 46 × 76 cm)",
    specifications: [
      { label: "Storage", value: "4 compartments, adjustable shelves" },
      { label: "Doors", value: "Sliding, natural cane panels" },
      { label: "Finish", value: "Warm oak, matte lacquer" },
      { label: "Weight", value: "139 lb (63 kg)" },
    ],
    availability: "low-stock",
    featured: true,
    addedAt: "2026-07-18",
    images: [
      img("haven-sideboard", "Haven Sideboard in oak and cane beneath a round mirror, styled with plants and ceramics.", "48% 55%"),
      detail("haven-sideboard", 1, "The Haven Sideboard with its cane doors and open centre bay."),
      detail("haven-sideboard", 2, "Close view of the hand-woven cane door panels."),
    ],
  },
  {
    slug: "kilo-bedside-cabinet",
    name: "Kilo Bedside Shelf",
    price: 780,
    category: "furniture",
    shortDescription: "A soft-edged bedside shelf carved from solid elm, with two open compartments.",
    description: [
      "Kilo is shaped from solid elm with deeply radiused corners, so it feels as much carved as constructed. Two open compartments keep books and night-time essentials within reach.",
      "A hand-rubbed oil finish brings out the timber's flowing grain, which varies from piece to piece.",
    ],
    material: "Solid elm, hand-rubbed oil",
    dimensions: "W 18 × D 14 × H 22 in (46 × 36 × 56 cm)",
    specifications: [
      { label: "Compartments", value: "2 open shelves" },
      { label: "Finish", value: "Hand-rubbed natural oil" },
      { label: "Weight", value: "24 lb (11 kg)" },
      { label: "Note", value: "Grain and tone vary naturally" },
    ],
    availability: "in-stock",
    featured: false,
    addedAt: "2026-05-05",
    images: [
      img("kilo-bedside-cabinet", "Kilo Bedside Shelf in solid elm holding books, with a ceramic planter on top.", "50% 70%"),
      detail("kilo-bedside-cabinet", 1, "Books resting in the rounded elm compartments of the Kilo Bedside Shelf."),
      detail("kilo-bedside-cabinet", 2, "Top surface of the Kilo Bedside Shelf with small objects."),
    ],
  },
  {
    slug: "arc-floor-lamp",
    name: "Arc Floor Lamp",
    price: 1240,
    category: "lighting",
    shortDescription: "A sweeping brushed-steel arc that brings overhead light to any seat.",
    description: [
      "The Arc Floor Lamp reaches seven feet across a room on a single, unbroken curve, placing a pool of light over a dining table or lounge chair without a ceiling connection.",
      "Its spun steel shade directs light downward, while the weighted base anchors the long reach with calm stability.",
    ],
    material: "Brushed stainless steel, weighted base",
    dimensions: "Reach 71 in × H 79 in (180 × 200 cm)",
    specifications: [
      { label: "Shade diameter", value: "13 in (33 cm)" },
      { label: "Bulb", value: "E26, max 60W (LED recommended)" },
      { label: "Switch", value: "Foot dimmer" },
      { label: "Cable", value: "8 ft (2.5 m) fabric cord" },
    ],
    availability: "in-stock",
    featured: true,
    addedAt: "2026-02-08",
    images: [
      img("arc-floor-lamp", "Arc Floor Lamp curving over a small round table in a bright white room.", "45% 40%"),
      detail("arc-floor-lamp", 1, "The brushed steel shade of the Arc Floor Lamp."),
    ],
  },
  {
    slug: "solis-pendant",
    name: "Solis Pendant",
    price: 460,
    category: "lighting",
    shortDescription: "A wide, softly flared pendant that casts an even pool of light over the table.",
    description: [
      "Solis is a study in proportion: a wide, shallow shade with a softly turned rim that throws a generous, glare-free light across a dining or kitchen table.",
      "Spun from aluminium and finished in a satin powder coat, it reads as a single calm form against the ceiling.",
    ],
    material: "Spun aluminium, satin powder coat",
    dimensions: "Ø 16 × H 7 in (40 × 18 cm)",
    specifications: [
      { label: "Finish", value: "Satin chalk white" },
      { label: "Bulb", value: "E26, max 60W (LED recommended)" },
      { label: "Suspension", value: "Adjustable, up to 79 in (200 cm)" },
      { label: "Installation", value: "Hardwired — qualified electrician" },
    ],
    availability: "in-stock",
    featured: false,
    addedAt: "2026-08-22",
    images: [
      img("solis-pendant", "Solis Pendant in chalk white hanging above a dining table with glassware and a plant.", "40% 40%"),
      detail("solis-pendant", 1, "The softly flared chalk-white shade of the Solis Pendant, lit from within."),
    ],
  },
  {
    slug: "trio-table-lamp",
    name: "Trio Table Lamp",
    price: 390,
    category: "lighting",
    shortDescription: "A tripod table lamp in solid ash with a warm linen drum shade.",
    description: [
      "Trio balances on three slender ash legs that meet beneath a natural linen drum. Switched on, the shade glows like a lantern, softening the edges of a room in the evening.",
      "A brushed brass fitting joins timber and textile with a small, precise detail.",
    ],
    material: "Solid ash, natural linen, brushed brass",
    dimensions: "Ø 14 × H 22 in (36 × 56 cm)",
    specifications: [
      { label: "Shade", value: "Natural linen drum" },
      { label: "Bulb", value: "E26, max 40W (LED recommended)" },
      { label: "Switch", value: "In-line cord switch" },
      { label: "Cable", value: "6.5 ft (2 m) fabric cord" },
    ],
    availability: "in-stock",
    featured: false,
    isNew: true,
    addedAt: "2026-10-27",
    images: [
      img("trio-table-lamp", "Trio Table Lamp glowing warmly beside a small planter against a dark blue wall.", "64% 50%"),
      detail("trio-table-lamp", 1, "The glowing linen drum shade of the Trio Table Lamp."),
      detail("trio-table-lamp", 2, "The ash tripod base and brass fitting of the Trio Table Lamp."),
    ],
  },
  {
    slug: "aurum-pendant-cluster",
    name: "Aurum Cluster Pendant",
    price: 1380,
    category: "lighting",
    shortDescription: "Five spun-brass domes suspended at staggered heights for a warm, golden glow.",
    description: [
      "Aurum gathers five spun-brass domes into a single composition, each hung at a different height to create a cascade of warm reflected light.",
      "Over time the brushed brass develops a soft, natural patina. Ideal above a dining table, in a stairwell or a double-height space.",
    ],
    material: "Spun brass, brushed finish",
    dimensions: "Canopy Ø 18 in · drop adjustable to 79 in (200 cm)",
    specifications: [
      { label: "Shades", value: "5 × brass domes, Ø 7–10 in" },
      { label: "Bulbs", value: "5 × E12, max 25W each (LED)" },
      { label: "Finish", value: "Brushed brass, unlacquered" },
      { label: "Installation", value: "Hardwired — qualified electrician" },
    ],
    availability: "low-stock",
    featured: true,
    addedAt: "2026-09-30",
    images: [
      img("aurum-pendant-cluster", "Aurum Cluster Pendant: five spun-brass domes hanging at staggered heights.", "45% 45%"),
      detail("aurum-pendant-cluster", 1, "Close view of brushed brass domes in the Aurum Cluster Pendant."),
      detail("aurum-pendant-cluster", 2, "Lower brass shades of the Aurum Cluster Pendant catching the light."),
    ],
  },
  {
    slug: "studio-ceramic-vase",
    name: "Studio Ceramic Vase",
    price: 240,
    category: "objects-decor",
    shortDescription: "A full-bodied stoneware vase in a chalky matte glaze, thrown by hand.",
    description: [
      "Thrown on the wheel by a small ceramics studio, each Studio Vase has a rounded shoulder and narrow mouth inspired by traditional storage jars.",
      "The matte bone glaze is applied by hand, so subtle variations in tone and texture make every piece individual. Beautiful empty, or holding a single branch.",
    ],
    material: "Stoneware, matte bone glaze",
    dimensions: "Ø 9 × H 12 in (23 × 30 cm)",
    specifications: [
      { label: "Glaze", value: "Matte bone, watertight interior" },
      { label: "Made", value: "Hand-thrown, small batch" },
      { label: "Care", value: "Hand wash only" },
      { label: "Weight", value: "5.5 lb (2.5 kg)" },
    ],
    availability: "in-stock",
    featured: true,
    addedAt: "2026-10-05",
    images: [
      img("studio-ceramic-vase", "Studio Ceramic Vase in matte bone stoneware on a red marble plinth.", "40% 70%"),
      detail("studio-ceramic-vase", 1, "The rounded shoulder and matte glaze of the Studio Ceramic Vase."),
      detail("studio-ceramic-vase", 2, "Base of the Studio Ceramic Vase resting on veined marble."),
    ],
  },
  {
    slug: "dune-vessel-set",
    name: "Dune Vessel Set",
    price: 180,
    category: "objects-decor",
    shortDescription: "Four nesting stoneware vessels in speckled sand and soft white glazes.",
    description: [
      "Dune is a set of four vessels in graduating sizes, half-dipped in glaze to reveal the raw, speckled clay beneath. Use them for small plants, utensils, or simply grouped on a shelf.",
      "The unglazed bands are left raw so the natural colour of the clay remains part of the design.",
    ],
    material: "Speckled stoneware, partial glaze",
    dimensions: "Largest Ø 5 × H 5.5 in (13 × 14 cm)",
    specifications: [
      { label: "Set of", value: "4 nesting vessels" },
      { label: "Glaze", value: "Speckled sand and soft white" },
      { label: "Care", value: "Dishwasher safe" },
    ],
    availability: "in-stock",
    featured: false,
    addedAt: "2026-01-16",
    images: [
      img("dune-vessel-set", "Dune Vessel Set: four speckled stoneware vessels grouped on a white surface.", "40% 55%"),
      detail("dune-vessel-set", 1, "The speckled clay and raw base band of the largest Dune vessel."),
      detail("dune-vessel-set", 2, "Smaller Dune vessels nested together."),
    ],
  },
  {
    slug: "orbit-wall-mirror",
    name: "Orbit Wall Mirror",
    price: 560,
    category: "objects-decor",
    shortDescription: "A round mirror framed in a deep ring of solid oak.",
    description: [
      "Orbit frames a round mirror in a deep band of solid oak, giving it a sculptural, porthole-like presence on the wall.",
      "Hang it above a dresser or console to open up a room and bring warmth to the light it reflects.",
    ],
    material: "Solid oak frame, silvered glass",
    dimensions: "Ø 24 × D 2.5 in (61 × 6 cm)",
    specifications: [
      { label: "Glass", value: "Silvered, 4 mm" },
      { label: "Frame", value: "Solid oak, natural oil" },
      { label: "Hanging", value: "Concealed wall cleat included" },
      { label: "Weight", value: "15 lb (7 kg)" },
    ],
    availability: "in-stock",
    featured: false,
    addedAt: "2026-06-24",
    images: [
      img("orbit-wall-mirror", "Orbit Wall Mirror with an oak frame hanging above a white dresser beside a bed.", "52% 30%"),
      detail("orbit-wall-mirror", 1, "The deep oak frame of the round Orbit Wall Mirror."),
    ],
  },
  {
    slug: "petal-bud-vases",
    name: "Petal Bud Vase Pair",
    price: 120,
    category: "objects-decor",
    shortDescription: "Two slender porcelain bud vases on a soft-edged oak tray.",
    description: [
      "Petal is a pair of slim, matte porcelain bud vases designed for a single stem each, presented on an organically shaped oak tray.",
      "A small gesture for a dining table or windowsill, made to celebrate seasonal branches and blooms.",
    ],
    material: "Matte porcelain, solid oak tray",
    dimensions: "Vases H 9 in (23 cm) · tray W 12 in (30 cm)",
    specifications: [
      { label: "Set of", value: "2 vases + oak tray" },
      { label: "Finish", value: "Matte white porcelain" },
      { label: "Care", value: "Hand wash only" },
    ],
    availability: "in-stock",
    featured: false,
    isNew: true,
    addedAt: "2026-11-12",
    images: [
      img("petal-bud-vases", "Petal Bud Vase Pair holding blossom branches on an oak tray.", "52% 55%"),
      detail("petal-bud-vases", 1, "Two matte white porcelain Petal vases with blossom stems."),
      detail("petal-bud-vases", 2, "Detail of pale pink blossom in a Petal bud vase."),
    ],
  },
  {
    slug: "soft-form-cushion",
    name: "Soft Form Cushion",
    price: 145,
    category: "textiles",
    shortDescription: "A plump linen-cotton cushion with a feather insert, in natural white.",
    description: [
      "Soft Form is cut generously and filled with a feather-and-down insert, so it holds its shape while yielding comfortably.",
      "The linen-cotton cover is garment-washed for a relaxed hand, and closes with a concealed zip.",
    ],
    material: "Linen-cotton cover, feather and down insert",
    dimensions: "20 × 20 in (50 × 50 cm)",
    specifications: [
      { label: "Cover", value: "55% linen, 45% cotton" },
      { label: "Insert", value: "Feather and down, included" },
      { label: "Closure", value: "Concealed zip" },
      { label: "Care", value: "Cover machine washable at 30°C" },
    ],
    availability: "in-stock",
    featured: false,
    addedAt: "2026-02-27",
    images: [
      img("soft-form-cushion", "Soft Form Cushion in natural white resting on a grey sofa with a knitted throw.", "50% 55%"),
      detail("soft-form-cushion", 1, "The Soft Form Cushion's garment-washed linen-cotton cover."),
      detail("soft-form-cushion", 2, "A chunky knit throw beside the Soft Form Cushion."),
    ],
  },
  {
    slug: "marlow-linen-bedding",
    name: "Marlow Linen Bedding Set",
    price: 420,
    category: "textiles",
    shortDescription: "A stonewashed linen duvet cover and pillowcases in a terracotta stripe.",
    description: [
      "Marlow is woven from European flax and stonewashed for a soft, lived-in feel from the very first night. The wide terracotta stripe is yarn-dyed, so it stays rich wash after wash.",
      "Linen regulates temperature naturally, keeping you cool in summer and comfortably warm in winter.",
    ],
    material: "100% European flax linen, stonewashed",
    dimensions: "Queen duvet 90 × 92 in · pillowcases 20 × 30 in",
    specifications: [
      { label: "Set includes", value: "1 duvet cover, 2 pillowcases" },
      { label: "Size", value: "Queen (King available on request)" },
      { label: "Closure", value: "Coconut-shell buttons" },
      { label: "Care", value: "Machine wash at 40°C, tumble dry low" },
    ],
    availability: "in-stock",
    featured: true,
    addedAt: "2026-08-09",
    images: [
      img("marlow-linen-bedding", "Marlow Linen Bedding Set in terracotta and white stripes with a rust cushion.", "45% 60%"),
      detail("marlow-linen-bedding", 1, "Striped Marlow linen pillowcases with a rust velvet cushion."),
      detail("marlow-linen-bedding", 2, "The soft folds of the Marlow stonewashed linen duvet cover."),
    ],
  },
  {
    slug: "atlas-wool-rug",
    name: "Atlas Heritage Rug",
    price: 1850,
    category: "textiles",
    shortDescription: "A hand-knotted wool and silk rug with a softly faded heritage pattern.",
    description: [
      "Atlas reinterprets a classic border pattern in a muted palette of sand, stone and dusk blue. Hand-knotted in a wool and silk blend, it has a gentle sheen that shifts as you move around it.",
      "Fringed ends and an antique wash give the rug the relaxed character of a piece that has been loved for years.",
    ],
    material: "Hand-knotted wool and silk blend",
    dimensions: "6 × 9 ft (183 × 274 cm)",
    specifications: [
      { label: "Pile height", value: "0.3 in (8 mm)" },
      { label: "Construction", value: "Hand-knotted, antique wash" },
      { label: "Other sizes", value: "8 × 10 ft on request" },
      { label: "Care", value: "Professional clean only" },
    ],
    availability: "made-to-order",
    featured: false,
    addedAt: "2026-04-29",
    images: [
      img("atlas-wool-rug", "Atlas Heritage Rug partially rolled, showing its faded sand and blue pattern and fringed edge.", "50% 45%"),
      detail("atlas-wool-rug", 1, "The rolled Atlas Heritage Rug revealing its border pattern."),
      detail("atlas-wool-rug", 2, "The fringed edge and faded border of the Atlas Heritage Rug."),
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((product) => product.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

/** Same-category pieces first, then complementary pieces from other categories. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (candidate) => candidate.category === product.category && candidate.slug !== product.slug,
  );
  const others = products.filter(
    (candidate) => candidate.category !== product.category && candidate.featured,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

/**
 * Central brand + site configuration for FORME.
 * FORME is a fictional brand created as a portfolio concept.
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  // Provided automatically by Vercel at build and runtime.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "FORME",
  descriptor: "Objects for Living",
  title: "FORME — Objects for Living",
  description:
    "Contemporary furniture, lighting and objects shaped by architecture, natural materials and quiet proportion. A fictional premium design store concept.",
  url: resolveSiteUrl(),
  locale: "en_US",
  currency: "USD",
  freeDeliveryThreshold: 1500,
  standardDelivery: 95,
  maxQuantity: 10,
  contact: {
    email: "studio@forme.example",
    phone: "+1 (555) 014-2207",
    addressLines: ["48 Mercer Street, Studio 3", "New York, NY 10013"],
    hours: [
      { days: "Tuesday – Saturday", time: "10:00 – 18:00" },
      { days: "Sunday", time: "12:00 – 17:00" },
    ],
  },
  credit: {
    label: "Website concept crafted by CallMeSteph.",
    name: "CallMeSteph",
    url: "https://portfolio-sable-phi-54.vercel.app/",
    repository: "https://github.com/CallMeSteph/forme-store",
  },
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Shop all", href: "/shop" },
  { label: "Furniture", href: "/collections/furniture" },
  { label: "Lighting", href: "/collections/lighting" },
  { label: "Objects", href: "/collections/objects-decor" },
  { label: "Textiles", href: "/collections/textiles" },
  { label: "About", href: "/about" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Shop",
    items: [
      { label: "All pieces", href: "/shop" },
      { label: "Furniture", href: "/collections/furniture" },
      { label: "Lighting", href: "/collections/lighting" },
      { label: "Objects & Decor", href: "/collections/objects-decor" },
      { label: "Textiles", href: "/collections/textiles" },
    ],
  },
  {
    title: "Studio",
    items: [
      { label: "Our story", href: "/about" },
      { label: "Materials", href: "/about#materials" },
      { label: "Visit the studio", href: "/contact" },
    ],
  },
  {
    title: "Client care",
    items: [
      { label: "Contact us", href: "/contact#enquiry" },
      { label: "Delivery & returns", href: "/contact#delivery" },
      { label: "Your bag", href: "/cart" },
    ],
  },
];

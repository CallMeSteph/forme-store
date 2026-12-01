export type CategorySlug = "furniture" | "lighting" | "objects-decor" | "textiles";

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: { src: string; alt: string };
};

export const categories: Category[] = [
  {
    slug: "furniture",
    name: "Furniture",
    shortName: "Furniture",
    tagline: "Seating, tables and storage built to be lived with.",
    description:
      "Solid timbers, honest joinery and generous proportions. Our furniture is designed around the way rooms are actually used — and made to soften, not wear out, over decades.",
    image: {
      src: "/images/editorial/collection-furniture.jpg",
      alt: "A calm living room with a cream bouclé armchair, linen sofa and round timber coffee table.",
    },
  },
  {
    slug: "lighting",
    name: "Lighting",
    shortName: "Lighting",
    tagline: "Light as material: warm, diffused and deliberate.",
    description:
      "Floor, table and pendant lights that shape atmosphere as much as they illuminate. Spun metals, natural linen and stone, chosen for the way they hold and soften light.",
    image: {
      src: "/images/editorial/collection-lighting.jpg",
      alt: "A slim brass floor lamp arching over an ochre armchair beside a dark timber door.",
    },
  },
  {
    slug: "objects-decor",
    name: "Objects & Decor",
    shortName: "Objects",
    tagline: "Hand-finished ceramics, mirrors and quiet companions.",
    description:
      "Small things with presence. Stoneware vessels, timber-framed mirrors and sculptural pieces that bring texture and rhythm to a shelf, a table, a wall.",
    image: {
      src: "/images/editorial/collection-objects.jpg",
      alt: "A low white sideboard styled with ceramics, dried grasses and an arrangement of framed prints.",
    },
  },
  {
    slug: "textiles",
    name: "Textiles",
    shortName: "Textiles",
    tagline: "Linen, wool and the comfort of natural fibre.",
    description:
      "Stonewashed linens, hand-knotted rugs and cushions in a palette drawn from clay, sand and stone. Textiles that layer softly and grow better with every wash.",
    image: {
      src: "/images/editorial/collection-textiles.jpg",
      alt: "A softly made bed with white linen, textured cushions and a glowing bedside lamp.",
    },
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function isCategorySlug(value: string | null | undefined): value is CategorySlug {
  return !!value && categories.some((category) => category.slug === value);
}

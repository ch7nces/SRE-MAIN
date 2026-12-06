export type Series = "Terracotta" | "White";

export interface JaliDesign {
  slug: string;
  name: string;
  series: Series;
  /** Real photographs only. Empty until the business supplies a photo for this design. */
  images: { src: string; alt: string }[];
}

/** The 19 design names from the business brief. No per-design photos supplied yet. */
const NAMES = [
  "Zebra", "Swastik", "Four Petal", "Amber", "Opel", "Slice", "Topaz", "Cube", "White Petal",
  "White Amber", "Leaf", "W", "Circle", "Pearl", "Lotus", "Square", "Diamond", "Zebra 2", "Camp",
] as const;

const slugify = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const JALI_DESIGNS: JaliDesign[] = NAMES.map((name) => ({
  slug: slugify(name),
  name,
  series: name.startsWith("White") ? "White" : "Terracotta",
  images: [],
}));

export const JALI_APPLICATIONS = [
  "Balcony screens",
  "Exterior elevations",
  "Interior partitions",
  "Boundary walls",
  "Decorative facades",
  "Ventilation screens",
];

export function getDesign(slug: string) {
  return JALI_DESIGNS.find((d) => d.slug === slug);
}

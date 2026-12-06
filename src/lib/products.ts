import { aacBlocks as aac } from "@/lib/images";
import { terracottaJaliStock as jali } from "@/lib/images";
import { claddingBricks as cladding } from "@/lib/images";
import { redBricks as red } from "@/lib/images";
import { flyAshBricks as flyash } from "@/lib/images";
import { coverBlocks as cover } from "@/lib/images";
import { roofingTilesKavelu as kavelu } from "@/lib/images";
import { aggregates as aggregates } from "@/lib/images";
import { constructionAdhesives as adhesive } from "@/lib/images";
import { commercialJaliFacade as jaliFacade } from "@/lib/images";
import { heroFacade as hero } from "@/lib/images";

export type Category = "Blocks & Bricks" | "Architectural" | "Landscaping" | "Roofing" | "Site Essentials";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  short: string;
  description: string;
  applications: string[];
  images: { src: string; alt: string }[];
  /** Availability wording shown on the card and page. Never a stock guarantee. */
  availability: string;
  /** Uncertain stock: shown with a "subject to confirmation" badge. */
  confirmAvailability?: boolean;
  /** Only verified variants from the business brief. */
  variants?: { label: string; note?: string }[];
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "aac-blocks",
    name: "AAC Blocks",
    category: "Blocks & Bricks",
    short: "Lightweight blocks for faster, cleaner masonry work.",
    description:
      "Autoclaved aerated concrete blocks are a popular choice for modern walling. Their light weight makes handling easier on site, and their even size supports neat, quick masonry for homes and commercial buildings.",
    applications: ["Internal and external walls", "Residential buildings", "Commercial and multi-storey projects", "Partition walls"],
    images: [{ src: aac.url, alt: "Stacked AAC blocks at a construction materials yard" }],
    availability: "Available — sizes on request",
    variants: [{ label: "4-inch AAC Blocks" }, { label: "6-inch AAC Blocks" }, { label: "8-inch AAC Blocks" }],
    features: ["Light to handle and lift on site", "Even block size for neat masonry", "Suits homes and commercial buildings", "Choose thickness to match your wall"],
  },
  {
    slug: "terracotta-jali",
    name: "Terracotta Jali",
    category: "Architectural",
    short: "Natural ventilation with beautiful light and shadow.",
    description:
      "Terracotta jali blocks bring natural ventilation, soft daylight and a timeless architectural character to any elevation. Available in ready stock at our yard — come and see the patterns in person.",
    applications: ["Front elevations", "Screen walls and partitions", "Staircase and balcony screens", "Boundary wall accents"],
    images: [
      { src: jali.url, alt: "Ready stock of terracotta jali blocks at Shrii Ram Enterprisesz" },
      { src: jaliFacade.url, alt: "Terracotta jali screen on a building facade" },
    ],
    availability: "Ready stock at our display yard — designs vary",
    features: ["Natural ventilation and daylight", "Distinctive light-and-shadow patterns", "Warm, natural terracotta finish", "19 designs to explore in Terracotta Studio"],
  },
  {
    slug: "cladding-bricks",
    name: "Cladding Bricks",
    category: "Architectural",
    short: "Exposed-brick character for modern elevations.",
    description:
      "Cladding bricks give walls the warm, crafted look of exposed brickwork. Ideal for feature walls, facades and interiors that need a refined natural finish.",
    applications: ["Exterior facades", "Interior feature walls", "Columns and pillars", "Commercial frontages"],
    images: [
      { src: cladding.url, alt: "Wall finished with terracotta cladding bricks" },
      { src: hero.url, alt: "Residence facade with brick cladding and jali" },
    ],
    availability: "Available — colours and patterns on request",
    features: ["Exposed-brick look without full brick walls", "Suits exteriors and interior feature walls", "Warm, natural finish"],
  },
  {
    slug: "paver-blocks",
    name: "Paver Blocks",
    category: "Landscaping",
    short: "Durable, colourful paving for every outdoor surface.",
    description:
      "Interlocking paver blocks create strong, attractive outdoor surfaces. Mix colours and patterns to define driveways, walkways and courtyards.",
    applications: ["Driveways and parking", "Walkways and footpaths", "Courtyards and gardens", "Society and campus roads"],
    images: [
      { src: "/images/products/paver-blocks/paver-blocks-hexagon-footpath.jpg", alt: "Grey and white hexagon paver blocks laid in bands on a shopfront footpath" },
      { src: "/images/products/paver-blocks/paver-blocks-cobble-pathway.jpg", alt: "Grey cobble-style paver blocks on a long garden pathway" },
      { src: "/images/products/paver-blocks/paver-blocks-stone-finish-courtyard.jpg", alt: "Light stone-finish paver slabs with black pebble strips in a home courtyard" },
      { src: "/images/products/paver-blocks/paver-blocks-textured-driveway.jpg", alt: "Textured light grey paver tiles with pebble bands in a house driveway" },
      { src: "/images/products/paver-blocks/paver-blocks-dark-parking-area.jpg", alt: "Dark grey rectangular paver blocks with white accents in a parking area" },
      { src: "/images/products/paver-blocks/paver-blocks-cobble-site-laying.jpg", alt: "Cobble paver blocks being laid at a residential site" },
    ],
    availability: "Available — patterns and thickness on request",
    features: ["Interlocking, durable outdoor surfaces", "Multiple shapes and colour combinations", "Suits driveways, walkways and parking"],
  },
  {
    slug: "red-bricks",
    name: "Red Bricks",
    category: "Blocks & Bricks",
    short: "Trusted clay bricks for strong, lasting walls.",
    description:
      "Classic red clay bricks remain a dependable choice for load-bearing and boundary walls across residential and commercial construction.",
    applications: ["Load-bearing walls", "Boundary walls", "Residential construction", "Foundations and plinths"],
    images: [{ src: red.url, alt: "Stack of red clay bricks" }],
    availability: "Availability subject to confirmation",
    confirmAvailability: true,
    features: ["Classic clay brick for strong walls", "Trusted for load-bearing and boundary work"],
  },
  {
    slug: "fly-ash-bricks",
    name: "Fly Ash Bricks",
    category: "Blocks & Bricks",
    short: "Uniform, eco-conscious bricks for everyday building.",
    description:
      "Fly ash bricks offer a uniform size and smooth finish, making them a practical, eco-conscious option for walls in all kinds of projects.",
    applications: ["Walls and partitions", "Residential buildings", "Industrial sheds", "Boundary walls"],
    images: [{ src: flyash.url, alt: "Grey fly ash bricks stacked on pallets" }],
    availability: "Available — confirm current stock with us",
    features: ["Uniform size and smooth finish", "Eco-conscious walling option"],
  },
  {
    slug: "cover-blocks",
    name: "Cover Blocks",
    category: "Site Essentials",
    short: "Keep reinforcement correctly spaced for concrete work.",
    description:
      "Cover blocks hold steel reinforcement at the right distance from the formwork so concrete covers the steel properly in slabs, beams and columns.",
    applications: ["Roof slabs", "Beams and columns", "Footings", "RCC work of all sizes"],
    images: [{ src: cover.url, alt: "Concrete cover blocks placed on steel reinforcement" }],
    availability: "Available — sizes and types on request",
    features: ["Keeps reinforcement correctly spaced", "Used across slabs, beams and columns"],
  },
  {
    slug: "roofing-tiles",
    name: "Roofing Tiles (Kavelu)",
    category: "Roofing",
    short: "Traditional clay roofing with natural cooling.",
    description:
      "Kavelu clay roofing tiles bring a traditional look and natural comfort to sloped roofs, verandas and farmhouses.",
    applications: ["Sloped roofs", "Farmhouses and resorts", "Verandas and gazebos", "Heritage-style homes"],
    images: [{ src: kavelu.url, alt: "Terracotta kavelu roofing tiles on a sloped roof" }],
    availability: "Available — confirm current stock with us",
    features: ["Traditional clay roofing look", "Suits sloped roofs, verandas and farmhouses"],
  },
  {
    slug: "aggregates",
    name: "Aggregates",
    category: "Site Essentials",
    short: "Crushed stone and sand for concrete and base work.",
    description:
      "Construction aggregates for concrete, plaster and base layers — supplied for both small home projects and bulk site requirements.",
    applications: ["Concrete mixes", "Road and paver base", "Plaster and masonry", "Foundation work"],
    images: [{ src: aggregates.url, alt: "Piles of crushed stone aggregates and sand" }],
    availability: "Available — material types on request",
    features: ["For concrete, plaster and base layers", "Small and bulk quantities"],
  },
  {
    slug: "construction-adhesives",
    name: "Construction Adhesives",
    category: "Site Essentials",
    short: "Block and tile adhesives for neat, strong bonding.",
    description:
      "Adhesives for fixing blocks, tiles and cladding, helping your team achieve cleaner joints and dependable bonding.",
    applications: ["AAC block jointing", "Tile fixing", "Cladding installation", "Repair work"],
    images: [{ src: adhesive.url, alt: "Trowel applying construction adhesive" }],
    availability: "Available — product types on request",
    features: ["For blocks, tiles and cladding", "Cleaner joints and dependable bonding"],
  },
];

export const CATEGORIES: Category[] = ["Blocks & Bricks", "Architectural", "Landscaping", "Roofing", "Site Essentials"];

/** Old URLs that must keep working. */
export const LEGACY_SLUGS: Record<string, string> = { "roofing-tiles-kavelu": "roofing-tiles" };

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

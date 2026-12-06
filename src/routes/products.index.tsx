import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { aggregates as hero } from "@/lib/images";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { QuickActions } from "@/components/site/Sections";
import { FinalCta } from "@/components/site/FinalCta";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — AAC Blocks, Jali, Bricks, Pavers | SHRII RAM ENTERPRISESZ" },
      { name: "description", content: "Browse AAC blocks, terracotta jali, cladding bricks, paver blocks, red bricks, fly ash bricks, cover blocks, kavelu, aggregates and adhesives in Indore." },
      { property: "og:title", content: "Construction Materials Catalogue — SHRII RAM ENTERPRISESZ" },
      { property: "og:description", content: "Ten categories of construction materials in Rau, Indore. Request the latest price." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/products" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: Products,
});

function Products() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const list = useMemo(() => PRODUCTS.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (p.name + p.short + p.description).toLowerCase().includes(q.trim().toLowerCase())), [q, cat]);
  return (
    <>
      <PageHero eyebrow="Product catalogue" title="Materials for every stage of your build." intro="Explore our range. Prices change with market rates and quantity — tap any product to request the latest price on WhatsApp." image={hero.url} />
      <section className="py-16 md:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {["All", ...CATEGORIES].map((c) => (
                <button key={c} onClick={() => setCat(c)} className={cn("border px-4 py-2 text-sm font-semibold transition", c === cat ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground")}>{c}</button>
              ))}
            </div>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search products</span>
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="w-full border border-input bg-card py-3 pl-11 pr-4 outline-hidden focus:border-primary" />
            </label>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <ProductCard key={p.slug} product={p} index={PRODUCTS.indexOf(p)} />)}
          </div>
          {list.length === 0 && <p className="py-16 text-center text-muted-foreground">No products match your search. Try another word or ask us on WhatsApp.</p>}
          <div className="mt-16"><QuickActions /></div>
        </div>
      </section>
      <FinalCta />
    </>
  );
}

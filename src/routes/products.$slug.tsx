import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowRight, Check, Info, Phone, Plus } from "lucide-react";
import { useState } from "react";
import { getProduct, LEGACY_SLUGS, PRODUCTS, type Product } from "@/lib/products";
import { SITE } from "@/lib/site";
import { ProductCard } from "@/components/site/ProductCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { WaEnquiryButton } from "@/components/site/WaEnquiryButton";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const legacy = LEGACY_SLUGS[params.slug];
    if (legacy) throw redirect({ to: "/products/$slug", params: { slug: legacy }, statusCode: 301 });
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Product not found | SHRII RAM ENTERPRISESZ" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.product;
    const title = `${p.name} in Indore | SHRII RAM ENTERPRISESZ, Rau`;
    const description = `${p.short} Buy ${p.name.toLowerCase()} wholesale or retail from SHRII RAM ENTERPRISESZ, A.B. Road, Rau, Indore. Request the best price on WhatsApp.`;
    const first = p.images[0];
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { property: "og:url", content: `/products/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/products/${params.slug}` }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify({
          "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "/" },
            { "@type": "ListItem", position: 2, name: "Products", item: "/products" },
            { "@type": "ListItem", position: 3, name: p.name, item: `/products/${params.slug}` },
          ] }) },
        { type: "application/ld+json", children: JSON.stringify({
          "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, category: p.category,
          ...(first ? { image: first.src } : {}), brand: { "@type": "Brand", name: SITE.name },
        }) },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-site py-40 text-center">
      <h1 className="text-3xl font-bold">Product not found</h1>
      <Link to="/products" className="mt-6 inline-block font-semibold text-primary">Back to all products</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="container-site py-40 text-center"><h1 className="text-2xl font-bold">This product didn't load.</h1><Link to="/products" className="mt-6 inline-block text-primary">Back to products</Link></div>
  ),
  component: ProductPage,
});

function productFaqs(p: Product) {
  return [
    { q: `What is the price of ${p.name.toLowerCase()}?`, a: `Prices change with market rates, quantity and delivery location, so we share the latest price on request. Send us a WhatsApp message or fill in the quotation form below.` },
    { q: `Are ${p.name.toLowerCase()} available in stock?`, a: p.confirmAvailability ? `Availability of ${p.name.toLowerCase()} is subject to confirmation. Please check with us before planning your order.` : `Stock changes from time to time. Please confirm current availability with us before placing an order.` },
    { q: "Where can I find specifications?", a: "Contact us for specifications. We share the details of the exact material available at the time of your enquiry." },
    { q: "Can I see the material before buying?", a: `Yes. Visit our display yard at ${SITE.fullAddress}. Message us on WhatsApp to schedule your visit.` },
  ];
}

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const [variant, setVariant] = useState<string | undefined>(p.variants?.[0]?.label);
  const [faq, setFaq] = useState<number | null>(0);
  const img = p.images[active] ?? p.images[0];
  const hero = p.images[0];
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).concat(PRODUCTS.filter((x) => x.slug !== p.slug && x.category !== p.category)).slice(0, 3);
  const faqs = productFaqs(p);
  return (
    <>
      <section className="relative flex min-h-[420px] items-end overflow-hidden bg-ink pt-[72px] md:min-h-[520px]">
        {hero && <img src={hero.src} alt={hero.alt} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-60" />}
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-transparent" />
        <div className="container-site relative pb-12 pt-16 text-ink-foreground">
          <p className="eyebrow text-gold">{p.category}</p>
          <h1 className="mt-4 text-4xl font-bold uppercase md:text-6xl">{p.name} <span className="block text-2xl font-semibold normal-case text-sandstone md:text-3xl">in Rau, Indore</span></h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">{p.short}</p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Products", to: "/products" }, { label: p.name }]} />
          <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_1fr]">
            <div className="min-w-0">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                {img && <img key={img.src} src={img.src} alt={img.alt} className="h-full w-full animate-in fade-in object-cover duration-500" />}
              </div>
              {p.images.length > 1 && (
                <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                  {p.images.map((im, i) => (
                    <button key={im.src} onClick={() => setActive(i)} aria-label={`Show image ${i + 1}`} className={cn("size-20 shrink-0 overflow-hidden border-2", i === active ? "border-primary" : "border-transparent opacity-70")}>
                      <img src={im.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Reveal>
              <span className={cn("inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider", p.confirmAvailability ? "bg-gold/20 text-foreground" : "bg-secondary text-foreground")}>
                <Info className="size-3.5" /> {p.availability}
              </span>
              <h2 className="mt-5 text-2xl font-bold">About {p.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.description}</p>

              {p.variants && (
                <div className="mt-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider">Choose thickness</h3>
                  <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">
                    {p.variants.map((v) => (
                      <button key={v.label} role="radio" aria-checked={variant === v.label} onClick={() => setVariant(v.label)}
                        className={cn("border px-4 py-2.5 text-sm font-semibold transition", variant === v.label ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground")}>{v.label}</button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Your selected size is included in the WhatsApp message.</p>
                </div>
              )}

              <div className="mt-8 border border-border bg-secondary p-5">
                <p className="font-display text-xl font-bold">Request Best Price</p>
                <p className="mt-1 text-sm text-muted-foreground">Rates depend on availability, quantity and delivery location. A WhatsApp enquiry is not a confirmed order.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <WaEnquiryButton product={p.name} {...(variant ? { choice: variant } : {})} />
                <a href={`tel:${SITE.phoneRaw}`} className="inline-flex items-center gap-2 border border-foreground px-6 py-3.5 font-semibold hover:bg-foreground hover:text-background"><Phone className="size-4" /> Call {SITE.phone}</a>
              </div>
              {p.slug === "terracotta-jali" && (
                <Link to="/terracotta-studio" className="mt-6 flex items-center justify-between gap-4 bg-primary p-5 font-semibold text-primary-foreground hover:bg-ink">
                  Explore all 19 designs in Terracotta Studio <ArrowRight className="size-5 shrink-0" />
                </Link>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-20">
        <div className="container-site grid gap-10 md:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold uppercase">Applications</h2>
            <ul className="mt-5 grid gap-2.5">
              {p.applications.map((a) => <li key={a} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{a}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold uppercase">Features & benefits</h2>
            <ul className="mt-5 grid gap-2.5">
              {p.features.map((a) => <li key={a} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{a}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold uppercase">Specifications</h2>
            {p.variants && <p className="mt-5"><span className="font-semibold">Thickness options:</span> {p.variants.map((v) => v.label.replace(` ${p.name}`, "")).join(", ")}</p>}
            <p className="mt-5 text-muted-foreground">Contact us for specifications. We share verified details for the exact material in stock when you enquire.</p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="text-3xl font-bold uppercase">{p.name} — questions</h2>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <h3>
                  <button className="flex w-full items-center justify-between gap-6 py-5 text-left font-semibold" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                    {f.q}<Plus className={cn("size-5 shrink-0 text-primary transition-transform", faq === i && "rotate-45")} />
                  </button>
                </h3>
                {faq === i && <p className="pb-5 text-muted-foreground">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="bg-secondary py-16 md:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow text-primary">Quotation</p>
            <h2 className="mt-4 text-3xl font-bold uppercase">Get the best price for {p.name}</h2>
            <p className="mt-4 text-muted-foreground">Share your quantity and delivery location — our team will call you back with a quotation.</p>
          </div>
          <div className="border border-border bg-card p-6 md:p-8"><EnquiryForm kind="quote" defaultProduct={p.name} /></div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="container-site">
          <h2 className="text-3xl font-bold uppercase">Related products</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ProductCard key={r.slug} product={r} index={PRODUCTS.indexOf(r)} />)}
          </div>
        </div>
      </section>
    </>
  );
}

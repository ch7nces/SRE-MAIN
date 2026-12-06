import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { terracottaJaliStock as jali } from "@/lib/images";
import { JALI_APPLICATIONS, JALI_DESIGNS } from "@/lib/terracotta";
import { PageHero } from "@/components/site/PageHero";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { WaEnquiryButton } from "@/components/site/WaEnquiryButton";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/terracotta-studio/")({
  head: () => ({
    meta: [
      { title: "Terracotta Studio — 19 Terracotta Jali Designs in Indore | SHRII RAM ENTERPRISESZ" },
      { name: "description", content: "Explore 19 terracotta jali designs for balcony screens, elevations, partitions and facades. See them at our Rau, Indore display yard and enquire on WhatsApp." },
      { property: "og:title", content: "Terracotta Studio — Terracotta Jali Designs" },
      { property: "og:description", content: "19 terracotta jali designs for architects, builders and homeowners in Indore." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terracotta-studio" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/terracotta-studio" }],
  }),
  component: Studio,
});

function Studio() {
  const [q, setQ] = useState("");
  const [series, setSeries] = useState("All");
  const list = useMemo(() => JALI_DESIGNS.filter((d) => (series === "All" || d.series === series) && d.name.toLowerCase().includes(q.trim().toLowerCase())), [q, series]);
  return (
    <>
      <PageHero eyebrow="Terracotta Studio" title="Terracotta jali designs for light, air and character." intro="An architectural catalogue of 19 jali designs. Availability of each design must be confirmed with us — ask for actual photos on WhatsApp." image={jali.url} />
      <section className="py-16 md:py-24">
        <div className="container-site">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Terracotta Studio" }]} />
          <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {["All", "Terracotta", "White"].map((c) => (
                <button key={c} onClick={() => setSeries(c)} className={cn("border px-4 py-2 text-sm font-semibold", c === series ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground")}>{c === "All" ? "All designs" : `${c} series`}</button>
              ))}
            </div>
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search designs</span>
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search designs" className="w-full border border-input bg-card py-3 pl-11 pr-4 outline-hidden focus:border-primary" />
            </label>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((d, i) => (
              <article key={d.slug} className="flex flex-col border border-border bg-card">
                <Link to="/terracotta-studio/$design" params={{ design: d.slug }} className={cn("grid aspect-square place-items-center p-6 text-center", d.series === "White" ? "bg-secondary text-foreground" : "bg-primary text-primary-foreground")}>
                  <span><span className="block text-xs uppercase tracking-widest opacity-70">Design {String(JALI_DESIGNS.indexOf(d) + 1).padStart(2, "0")}</span><span className="mt-2 block font-display text-3xl font-bold">{d.name}</span><span className="mt-3 block text-xs opacity-70">Photo on request</span></span>
                </Link>
                <div className="flex flex-wrap gap-x-4 gap-y-2 p-4 text-sm font-semibold">
                  <Link to="/terracotta-studio/$design" params={{ design: d.slug }} className="hover:text-primary">View Design</Link>
                  <WaEnquiryButton product="Terracotta Jali" choice={`${d.name} design`} label="Enquire" className="bg-transparent p-0 text-whatsapp" />
                </div>
                <span className="sr-only">{i}</span>
              </article>
            ))}
          </div>
          {list.length === 0 && <p className="py-16 text-center text-muted-foreground">No designs match your search.</p>}
          <h2 className="mt-20 text-2xl font-bold uppercase">Suitable applications</h2>
          <ul className="mt-5 flex flex-wrap gap-2">{JALI_APPLICATIONS.map((a) => <li key={a} className="border border-border px-4 py-2 text-sm">{a}</li>)}</ul>
        </div>
      </section>
    </>
  );
}

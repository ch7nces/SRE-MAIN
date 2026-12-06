import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { getDesign, JALI_APPLICATIONS } from "@/lib/terracotta";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { WaEnquiryButton } from "@/components/site/WaEnquiryButton";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/terracotta-studio/$design")({
  loader: ({ params }) => {
    const design = getDesign(params.design);
    if (!design) throw notFound();
    return { design };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Design not found | SHRII RAM ENTERPRISESZ" }, { name: "robots", content: "noindex" }] };
    const t = `${loaderData.design.name} Terracotta Jali Design | SHRII RAM ENTERPRISESZ Indore`;
    const d = `${loaderData.design.name} terracotta jali design for screens, elevations and partitions. Enquire for availability and price in Rau, Indore.`;
    return {
      meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "product" }, { property: "og:url", content: `/terracotta-studio/${params.design}` }, { name: "twitter:card", content: "summary" }],
      links: [{ rel: "canonical", href: `/terracotta-studio/${params.design}` }],
    };
  },
  notFoundComponent: () => <div className="container-site py-40 text-center"><h1 className="text-3xl font-bold">Design not found</h1><Link to="/terracotta-studio" className="mt-6 inline-block text-primary">Back to Terracotta Studio</Link></div>,
  errorComponent: () => <div className="container-site py-40 text-center"><h1 className="text-2xl font-bold">This design didn't load.</h1></div>,
  component: DesignPage,
});

function DesignPage() {
  const { design: d } = Route.useLoaderData();
  return (
    <section className="pt-[104px] pb-20">
      <div className="container-site">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Terracotta Studio", to: "/terracotta-studio" }, { label: d.name }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-2">
          <div className={cn("grid aspect-square place-items-center text-center", d.series === "White" ? "bg-secondary" : "bg-primary text-primary-foreground")}>
            <div><p className="font-display text-5xl font-bold">{d.name}</p><p className="mt-4 text-sm opacity-80">Actual photo available on request</p></div>
          </div>
          <div>
            <p className="eyebrow text-primary">{d.series} series</p>
            <h1 className="mt-4 text-4xl font-bold uppercase md:text-5xl">{d.name} Terracotta Jali</h1>
            <p className="mt-6 text-muted-foreground">Availability of this design is subject to confirmation. Dimensions: contact us for specifications.</p>
            <h2 className="mt-8 text-sm font-bold uppercase tracking-wider">Suitable applications</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">{JALI_APPLICATIONS.map((a) => <li key={a} className="flex gap-2 text-sm"><Check className="size-4 shrink-0 text-primary" />{a}</li>)}</ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <WaEnquiryButton product="Terracotta Jali" choice={`${d.name} design`} />
              <Link to="/products/$slug" params={{ slug: "terracotta-jali" }} className="inline-flex items-center border border-foreground px-6 py-3.5 font-semibold">Terracotta Jali overview</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

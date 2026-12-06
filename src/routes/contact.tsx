import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Navigation, Phone } from "lucide-react";
import { redBricks as hero } from "@/lib/images";
import { SITE, WA, localBusinessJsonLd } from "@/lib/site";
import { PageHero } from "@/components/site/PageHero";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { QuickActions } from "@/components/site/Sections";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Quotation | SHRII RAM ENTERPRISESZ, Rau, Indore" },
      { name: "description", content: "Call or WhatsApp +91 99935 18555. Request a quotation for AAC blocks, jali, bricks, pavers and more. 17 Orawala Complex, A.B. Road, Rau, Indore." },
      { property: "og:title", content: "Contact SHRII RAM ENTERPRISESZ" },
      { property: "og:description", content: "Request the best quotation for your construction materials." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd) }],
  }),
  component: Contact,
});

function Contact() {
  const cards = [
    { icon: Phone, t: "Call us", v: SITE.phone, sub: SITE.altPhone, href: `tel:${SITE.phoneRaw}` },
    { icon: WhatsAppIcon, t: "WhatsApp", v: SITE.phone, sub: "Fastest response", href: WA.general },
    { icon: MapPin, t: "Visit us", v: SITE.addressLine, sub: `${SITE.city} ${SITE.postalCode}`, href: SITE.mapsUrl },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your project." intro="Call, WhatsApp or send us your requirement. Our team will help you choose the right materials and the best quotation." image={hero.url} />
      <section className="py-16">
        <div className="container-site grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <a key={c.t} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group border border-border bg-card p-7 transition hover:border-primary hover:shadow-elegant">
              <c.icon className="size-7 text-primary" />
              <p className="eyebrow mt-5 text-muted-foreground">{c.t}</p>
              <p className="mt-2 text-xl font-bold group-hover:text-primary">{c.v}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.sub}</p>
            </a>
          ))}
        </div>
      </section>
      <section id="quote" className="scroll-mt-24 bg-secondary py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow text-primary">Quotation</p>
            <h2 className="mt-4 text-3xl font-bold uppercase md:text-4xl">Request your best price</h2>
            <p className="mt-4 text-muted-foreground">Tell us the product, quantity and delivery location. We'll get back with the latest rates.</p>
            <div className="mt-8"><QuickActions /></div>
          </div>
          <div className="border border-border bg-card p-6 md:p-10"><EnquiryForm kind="quote" /></div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold uppercase">General enquiry</h2>
            <p className="mt-3 mb-8 text-muted-foreground">Questions about materials, installation or delivery? Send us a message.</p>
            <EnquiryForm kind="contact" />
          </div>
          <div>
            <div className="aspect-square overflow-hidden border border-border lg:aspect-[4/3.6]">
              <iframe title="Map to Shrii Ram Enterprisesz" src={SITE.mapsEmbed} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-semibold text-ink-foreground hover:bg-primary"><Navigation className="size-4" /> Get Directions</a>
          </div>
        </div>
      </section>
    </>
  );
}

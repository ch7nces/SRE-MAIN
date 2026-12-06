import { Link } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { NAV } from "./Header";
import { PRODUCTS } from "@/lib/products";
import { SITE, WA } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-muted">
      <div className="container-site grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo size="lg" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Premium construction materials supplier in Rau, Indore — backed by {SITE.years}+ years of experience and {SITE.sites}+ completed sites. Wholesale, retail and expert installation.
          </p>
        </div>
        <div>
          <h3 className="eyebrow text-gold">Explore</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-ink-foreground">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow text-gold">Products</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {PRODUCTS.map((p) => <li key={p.slug}><Link to="/products/$slug" params={{ slug: p.slug }} className="hover:text-ink-foreground">{p.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow text-gold">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li><a href={`tel:${SITE.phoneRaw}`} className="flex gap-3 hover:text-ink-foreground"><Phone className="mt-0.5 size-4 shrink-0" />{SITE.phone}</a></li>
            <li><a href={`tel:${SITE.altPhoneRaw}`} className="flex gap-3 hover:text-ink-foreground"><Phone className="mt-0.5 size-4 shrink-0" />{SITE.altPhone}</a></li>
            <li><a href={WA.general} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-ink-foreground"><WhatsAppIcon className="mt-0.5 size-4 shrink-0" />WhatsApp us</a></li>
            <li><a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-ink-foreground"><MapPin className="mt-0.5 size-4 shrink-0" />{SITE.fullAddress}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Proprietor: {SITE.owner} · {SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

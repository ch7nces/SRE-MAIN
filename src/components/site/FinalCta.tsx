
import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { heroFacade as hero } from "@/lib/images";
import { WA } from "@/lib/site";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useLanguage } from "@/lib/i18n";

export function FinalCta() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-ink">
      <img
        src={hero.url}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />

      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/90 to-ink/40" />

      <div className="container-site relative py-24 md:py-32">
        <Reveal className="max-w-3xl">
          <p className="eyebrow text-gold">{t.shared.ctaEyebrow}</p>

          <h2 className="mt-5 text-4xl font-bold uppercase leading-[1.02] text-ink-foreground md:text-6xl">
            {t.shared.ctaTitle}
          </h2>

          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            {t.shared.ctaDescription}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/contact"
              hash="quote"
              className="bg-primary px-7 py-4 font-semibold text-primary-foreground transition hover:bg-gold hover:text-ink"
            >
              {t.shared.getQuote}
            </Link>

            <a
              href={WA.general}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp px-7 py-4 font-semibold text-primary-foreground"
            >
              <WhatsAppIcon className="size-5" />
              {t.shared.whatsappUs}
            </a>

            <Link
              to="/display-yard"
              className="inline-flex items-center gap-2 border border-ink-foreground/40 px-7 py-4 font-semibold text-ink-foreground hover:bg-ink-foreground hover:text-ink"
            >
              <MapPin className="size-5" />
              {t.shared.visitDisplay}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { useRef } from "react";
import { heroFacade as hero, claddingBricks as cladding } from "@/lib/images";
import { PRODUCTS } from "@/lib/products";
import { SITE, localBusinessJsonLd } from "@/lib/site";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal, ImageReveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import {
  Stats,
  WhyChoose,
  DisplayYard,
  Testimonials,
  QuickActions,
} from "@/components/site/Sections";
import { APPLICATIONS, GALLERY } from "@/components/site/content";
import { Gallery } from "@/components/site/Gallery";
import { Faq, FAQS } from "@/components/site/Faq";
import { FinalCta } from "@/components/site/FinalCta";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Construction Materials Supplier in Indore | SHRII RAM ENTERPRISESZ" },
      {
        name: "description",
        content:
          "AAC blocks, terracotta jali, cladding bricks, paver blocks, red & fly ash bricks and more in Rau, Indore. 12+ years, 180+ sites. Wholesale, retail & installation.",
      },
      { property: "og:title", content: "SHRII RAM ENTERPRISESZ — Quality You Can Trust" },
      {
        property: "og:description",
        content: "Premium construction materials supplier in Rau, Indore. Visit our display yard.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

const line = { hidden: { y: "110%" }, show: { y: 0 } };

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink pt-[72px]"
    >
      <motion.img
        style={{ y }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        src={hero.url}
        alt="Modern residence facade with terracotta cladding bricks and jali"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/10" />

      <div className="container-site relative pb-14 md:pb-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="eyebrow flex items-center gap-3 text-gold"
        >
          <span className="h-px w-10 bg-current" />
          {t.home.heroEyebrow}
        </motion.p>

        <motion.h1
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.12, delayChildren: 0.4 }}
          className="mt-6 max-w-5xl text-[2.6rem] font-extrabold uppercase leading-[0.98] text-ink-foreground sm:text-6xl lg:text-7xl"
        >
          {t.home.heroLines.map((text, i) => (
            <span key={text} className="block overflow-hidden pb-1">
              <motion.span
                variants={line}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={i === 2 ? "block text-sandstone" : "block"}
              >
                {text}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">
            {t.home.heroDescription}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 bg-primary px-7 py-4 font-semibold text-primary-foreground transition hover:bg-gold hover:text-ink active:scale-[0.98]"
            >
              {t.home.exploreProducts}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact"
              hash="quote"
              className="bg-ink-foreground px-7 py-4 font-semibold text-ink transition hover:bg-sandstone active:scale-[0.98]"
            >
              {t.home.bestPrice}
            </Link>

            <Link
              to="/display-yard"
              className="inline-flex items-center gap-2 px-3 py-4 font-semibold text-ink-foreground underline-offset-4 hover:underline"
            >
              <MapPin className="size-4" />
              {t.home.visitYard}
            </Link>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-px border-t border-ink-foreground/15 pt-6 text-sm text-ink-foreground sm:grid-cols-4">
            {t.home.stats.map((item) => (
              <li key={item} className="flex items-center gap-2 py-1.5">
                <span className="size-1.5 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function Index() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />

      <Stats />

      {/* About section */}
      <section className="py-24 md:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <ImageReveal
              src={cladding.url}
              alt="Exposed cladding brick wall detail"
              className="aspect-[4/5] lg:w-[85%]"
            />

            <Reveal
              delay={0.3}
              className="absolute -bottom-8 right-0 bg-primary p-8 text-primary-foreground shadow-elegant lg:right-0"
            >
              <p className="font-display text-5xl font-extrabold">12+</p>
              <p className="mt-1 text-sm uppercase tracking-wider">
                {t.home.yearsTrust}
              </p>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow={t.home.aboutEyebrow}
              title={t.home.aboutTitle}
            />

            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {SITE.name}{" "}
                {t.home.aboutDescription}
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {t.home.aboutPoints.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-l-2 border-primary pl-3 text-sm font-medium"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                to="/about"
                className="group mt-10 inline-flex items-center gap-2 font-semibold text-primary"
              >
                {t.home.discoverStory}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Products section */}
      <section className="bg-secondary py-24 md:py-32">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={t.home.productsEyebrow}
              title={t.home.productsTitle}
              intro={t.home.productsIntro}
            />

            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-2 border border-foreground px-6 py-3 font-semibold hover:bg-foreground hover:text-background"
            >
              {t.home.fullCatalogue}
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product, i) => (
              <Reveal
                key={product.slug}
                delay={(i % 4) * 0.06}
                className={i === 0 || i === 1 ? "lg:col-span-2" : ""}
              >
                <ProductCard product={product} index={i} />
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <QuickActions />
          </div>
        </div>
      </section>

      <WhyChoose />

      {/* Applications */}
      <section className="py-24 md:py-32">
        <div className="container-site">
          <SectionHeading
            eyebrow={t.home.applicationsEyebrow}
            title={t.home.applicationsTitle}
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {APPLICATIONS.map((application, i) => {
              const translated = t.home.applications[i];

              return (
                <Reveal
                  key={application.title}
                  delay={(i % 3) * 0.08}
                  className="group relative aspect-[4/5] overflow-hidden"
                >
                  <img
                    src={application.img}
                    alt={translated.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <h3 className="text-2xl font-bold text-ink-foreground">
                      {translated.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">
                      {translated.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects and gallery */}
      <section className="bg-secondary py-24 md:py-32">
        <div className="container-site">
          <SectionHeading
            eyebrow={t.home.projectsEyebrow}
            title={t.home.projectsTitle}
            intro={t.home.projectsIntro}
          />

          <div className="mt-12">
            <Gallery items={GALLERY} />
          </div>

          <Link
            to="/projects"
            className="mt-10 inline-flex items-center gap-2 font-semibold text-primary"
          >
            {t.home.viewProjects}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <DisplayYard />
      <Testimonials />

      {/* FAQ */}
      <section className="py-24 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            eyebrow={t.home.faqEyebrow}
            title={t.home.faqTitle}
            intro={t.home.faqIntro}
          />
          <Faq />
        </div>
      </section>

      <FinalCta />
    </>
  );
}

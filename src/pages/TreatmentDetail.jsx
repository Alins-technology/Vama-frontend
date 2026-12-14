import { useParams, Link, Navigate } from "react-router-dom";
import { CheckCircle2, Clock, MapPin, Repeat, ShieldCheck } from "lucide-react";
import { m as motion } from "framer-motion";
import RelatedBlogs from "../components/ui/RelatedBlogs";
import Seo from "../components/Seo";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import Accordion from "../components/ui/Accordion";
import ArticleBlocks from "../components/ui/ArticleBlocks";
import AppointmentCTA from "../components/sections/AppointmentCTA";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import ServiceCityLinks from "../components/ui/ServiceCityLinks";
import { categories, getTreatment, treatmentsByCategory } from "../data/treatments";
import { serviceCities } from "../data/locations";
import { hairTransplantPages } from "../data/hairTransplantPages";
import { linkifyTreatments } from "../utils/linkifyTreatments";

export default function TreatmentDetail() {
  const { category, slug } = useParams();
  const cat = categories.find((c) => c.slug === category);
  const treatment = getTreatment(slug);
  if (!cat || !treatment || treatment.category !== category) return <Navigate to="/" replace />;

  const related = treatmentsByCategory(category).filter((t) => t.slug !== slug).slice(0, 3);

  const infoStats = [
    { icon: Clock, label: "Duration", value: treatment.duration },
    { icon: Repeat, label: "Sessions", value: treatment.sessions },
    { icon: ShieldCheck, label: "Downtime", value: treatment.downtime },
  ];

  const cityKeywords = serviceCities.map((city) => `${treatment.name} in ${city}`).join(", ");

  return (
    <>
      <Seo
        title={treatment.name}
        titleOverride={treatment.metaTitle}
        description={treatment.metaDescription || treatment.short}
        keywords={`${treatment.name}, ${treatment.name} cost, best ${treatment.name} clinic, ${cat.name}, ${cityKeywords}`}
      />
      <PageHero
        eyebrow={cat.name}
        title={treatment.name}
        as="h2"
        crumbs={[{ label: "Treatments" }, { label: cat.name, to: `/treatments/${category}` }, { label: treatment.name }]}
      />

      {/* Overview + image */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-start">
          {/* Not wrapped in <Reveal>: this image is usually the page's LCP element,
              and Reveal starts at opacity 0 until the JavaScript has loaded, which
              delayed it by seconds on mobile. */}
          <div>
            <div className="lg:sticky lg:top-28">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
                <img
                  src={treatment.image}
                  alt={treatment.name}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
              </div>

              {/* quick info bar */}
              <div className="mt-6 grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-panel/40">
                {infoStats.map((s) => (
                  <div key={s.label} className="flex flex-col items-center gap-1.5 px-3 py-5 text-center">
                    <s.icon className="h-5 w-5 text-brand" strokeWidth={1.5} />
                    <span className="text-[11px] uppercase tracking-wide text-ink-soft">{s.label}</span>
                    <span className="text-xs font-semibold text-ink">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Overview</span>
            {/* The page's real <h1> — the banner above renders this same text as an
                <h2> (via PageHero's as="h2") so there's exactly one <h1>, sized
                exactly as it was before this swap. */}
            <h1 className="mt-3 font-display text-3xl text-ink md:text-4xl">{treatment.name}</h1>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
              {linkifyTreatments(treatment.description, { excludeSlug: treatment.slug })}
            </p>

            <div className="mt-8">
              <h2 className="font-display text-xl text-ink">Key benefits</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {treatment.benefits.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-start gap-2.5 text-sm text-ink-soft"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {b}
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="mt-10 rounded-2xl bg-panel p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-brand/10"
            >
              <p className="font-display text-lg text-ink">Not sure this is the right fit?</p>
              <p className="mt-2 text-sm text-ink-soft">
                Book a free consultation and our specialists will walk you through what's realistic for your case.
              </p>
              <Link
                to="/contact-us"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Book a Free Consultation
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process steps */}
      {treatment.process?.length > 0 && (
        <section className="relative overflow-hidden bg-panel py-20 md:py-28">
          <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-light/50 blur-3xl" />
          <div className="container-page relative">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">How it works</span>
              <h2 className="mt-2 font-display text-3xl text-ink md:text-4xl">The Treatment Journey</h2>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {treatment.process.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="relative flex h-full flex-col rounded-2xl bg-ivory p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-brand/10"
                  >
                    <span className="font-display text-4xl text-brand-light">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 font-display text-lg text-ink">{step.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{step.description}</p>
                    {i < treatment.process.length - 1 && (
                      <span className="absolute -right-3 top-1/2 hidden h-px w-6 -translate-y-1/2 bg-line lg:block" />
                    )}
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* In-depth guide */}
      {treatment.article?.length > 0 && (
        <section className="bg-ivory py-20 md:py-28">
          <div className="container-page mx-auto max-w-3xl">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Guide</span>
              <h2 className="mt-2 font-display text-3xl text-ink md:text-4xl">
                Everything about {treatment.name}
              </h2>
            </Reveal>
            <div className="prose-content mt-10">
              <ArticleBlocks blocks={treatment.article} excludeSlug={treatment.slug} />
            </div>
          </div>
        </section>
      )}

      {/* Treatment-specific FAQs */}
{treatment.faqs?.length > 0 && (
  <section className="bg-ivory py-20 md:py-28">
    <div className="container-page mx-auto max-w-3xl">
      <Reveal>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">FAQs</span>
        <h2 className="mt-2 font-display text-3xl text-ink md:text-4xl">
          Questions about {treatment.name}
        </h2>
      </Reveal>

      <div className="mt-10 space-y-3">
        <Accordion items={treatment.faqs} excludeSlug={treatment.slug} />
      </div>
    </div>
  </section>
)}

      {/* City-specific hair transplant landing pages — internal link so these
          SEO pages stay discoverable rather than orphaned */}
      {treatment.slug === "hair-transplant" && (
        <section className="bg-panel py-16 md:py-20">
          <div className="container-page">
            <Reveal>
              <h3 className="text-center font-display text-2xl text-ink md:text-3xl">
                Hair Transplant, City by City
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-center text-sm text-ink-soft">
                Read city-specific guidance on consultation, FUE and aftercare for each Vama Clinics location.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              {hairTransplantPages.map((p) => (
                <Link
                  key={p.slug}
                  to={p.path}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ivory px-4 py-2 text-xs font-semibold uppercase tracking-wide text-ink-soft transition-colors duration-300 hover:border-brand hover:text-brand"
                >
                  <MapPin className="h-3.5 w-3.5" /> {p.city}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-panel py-20 md:py-24">
          <div className="container-page">
            <Reveal>
              <h3 className="font-display text-2xl text-ink md:text-3xl">Related in {cat.name}</h3>
            </Reveal>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {related.map((t, i) => (
                <Reveal key={t.slug} delay={i * 0.08}>
                  <Link
                    to={`/treatments/${category}/${t.slug}`}
                    className="group block h-full rounded-2xl border border-line bg-ivory p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-16px_rgba(22,36,31,0.3)]"
                  >
                    <p className="font-display text-lg text-ink transition-colors group-hover:text-brand">{t.name}</p>
                    <p className="mt-1.5 text-sm text-ink-soft">{t.short}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <ServiceCityLinks wrap className="bg-ivory py-12" service={treatment.slug} title={`${treatment.name} Near You`} />

      <RelatedBlogs service={treatment.slug} name={treatment.name} title={`${treatment.name}: Related Reading`} />
      <TestimonialsSection />
      <AppointmentCTA />
    </>
  );
}
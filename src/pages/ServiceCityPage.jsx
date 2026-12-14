import { Navigate, Link } from "react-router-dom";
import { Sparkles, Scissors, MapPin, Phone, MessageCircle } from "lucide-react";
import RelatedBlogs from "../components/ui/RelatedBlogs";
import Seo from "../components/Seo";
import PageHero from "../components/layout/PageHero";
import Reveal from "../components/ui/Reveal";
import ArticleBlocks from "../components/ui/ArticleBlocks";
import ServiceCityLinks from "../components/ui/ServiceCityLinks";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import AppointmentCTA from "../components/sections/AppointmentCTA";
import { getServicePage } from "../data/servicePages";
import { locations } from "../data/locations";

const STYLE = {
  skin: { Icon: Sparkles, chip: "bg-gold text-ivory", ring: "border-gold/30", crumb: { label: "Skin Treatment", to: "/treatments/skin-treatment" } },
  hair: { Icon: Scissors, chip: "bg-brand text-ivory", ring: "border-brand/30", crumb: { label: "Hair Treatment", to: "/treatments/hair-treatment" } },
};

export default function ServiceCityPage({ slug }) {
  const page = getServicePage(slug);
  if (!page) return <Navigate to="/clinics" replace />;
  const loc = locations.find((l) => l.slug === page.citySlug);
  const style = STYLE[page.category] || STYLE.skin;
  const phone = loc?.phones?.[0];
  const wa = phone
    ? `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi, I'd like to book ${page.serviceName} at VAMA Clinics ${page.city}.`)}`
    : null;

  return (
    <>
      <Seo
        titleOverride={page.seoTitle}
        description={page.metaDescription}
        keywords={page.keywords.join(", ")}
        canonical={`https://www.vamaclinics.com${page.path}`}
      />

      <PageHero
        eyebrow={`VAMA Clinics ${page.city}`}
        title={page.h1}
        crumbs={[style.crumb, { label: page.serviceName, to: page.servicePath }, { label: page.city }]}
      />

      <section className="bg-ivory py-16 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_300px] lg:items-start">
          <div className="min-w-0">
            <Reveal>
              <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wide ${style.chip}`}>
                <style.Icon className="h-3.5 w-3.5" /> {page.serviceName} · {page.city}
              </span>
            </Reveal>
            <div className={`prose-content mt-8 rounded-3xl border ${style.ring} bg-panel/30 p-6 md:p-10`}>
              <ArticleBlocks blocks={page.blocks} />
            </div>
          </div>

          {loc && (
            <aside className="lg:sticky lg:top-28">
              <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_16px_40px_-24px_rgba(22,36,31,0.35)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">Visit us</p>
                <h2 className="mt-1 font-display text-xl text-ink">VAMA Clinics {page.city}</h2>
                <p className="mt-3 flex gap-2 text-sm leading-relaxed text-ink-soft">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {loc.address}
                </p>
                <div className="mt-5 grid gap-2.5">
                  {phone && (
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark">
                      <Phone className="h-4 w-4" /> Call {phone}
                    </a>
                  )}
                  {wa && (
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#15803d] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110">
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  )}
                  {loc.pagePath && (
                    <Link to={loc.pagePath} className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand">
                      Clinic details & directions
                    </Link>
                  )}
                </div>
              </div>
            </aside>
          )}
        </div>
      </section>

      <section className="bg-panel py-14">
        <div className="container-page space-y-12">
          <ServiceCityLinks citySlug={page.citySlug} exclude={page.slug} title={`More Treatments in ${page.city}`} />
          <ServiceCityLinks service={page.service} exclude={page.slug} title={`${page.serviceName} in Other Cities`} />
        </div>
      </section>

      <RelatedBlogs service={page.service} name={page.serviceName} city={page.city} title={`${page.serviceName}: Related Reading`} />
      <TestimonialsSection />
      <AppointmentCTA />
    </>
  );
}

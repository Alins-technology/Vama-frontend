import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "../ui/SocialIcons";
import { locations, primaryEmail, primaryPhone } from "../../data/locations";
import { treatmentsByCategory } from "../../data/treatmentIndex";
import { hairTransplantPages } from "../../data/hairTransplantPages";
import vamaIcon from "../../assets/vamalogo-icon.webp";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink text-ivory/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-start gap-3">
            <img
              src={vamaIcon}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-[46px] w-[46px] shrink-0 object-contain"
            />
            <span className="flex flex-col items-center justify-start pt-1 leading-none">
              <span className="font-display text-xl font-bold leading-none tracking-wide text-ivory">VAMA</span>
              <span className="mt-[2px] whitespace-nowrap text-[13px] font-semibold leading-none text-ivory underline decoration-1 underline-offset-2">
                Advanced Hair &amp; Skin Clinic
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
            Vama Advanced Hair &amp; Skin Clinic, nestled at the heart of Indirapuram, Ghaziabad — a warm,
            welcoming space for advanced hair, skin, laser and aesthetic care across seven cities.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://www.facebook.com/vamaadvancedhairandskinclinic/"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 transition-colors hover:border-gold hover:text-gold-light"
              aria-label="Facebook"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/vamaskinandhairclinic/"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 transition-colors hover:border-gold hover:text-gold-light"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <FooterCol title="Skin Treatment">
          {treatmentsByCategory("skin-treatment")
            .slice(0, 6)
            .map((t) => (
              <Link key={t.slug} to={`/treatments/skin-treatment/${t.slug}`}>
                {t.name}
              </Link>
            ))}
        </FooterCol>

        <FooterCol title="Hair Treatment">
          {treatmentsByCategory("hair-treatment")
            .slice(0, 6)
            .map((t) => (
              <Link key={t.slug} to={`/treatments/hair-treatment/${t.slug}`}>
                {t.name}
              </Link>
            ))}
        </FooterCol>

        <FooterCol title="Quick Links">
          <Link to="/">Home</Link>
          <Link to="/about-us">About Us</Link>
          <Link to="/clinics">Clinics</Link>
          <a href="/#our-team">Our Team</a>
          <Link to="/contact-us">Contact Us</Link>
        </FooterCol>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-wrap items-center gap-x-2 gap-y-2 py-5 text-xs text-ivory/50">
          <span className="font-semibold uppercase tracking-[0.14em] text-ivory/70">Our Clinics:</span>
          {locations
            .filter((l) => l.pagePath)
            .map((l, i, arr) => (
              <span key={l.pagePath} className="flex items-center gap-2">
                <Link to={l.pagePath} className="transition-colors hover:text-gold-light">
                  {l.label.replace(/ Clinic.*$/, "")}
                </Link>
                {i < arr.length - 1 && <span className="text-ivory/20">·</span>}
              </span>
            ))}
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-wrap items-center gap-x-2 gap-y-2 py-5 text-xs text-ivory/50">
          <span className="font-semibold uppercase tracking-[0.14em] text-ivory/70">Hair Transplant Near You:</span>
          {hairTransplantPages.map((p, i) => (
            <span key={p.slug} className="flex items-center gap-2">
              <Link to={p.path} className="transition-colors hover:text-gold-light">
                {p.city}
              </Link>
              {i < hairTransplantPages.length - 1 && <span className="text-ivory/20">·</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <span>© {year} Vama Advanced Hair &amp; Skin Clinic. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> Indirapuram, Ghaziabad
            </span>
            <a href={`tel:${primaryPhone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-gold-light">
              <Phone className="h-3.5 w-3.5" /> {primaryPhone}
            </a>
            <a href={`mailto:${primaryEmail}`} className="inline-flex items-center gap-1.5 hover:text-gold-light">
              <Mail className="h-3.5 w-3.5" /> {primaryEmail}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">{title}</h2>
      <div className="mt-4 flex flex-col gap-2.5 text-sm text-ivory/65 [&_a]:transition-colors [&_a:hover]:text-gold-light">
        {children}
      </div>
    </div>
  );
}
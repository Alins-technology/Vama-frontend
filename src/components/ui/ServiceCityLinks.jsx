import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { servicePageIndex } from "../../data/servicePageIndex";

// Internal links to the treatment x city landing pages.
// Pass `service` (e.g. "hair-prp") to list cities, or `citySlug` to list treatments.
export default function ServiceCityLinks({ service, citySlug, exclude, title, className = "", wrap = false }) {
  const items = servicePageIndex.filter(
    (p) => (service ? p.service === service || (p.servicePath || "").endsWith(`/${service}`) : true) && (citySlug ? p.citySlug === citySlug : true) && p.slug !== exclude
  );
  if (!items.length) return null;
  const body = (
    <div className={wrap ? "" : className}>
      {title && <h3 className="text-center font-display text-xl text-ink">{title}</h3>}
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        {items.map((p) => (
          <Link
            key={p.slug}
            to={p.path}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-ink-soft transition-colors duration-300 hover:border-brand hover:text-brand"
          >
            <MapPin className="h-3 w-3" />
            {service ? p.city : p.serviceName}
            <ArrowRight className="h-3 w-3" />
          </Link>
        ))}
      </div>
    </div>
  );
  return wrap ? (
    <section className={className}>
      <div className="container-page">{body}</div>
    </section>
  ) : (
    body
  );
}

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogIndex } from "../../data/blogIndex";

// Search terms per treatment/service slug. Blog titles containing these words
// are treated as related. Unknown slugs fall back to the words of the name.
const TERMS = {
  "laser-hair-reduction": ["laser hair"],
  "hair-prp": ["prp"],
  "hair-fall-treatment": ["hair fall", "hair loss", "thinning", "bald", "hair thinning"],
  "hair-transplant": ["hair transplant", "fue"],
  "gfc-hair-treatment": ["gfc"],
  "acne-treatment": ["acne", "pimple"],
  "acne-scar-treatment": ["acne scar", "scars"],
  "pigmentation-treatment": ["pigmentation", "melasma", "dark spot", "tan"],
  "melasma-treatment": ["melasma", "pigmentation"],
  "cosmelan-peel": ["cosmelan", "melasma", "pigmentation"],
  "dermamelan-peel": ["dermamelan", "melasma", "pigmentation"],
  "acnemelan-peel": ["acne", "pigmentation"],
  "hydrafacial": ["hydrafacial", "facial", "glow"],
  "botox": ["botox", "wrinkle", "ageing", "aging"],
  "dermal-fillers": ["filler"],
  "filler": ["filler"],
  "co2-laser-treatment": ["co2", "acne scar", "scars"],
  "cryolipolysis": ["fat", "belly", "cryolipolysis", "inch"],
  "korean-glass-skin": ["glass skin", "glow"],
  "carbon-laser-facial": ["carbon", "oily"],
  "q-switch-laser": ["pigmentation", "laser toning"],
  "hifu-treatment": ["hifu", "face lift", "sagging", "lifting"],
  "face-prp": ["face prp", "vampire", "prp"],
  "laser-tattoo-removal": ["tattoo"],
  "microblading": ["microblading", "eyebrow"],
  "face-lifting-treatment": ["face lift", "lifting", "sagging"],
  "anti-ageing-treatment": ["ageing", "aging", "wrinkle"],
  "chemical-peels": ["peel", "pigmentation"],
  "body-contouring": ["fat", "belly", "body", "inch"],
  "inch-loss-treatment": ["fat", "belly", "inch"],
  "medical-weight-loss": ["weight", "fat", "belly"],
  "obesity-treatment": ["weight", "obesity", "fat"],
  "weight-management": ["weight", "fat"],
  "eczema-treatment": ["eczema", "allerg", "itch"],
  "psoriasis-treatment": ["psoriasis"],
  "fungal-infection-treatment": ["fungal", "ringworm"],
  "vitiligo-treatment": ["vitiligo"],
  "alopecia-treatment": ["alopecia", "bald", "patch"],
  "dandruff-treatment": ["dandruff", "scalp"],
};
const STOP = new Set(["treatment", "therapy", "for", "and", "the", "in", "of", "skin", "hair", "laser"]);

/**
 * Up to `limit` blog posts related to a treatment (by slug/name) and/or city.
 * With a treatment, only posts matching its terms are shown (city match ranks
 * them higher). With only a city, posts mentioning that city are shown.
 */
export function relatedPosts({ service, name, city, limit = 4 }) {
  let terms = service ? TERMS[service] : null;
  if (!terms && name) terms = name.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !STOP.has(w));
  const c = city ? city.toLowerCase() : null;
  const scored = blogIndex
    .map((p, i) => {
      const t = p.title.toLowerCase();
      const term = terms && terms.length ? terms.filter((k) => t.includes(k)).length : 0;
      const inCity = c && t.includes(c) ? 1 : 0;
      const score = terms && terms.length ? (term ? term * 3 + inCity * 2 : 0) : inCity * 2;
      return { p, score, i };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.i - a.i);
  return scored.slice(0, limit).map((x) => x.p);
}

export default function RelatedBlogs({ service, name, city, limit = 4, title = "Related reading" }) {
  const posts = relatedPosts({ service, name, city, limit });
  if (!posts.length) return null;
  return (
    <section className="bg-ivory py-14 md:py-16">
      <div className="container-page">
        <h2 className="font-display text-2xl text-ink md:text-3xl">{title}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/blog/${p.slug}`}
                className="group flex h-full items-start justify-between gap-3 rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-[0_16px_32px_-20px_rgba(22,36,31,0.3)]"
              >
                <span className="text-[15px] font-medium leading-snug text-ink group-hover:text-brand">{p.title}</span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-brand transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { Quote, Star } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { googleRating, testimonials } from "../../data/homeContent";

function GoogleG(props) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Stars({ className = "fill-gold text-gold" }) {
  return (
    <span className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, s) => (
        <Star key={s} className={`h-3.5 w-3.5 ${className}`} />
      ))}
    </span>
  );
}

function ReviewCard({ t, hidden }) {
  return (
    <article
      aria-hidden={hidden || undefined}
      className="mr-5 flex h-[290px] w-[290px] shrink-0 flex-col rounded-2xl bg-white p-6 shadow-[0_16px_40px_-24px_rgba(22,36,31,0.35)] ring-1 ring-line/60 sm:mr-6 sm:w-[330px]"
    >
      <div className="flex items-center justify-between">
        <Stars />
        {t.google ? <GoogleG className="h-5 w-5" /> : <Quote className="h-5 w-5 text-gold" />}
      </div>
      <p className="mt-4 line-clamp-6 flex-1 text-sm leading-relaxed text-ink-soft">"{t.quote}"</p>
      <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light font-display text-brand">
          {t.name.charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-base text-ink">{t.name}</p>
          <p className="truncate text-[11px] uppercase tracking-wide text-ink-soft/70">{t.role}</p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="overflow-hidden bg-ivory py-20 md:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Client Stories"
            title="What our patients say"
            description="Real feedback from people who trusted us with their skin and hair."
          />
          <div className="flex w-fit items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_30px_-20px_rgba(20,32,43,0.45)] ring-1 ring-line">
            <GoogleG className="h-8 w-8" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-lg leading-none text-ink">{googleRating.score}</span>
                <Stars className="fill-[#FBBC04] text-[#FBBC04]" />
              </div>
              <p className="mt-1 text-xs text-ink-soft">{googleRating.reviews} Google reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous right-to-left drift (same CSS marquee as the reels strip):
          the list is rendered twice so -50% lands exactly on the start again.
          Pauses on hover; with reduced motion it becomes a swipeable strip. */}
      <Reveal className="reels-mask mt-12 pb-6">
        <div className="reels-track flex w-max" style={{ animationDuration: `${testimonials.length * 7}s` }}>
          {testimonials.map((t) => (
            <ReviewCard key={t.name} t={t} />
          ))}
          {testimonials.map((t) => (
            <ReviewCard key={`dup-${t.name}`} t={t} hidden />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

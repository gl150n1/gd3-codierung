import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { getGoogleReviews, type ReviewsResult } from "@/lib/reviews.functions";

const SHARE_LINK = "https://maps.app.goo.gl/HQUWmrPsmV8Qwti68";

const copy = {
  de: {
    eyebrow: "/ BEWERTUNGEN",
    title: "Das sagen unsere Kunden",
    all: "Alle Bewertungen ansehen",
    write: "Auf Google bewerten",
    reviews: "Bewertungen",
    loading: "Bewertungen werden geladen …",
    none: "Noch keine öffentlichen Google-Bewertungen verfügbar. Sei der Erste und teile deine Erfahrung!",
    source: "Quelle: Google",
  },
  en: {
    eyebrow: "/ REVIEWS",
    title: "What our customers say",
    all: "See all reviews",
    write: "Review us on Google",
    reviews: "reviews",
    loading: "Loading reviews …",
    none: "No public Google reviews available yet. Be the first to share your experience!",
    source: "Source: Google",
  },
};

function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={i <= Math.round(value) ? "fill-accent-blue text-accent-blue" : "text-muted-foreground/40"}
        />
      ))}
    </div>
  );
}

export function GoogleReviews() {
  const lang = useLang();
  const c = copy[lang];
  const [data, setData] = useState<ReviewsResult | null>(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    getGoogleReviews({ data: { lang } })
      .then((r) => alive && setData(r))
      .catch(() => alive && setData({ found: false, reviews: [] }));
    return () => {
      alive = false;
    };
  }, [lang]);

  const allHref = data?.mapsUri ?? SHARE_LINK;
  const writeHref = data?.placeId
    ? `https://search.google.com/local/writereview?placeid=${data.placeId}`
    : SHARE_LINK;

  return (
    <section id="reviews" className="py-24 bg-surface/40 border-y border-hairline">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="font-mono text-[10px] text-accent-blue uppercase tracking-widest">{c.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight mt-3">{c.title}</h2>
          </div>
          {data?.found && typeof data.rating === "number" && (
            <div className="flex items-center gap-4 bg-background ring-1 ring-hairline rounded-[min(1vw,12px)] px-5 py-4">
              <span className="text-4xl font-medium">{data.rating.toFixed(1)}</span>
              <div className="flex flex-col gap-1">
                <Stars value={data.rating} size={16} />
                <span className="text-xs text-muted-foreground">
                  {data.count ?? 0} {c.reviews} · Google
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12">
          {!data && <p className="text-sm text-muted-foreground">{c.loading}</p>}
          {data && data.reviews.length === 0 && (
            <p className="text-sm text-muted-foreground max-w-xl">{c.none}</p>
          )}
          {data && data.reviews.length > 0 && (
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-4">
              {data.reviews.map((r, i) => (
                <article
                  key={i}
                  className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-auto bg-background p-6 rounded-[min(1vw,12px)] ring-1 ring-hairline flex flex-col gap-4"
                >
                  <div className="flex items-center gap-3">
                    {r.photo ? (
                      <img src={r.photo} alt="" referrerPolicy="no-referrer" loading="lazy" className="w-9 h-9 rounded-full" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-surface-elevated flex items-center justify-center text-sm">
                        {r.author.charAt(0)}
                      </div>
                    )}
                    <div className="flex flex-col">
                      {r.uri ? (
                        <a href={r.uri} target="_blank" rel="noreferrer" className="text-sm font-medium hover:underline">
                          {r.author}
                        </a>
                      ) : (
                        <span className="text-sm font-medium">{r.author}</span>
                      )}
                      <span className="text-xs text-muted-foreground">{r.when}</span>
                    </div>
                  </div>
                  <Stars value={r.rating} />
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-6">{r.text}</p>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href={allHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center items-center px-5 py-3 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            {c.all}
          </a>
          <a
            href={writeHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center items-center px-5 py-3 rounded-md ring-1 ring-hairline-strong text-sm font-medium hover:bg-surface transition-colors"
          >
            {c.write}
          </a>
          {data?.found && <span className="self-center text-xs text-muted-foreground sm:ml-auto">{c.source}</span>}
        </div>
      </div>
    </section>
  );
}

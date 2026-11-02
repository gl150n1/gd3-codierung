import { createServerFn } from "@tanstack/react-start";

export type Review = {
  author: string;
  photo?: string;
  rating: number;
  text: string;
  when: string;
  uri?: string;
};

export type ReviewsResult = {
  found: boolean;
  placeId?: string;
  rating?: number;
  count?: number;
  mapsUri?: string;
  reviews: Review[];
  error?: string;
};

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";
const SEARCH_QUERY = "GD3 Codierung";
const CACHE_MS = 6 * 60 * 60 * 1000;
let cache: { at: number; lang: string; data: ReviewsResult } | null = null;

export const getGoogleReviews = createServerFn({ method: "GET" })
  .inputValidator((d: { lang: "de" | "en" }) => ({ lang: d?.lang === "en" ? "en" : "de" }))
  .handler(async ({ data }): Promise<ReviewsResult> => {
    if (cache && cache.lang === data.lang && Date.now() - cache.at < CACHE_MS) return cache.data;
    const lovableKey = process.env["LOVABLE_API_KEY"];
    const mapsKey = process.env["GOOGLE_MAPS_API_KEY"];
    if (!lovableKey || !mapsKey) return { found: false, reviews: [], error: "not_configured" };
    const headers = {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": mapsKey,
      "Content-Type": "application/json",
    };
    try {
      let placeId = process.env["GOOGLE_PLACE_ID"];
      if (!placeId) {
        const s = await fetch(`${GATEWAY_URL}/places/v1/places:searchText`, {
          method: "POST",
          headers: { ...headers, "X-Goog-FieldMask": "places.id,places.displayName" },
          body: JSON.stringify({
            textQuery: SEARCH_QUERY,
            languageCode: data.lang,
            locationBias: { circle: { center: { latitude: 49.82, longitude: 9.88 }, radius: 30000 } },
          }),
        });
        if (!s.ok) {
          console.error("Places search failed", s.status, await s.text());
          return { found: false, reviews: [], error: "search_failed" };
        }
        const sj = (await s.json()) as { places?: { id: string; displayName?: { text?: string } }[] };
        const match = sj.places?.find((p) => /gd3/i.test(p.displayName?.text ?? ""));
        placeId = match?.id;
      }
      if (!placeId) {
        const r = { found: false, reviews: [] };
        cache = { at: Date.now(), lang: data.lang, data: r };
        return r;
      }
      const d = await fetch(`${GATEWAY_URL}/places/v1/places/${encodeURIComponent(placeId)}?languageCode=${data.lang}`, {
        headers: { ...headers, "X-Goog-FieldMask": "id,rating,userRatingCount,googleMapsUri,reviews" },
      });
      if (!d.ok) {
        console.error("Place details failed", d.status, await d.text());
        return { found: false, reviews: [], error: "details_failed" };
      }
      const dj = (await d.json()) as {
        rating?: number;
        userRatingCount?: number;
        googleMapsUri?: string;
        reviews?: {
          rating?: number;
          relativePublishTimeDescription?: string;
          text?: { text?: string };
          originalText?: { text?: string };
          authorAttribution?: { displayName?: string; photoUri?: string; uri?: string };
        }[];
      };
      const result: ReviewsResult = {
        found: true,
        placeId,
        rating: dj.rating,
        count: dj.userRatingCount,
        mapsUri: dj.googleMapsUri,
        reviews: (dj.reviews ?? []).map((r) => ({
          author: r.authorAttribution?.displayName ?? "Google",
          photo: r.authorAttribution?.photoUri,
          uri: r.authorAttribution?.uri,
          rating: r.rating ?? 0,
          text: r.text?.text ?? r.originalText?.text ?? "",
          when: r.relativePublishTimeDescription ?? "",
        })),
      };
      cache = { at: Date.now(), lang: data.lang, data: result };
      return result;
    } catch (e) {
      console.error("Reviews error", e);
      return { found: false, reviews: [], error: "network" };
    }
  });

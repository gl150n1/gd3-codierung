export const googleMapsReviewsUrl = "https://maps.app.goo.gl/YsCLTxZCHw79fgZ88";

export const businessAddress = {
  "@type": "PostalAddress",
  postalCode: "12159",
  addressLocality: "Berlin",
  addressRegion: "Berlin",
  addressCountry: "DE",
} as const;

export const mobileServicePolicy = {
  city: "Berlin",
  includesSurroundings: true,
  travelCosts: "on-request",
} as const;

export const mobileServiceDescriptions = {
  de: `Mobiler Service in ${mobileServicePolicy.city} und Umgebung – Anfahrtskosten auf Anfrage.`,
  en: `Mobile service in ${mobileServicePolicy.city} and surrounding area – travel costs on request.`,
} as const;

// Central place for site-wide SEO identity — change once, applies everywhere.
// Keep this in sync with BRAND in ./constants.ts if the name/tagline change.

export const SITE_NAME = "TrailBuzz";
export const SITE_URL = "https://trailbuzz.in";
export const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

// Cities TrailBuzz trips depart from. Kept as separate, literal entries
// (rather than deduped to just "Delhi NCR") because each is a real,
// distinct way people search — "cab from Zirakpur", "tour package from
// Mohali", "trip from Delhi", "package from New Delhi" are all genuine,
// different queries worth matching on.
export const DEPARTURE_CITIES = [
  "Chandigarh",
  "Mohali",
  "Zirakpur",
  "Panchkula",
  "Haridwar",
  "Gurgaon",
  "Noida",
  "Delhi",
  "New Delhi",
  "Delhi NCR",
] as const;

// Destination regions/places TrailBuzz sells packages to.
export const DESTINATION_REGIONS = [
  "Himachal Pradesh",
  "Uttarakhand",
  "Rajasthan",
  "Amritsar",
  "Vrindavan",
  "Mathura",
  "Varanasi",
  "Ayodhya",
] as const;

const DEPARTURE_CITIES_TEXT = "Chandigarh, Mohali, Zirakpur, Panchkula, Haridwar, Gurgaon, Noida and Delhi NCR";
const DESTINATIONS_TEXT =
  "Himachal Pradesh, Uttarakhand, Rajasthan, Amritsar, Vrindavan, Mathura, Varanasi and Ayodhya";

export const DEFAULT_TITLE = "TrailBuzz — Vignettes of India | North India Tour & Trek Packages";
export const DEFAULT_DESCRIPTION = `TrailBuzz plans North India tours and treks departing from ${DEPARTURE_CITIES_TEXT} — to ${DESTINATIONS_TEXT}. Discover curated packages, destinations and travel stories.`;
export const DEFAULT_KEYWORDS = [
  "TrailBuzz",
  "North India tour packages",
  "Himachal tour package from Chandigarh",
  "Uttarakhand tour package from Delhi",
  "Rajasthan tour package from Gurgaon",
  "Amritsar tour package",
  "Vrindavan Mathura tour package",
  "Varanasi Ayodhya tour package",
  "tour package from Mohali",
  "tour package from Zirakpur",
  "tour package from Panchkula",
  "tour package from Haridwar",
  "tour package from Noida",
  "tour package from Delhi NCR",
  "trekking packages North India",
].join(", ");

/**
 * Organization/TravelAgency structured data for the site as a whole.
 * No `address` field on purpose — there's no office location to publish
 * yet. areaServed lists the departure cities; the About/Contact page
 * copy is where the destination coverage is described in prose.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_NAME,
    alternateName: "TrailBuzz — Vignettes of India",
    url: SITE_URL,
    logo: DEFAULT_IMAGE,
    image: DEFAULT_IMAGE,
    description: DEFAULT_DESCRIPTION,
    areaServed: DEPARTURE_CITIES.map((city) => ({ "@type": "City", name: city })),
    makesOffer: DESTINATION_REGIONS.map((place) => ({
      "@type": "Offer",
      itemOffered: { "@type": "TouristTrip", name: `${place} tour package` },
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

export function canonical(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}
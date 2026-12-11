/**
 * HIMAYA content. The single source for every fact and price on the site.
 * Source: business plan "[3TRL1] IR Group 4.pdf", pages 1–26, plus the build brief.
 * Every rate here is a PROPOSED rate. Do not add facts that are not in the plan.
 */

/** A proposed price. `max` makes it a range; `unit` says what it is per. */
export type Rate = {
  min: number;
  max?: number;
  unit?: string;
};

export function formatPeso(amount: number): string {
  return `₱${amount.toLocaleString("en-PH")}`;
}

export function formatRate(rate: Rate): string {
  const value =
    rate.max !== undefined ? `${formatPeso(rate.min)}–${formatPeso(rate.max)}` : formatPeso(rate.min);
  return value;
}

/* ---------- Site ---------- */

export const site = {
  name: "HIMAYA Grand Resort & Casino",
  shortName: "HIMAYA",
  meaning: "glory and splendor",
  tagline: "Where Filipino Heritage Meets Grand Luxury",
  conceptMarker: "Proposed concept · Academic project",
  locationShort: "Subic Bay Freeport Zone, Zambales",
  footerNote: "Concept website for academic purposes.",
  summary:
    "A proposed coastal resort where families, corporate delegates, wedding guests and leisure gamers share Filipino artistry, cuisine and hospitality in one place.",
  craft: "Solihiya weaves, capiz accents and local hardwood",
} as const;

/* ---------- Navigation ---------- */

export type NavItem = {
  num: string;
  label: string;
  /** Short label for the phone bottom nav. */
  short: string;
  /** Filipino sublabel, only where the meaning is certain. */
  filipino?: string;
  href: string;
};

export const nav: NavItem[] = [
  { num: "01", label: "Stay", short: "Stay", filipino: "Tuluyan", href: "/stay" },
  { num: "02", label: "Dine & Shop", short: "Dine", filipino: "Kainan, Pamilihan", href: "/dine-and-shop" },
  { num: "03", label: "Culture & Casino", short: "Culture", filipino: "Aliwan", href: "/culture-and-casino" },
  { num: "04", label: "Chapel & Events", short: "Chapel", filipino: "Kapilya, Pagdiriwang", href: "/chapel-and-events" },
  { num: "05", label: "Visit & Book", short: "Visit", href: "/visit-and-book" },
];

export const bookHref = "/visit-and-book#inquiry";

/* ---------- Stay ---------- */

export type Room = {
  id: "heritage-deluxe" | "family-suite" | "vip-villa";
  name: string;
  rate: Rate;
  description: string;
  imageId: "stay-heritage-deluxe" | "stay-family-suite" | "stay-vip-villa";
};

export const rooms: Room[] = [
  {
    id: "heritage-deluxe",
    name: "Heritage Deluxe Room",
    rate: { min: 7000, unit: "per night" },
    description:
      "A room finished in contemporary Filipino craft: solihiya weave, capiz accents and local hardwood.",
    imageId: "stay-heritage-deluxe",
  },
  {
    id: "family-suite",
    name: "Family Suite",
    rate: { min: 13000, unit: "per night" },
    description: "A spacious suite for families, in the same solihiya, capiz and hardwood finish.",
    imageId: "stay-family-suite",
  },
  {
    id: "vip-villa",
    name: "Executive VIP Villa",
    rate: { min: 20000, unit: "per night" },
    description: "A private villa with VIP butler service around the clock.",
    imageId: "stay-vip-villa",
  },
];

/** A facility line: a name, what it is, and its proposed price or access. */
export type Facility = {
  name: string;
  detail?: string;
  /** Plain access terms, e.g. "Free for hotel guests". */
  access?: string;
  rate?: Rate;
  /** Text after the rate, e.g. "for outside guests". */
  rateNote?: string;
};

export type WellnessItem = Facility & {
  imageId: "stay-pool" | "stay-gym" | "stay-playground" | "stay-spa";
};

export const wellness: WellnessItem[] = [
  {
    name: "Swimming pool",
    imageId: "stay-pool",
    detail: "A resort-style pool.",
    access: "Free for hotel guests",
    rate: { min: 350 },
    rateNote: "for outside guests",
  },
  {
    name: "Fitness gym",
    imageId: "stay-gym",
    detail: "Open 24/7.",
    access: "Free for hotel guests",
    rate: { min: 350 },
    rateNote: "for outside guests",
  },
  {
    name: "Kids' playground",
    imageId: "stay-playground",
    detail: "Supervised, indoors and outdoors.",
    access: "Free for hotel guests",
  },
  {
    name: "Spa",
    imageId: "stay-spa",
    detail: "Traditional Filipino hilot massage and indigenous botanical treatments.",
    rate: { min: 1500, max: 4000 },
  },
];

/* ---------- Dine & Shop ---------- */

export type Tenant = { name: string; detail?: string };

export const restaurants: Tenant[] = [
  { name: "Manam", detail: "Modern and classic Filipino comfort food" },
  { name: "The Aristocrat" },
  { name: "Max's" },
  { name: "Cabalen", detail: "Kapampangan and regional Filipino buffets" },
  { name: "Mary Grace Café", detail: "Merienda and pastries" },
  { name: "Jollibee" },
];

export const restaurantsAccess = "Free entry. Food and drinks are charged separately.";

export const signatureDining: Facility[] = [
  {
    name: "Fine-dining degustation restaurant",
    detail: "HIMAYA's own signature restaurant, serving a tasting menu.",
    rate: { min: 1500, max: 3500, unit: "per person" },
  },
  {
    name: "Poolside bar",
    access: "Free access. Food and drinks are charged separately.",
  },
  {
    name: "Executive lounge",
    detail: "Open 24 hours.",
    access: "Complimentary for VIP guests. Food and drinks are charged separately.",
  },
];

export type TenantGroup = { title: string; tenants: Tenant[] };

export const mall = {
  name: "Heritage Shopping Mall",
  access: "Free entry",
  description:
    "A retail promenade for leisure shoppers and for travelers who need essentials on the go.",
  groups: [
    {
      title: "Filipino craft and lifestyle",
      tenants: [
        { name: "Kultura", detail: "Souvenirs, barongs and local delicacies" },
        { name: "Tesoros", detail: "Souvenirs, barongs and local delicacies" },
        { name: "Artwork" },
        { name: "Bench" },
        { name: "Human Nature" },
      ],
    },
    {
      title: "Travel and outdoor essentials",
      tenants: [
        { name: "The Travel Club", detail: "Luggage and gear" },
        { name: "Beabi", detail: "Travel organizers and pouches" },
        { name: "Samsonite" },
        { name: "R.O.X.", detail: "Beach and outdoor wear" },
        { name: "Watsons", detail: "Personal care and pharmacy" },
      ],
    },
  ] satisfies TenantGroup[],
};

export const lineupNote =
  "Proposed line-up. Brand names are shown for the concept only; no agreement with any brand is implied.";

/* ---------- Culture & Casino ---------- */

export const theater: Facility = {
  name: "HIMAYA Grand Theater",
  detail: "Original Filipino musicals, concerts and cultural shows.",
  rate: { min: 800, max: 2500, unit: "per ticket" },
  rateNote: "depending on the production",
};

export const gallery: Facility = {
  name: "Filipino Art Gallery",
  detail: "Work by local artisans, such as copper statues, woven textiles and MassKara artworks.",
  access: "Free entry",
};

export const workshops = {
  name: "Monthly cultural workshops",
  detail: "Hands-on sessions that follow the Philippine festival calendar, taught by local artisan facilitators.",
  rate: { min: 500, max: 1500, unit: "per person, per session" } satisfies Rate,
  examples: [
    { month: "October", name: "MassKara mask-painting", origin: "MassKara is the festival of Bacolod." },
    { month: "December", name: "Parol-making" },
    { name: "Traditional pottery" },
    { name: "Culinary classes" },
  ] as { month?: string; name: string; origin?: string }[],
};

export const casino = {
  name: "Casino",
  access: "Free entry. 21 and over only.",
  detail:
    "A mass-market floor with slot machines, electronic table games and live tables, and separate VIP gaming salons.",
  regulatoryNote: "Casino operation is subject to regulatory approval.",
  responsibleGaming: "Gaming is entertainment, not a way to earn money. Set a limit before you play.",
};

/* ---------- Chapel & Events ---------- */

export const chapel = {
  name: "HIMAYA Chapel",
  access: "Free entry",
  detail: "A Catholic chapel on the resort grounds.",
  services: ["Sunday Masses", "Simbang Gabi", "Holy Week services"],
  celebrations: ["Weddings", "Baptisms", "Vow renewals"],
  packageNote: "Celebrations can be paired with room blocks and a ballroom reception.",
};

export type Venue = {
  id: "grand-ballroom" | "function-small" | "function-medium";
  name: string;
  detail: string;
  rate: Rate;
};

export const venues: Venue[] = [
  {
    id: "grand-ballroom",
    name: "Grand Ballroom",
    detail: "For corporate summits, government conferences, trade expos and wedding banquets.",
    rate: { min: 50000, max: 80000, unit: "per event" },
  },
  {
    id: "function-small",
    name: "Small function room",
    detail: "A flexible, tech-ready room for meetings and functions.",
    rate: { min: 10000, max: 15000, unit: "per event" },
  },
  {
    id: "function-medium",
    name: "Medium function room",
    detail: "A flexible, tech-ready room for meetings and functions.",
    rate: { min: 18000, max: 25000, unit: "per event" },
  },
];

/* ---------- Visit ---------- */

export const location = {
  address: [
    "Former Tourism Complex, Appari Road",
    "Cubi-Triboa District, Subic Bay Freeport Zone",
    "Zambales",
  ],
  addressOneLine:
    "Former Tourism Complex, Appari Road, Cubi-Triboa District, Subic Bay Freeport Zone, Zambales",
  lat: 14.790054,
  lng: 120.296895,
  proposalNote:
    "The site is proposed. It is subject to lease, zoning and regulatory approvals.",
  listing: {
    landArea: "53,000 square meters",
    floorArea: "6,004 square meters",
    intendedIndustry: "Commercial/Leisure",
    source: "SBMA property listing, April 2025",
  },
};

/* ---------- Home: the facility overview on navy ---------- */

export const overview: Facility[] = [
  { name: "Pool and 24/7 gym", access: "Free for hotel guests", rate: { min: 350 }, rateNote: "for outside guests" },
  { name: "Hilot spa", rate: { min: 1500, max: 4000 } },
  { name: "Filipino restaurants", detail: "Manam, Max's, Cabalen and more" },
  { name: "Degustation dinner", rate: { min: 1500, max: 3500, unit: "per person" } },
  { name: "Heritage Shopping Mall", access: "Free entry" },
  { name: "Grand Theater", rate: { min: 800, max: 2500, unit: "per ticket" } },
  { name: "Monthly workshops", rate: { min: 500, max: 1500, unit: "per session" } },
  { name: "Casino", access: "Free entry · 21+ only" },
  { name: "HIMAYA Chapel", detail: "Masses, weddings, baptisms" },
  { name: "Grand Ballroom", rate: { min: 50000, max: 80000, unit: "per event" } },
];

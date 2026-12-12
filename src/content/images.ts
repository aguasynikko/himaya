/**
 * Every photo slot on the site, defined once.
 * Drop a file at public/images/<path> (JPG or WebP; the extension may differ)
 * and it replaces the woven placeholder on the next build or dev start.
 */

export type ImageSlot = {
  id: string;
  /** Expected file under public/images/. */
  path: string;
  /** Aspect ratio of the supplied photo, width / height. */
  aspect: [number, number];
  /** Short name for the placeholder pill: "Photo to come: <name>". */
  name: string;
  alt: string;
  caption: string;
  /** AI-generated concept render rather than a real photograph. */
  aiConcept: boolean;
  page: string;
};

const slotList = [
  {
    id: "home-hero",
    path: "home/hero.jpg",
    aspect: [16, 9],
    name: "Resort grounds",
    alt: "Concept aerial view of the HIMAYA resort by the sea, with the main entrance, pool and chapel",
    caption: "Resort grounds",
    aiConcept: true,
    page: "Home",
  },
  {
    id: "stay-heritage-deluxe",
    path: "stay/heritage-deluxe.jpg",
    aspect: [4, 3],
    name: "Heritage Deluxe Room",
    alt: "Concept view of a Heritage Deluxe Room with solihiya, capiz and hardwood details",
    caption: "Heritage Deluxe Room",
    aiConcept: true,
    page: "Stay",
  },
  {
    id: "stay-family-suite",
    path: "stay/family-suite.jpg",
    aspect: [4, 3],
    name: "Family Suite",
    alt: "Concept view of a Family Suite",
    caption: "Family Suite",
    aiConcept: true,
    page: "Stay",
  },
  {
    id: "stay-vip-villa",
    path: "stay/vip-villa.jpg",
    aspect: [4, 3],
    name: "Executive VIP Villa",
    alt: "Concept view of an Executive VIP Villa",
    caption: "Executive VIP Villa",
    aiConcept: true,
    page: "Stay",
  },
  {
    id: "stay-pool",
    path: "stay/pool.jpg",
    aspect: [4, 3],
    name: "Swimming pool",
    alt: "Concept view of the HIMAYA resort-style swimming pool",
    caption: "Swimming pool",
    aiConcept: true,
    page: "Stay",
  },
  {
    id: "stay-gym",
    path: "stay/gym.jpg",
    aspect: [4, 3],
    name: "Fitness gym",
    alt: "Concept view of the HIMAYA fitness gym",
    caption: "Fitness gym",
    aiConcept: true,
    page: "Stay",
  },
  {
    id: "stay-playground",
    path: "stay/playground.jpg",
    aspect: [4, 3],
    name: "Kids' playground",
    alt: "Concept view of the HIMAYA kids' playground",
    caption: "Kids' playground",
    aiConcept: true,
    page: "Stay",
  },
  {
    id: "stay-spa",
    path: "stay/spa.jpg",
    aspect: [4, 3],
    name: "Spa",
    alt: "Concept view of a hilot treatment room in the HIMAYA spa",
    caption: "Spa",
    aiConcept: true,
    page: "Stay",
  },
  {
    id: "dine-dining-hall",
    path: "dine/dining-hall.jpg",
    aspect: [16, 9],
    name: "Dining hall",
    alt: "Filipino dining hall",
    caption: "Dining hall",
    aiConcept: true,
    page: "Dine and Shop",
  },
  {
    id: "dine-fine-dining",
    path: "dine/fine-dining.jpg",
    aspect: [4, 3],
    name: "Fine-dining degustation",
    alt: "A course from the fine-dining degustation menu",
    caption: "Fine-dining degustation",
    aiConcept: true,
    page: "Dine and Shop",
  },
  {
    id: "dine-poolside-bar",
    path: "dine/poolside-bar.jpg",
    aspect: [4, 3],
    name: "Poolside bar",
    alt: "Poolside bar",
    caption: "Poolside bar",
    aiConcept: true,
    page: "Dine and Shop",
  },
  {
    id: "shop-heritage-mall",
    path: "shop/heritage-mall.jpg",
    aspect: [4, 3],
    name: "Heritage Shopping Mall",
    alt: "Heritage Shopping Mall promenade",
    caption: "Heritage Shopping Mall",
    aiConcept: true,
    page: "Dine and Shop",
  },
  {
    id: "culture-grand-theater",
    path: "culture/grand-theater.jpg",
    aspect: [4, 3],
    name: "HIMAYA Grand Theater",
    alt: "HIMAYA Grand Theater stage",
    caption: "HIMAYA Grand Theater",
    aiConcept: true,
    page: "Culture and Casino",
  },
  {
    id: "culture-art-gallery",
    path: "culture/art-gallery.jpg",
    aspect: [4, 3],
    name: "Filipino Art Gallery",
    alt: "Filipino Art Gallery exhibition hall",
    caption: "Filipino Art Gallery",
    aiConcept: true,
    page: "Culture and Casino",
  },
  {
    id: "culture-workshop",
    path: "culture/workshop.jpg",
    aspect: [4, 3],
    name: "Cultural workshop",
    alt: "Hands-on cultural workshop",
    caption: "Monthly cultural workshop",
    aiConcept: true,
    page: "Culture and Casino",
  },
  {
    id: "culture-casino-floor",
    path: "culture/casino-floor.jpg",
    aspect: [4, 3],
    name: "Casino floor",
    alt: "Casino floor",
    caption: "Casino floor",
    aiConcept: true,
    page: "Culture and Casino",
  },
  {
    id: "chapel-chapel",
    path: "chapel/chapel.jpg",
    aspect: [3, 4],
    name: "HIMAYA Chapel",
    alt: "Concept view of the HIMAYA Chapel interior",
    caption: "HIMAYA Chapel",
    aiConcept: true,
    page: "Chapel and Events",
  },
  {
    id: "events-grand-ballroom",
    path: "events/grand-ballroom.jpg",
    aspect: [16, 9],
    name: "Grand Ballroom",
    alt: "Concept view of the Grand Ballroom set for a banquet",
    caption: "Grand Ballroom",
    aiConcept: true,
    page: "Chapel and Events",
  },
] as const satisfies readonly ImageSlot[];

export type ImageSlotId = (typeof slotList)[number]["id"];

export const imageSlots: Record<ImageSlotId, ImageSlot> = Object.fromEntries(
  slotList.map((s) => [s.id, s]),
) as Record<ImageSlotId, ImageSlot>;

export const allImageSlots: readonly ImageSlot[] = slotList;

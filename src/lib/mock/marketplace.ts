/**
 * Marketplace mock data (listings, sellers, reviews, breeder plans).
 *
 * Frontend-only: pages import from here. During API integration replace these
 * exports with fetch calls returning the same shapes.
 */
import type { Breed } from "@/lib/mock/core";
import { formatMoney } from "@/lib/mock/core";

export type ListingType = "Puppy" | "Adult" | "Stud";

export type HealthReport = {
  fileName: string;
  issuer: string;
  verifiedOn: string;
  meta: string;
};

export type Listing = {
  id: string;
  name: string;
  breed: Breed;
  /** Second line on the card, e.g. "American Bully" or "French Bulldog Puppy" */
  subtitle: string;
  type: ListingType;
  sex: "Male" | "Female";
  /** Age in months, used by the age filter */
  ageMonths: number;
  ageLabel: string;
  /** Card meta line override (e.g. "Puppy litter"); defaults to "{sex} · {ageLabel}" */
  cardMeta?: string;
  dateOfBirth: string;
  color: string;
  pattern: string;
  city: string;
  state: string;
  stateName: string;
  /** null for stud listings priced on request */
  price: number | null;
  /** e.g. stud fee shown in the inquiry summary */
  studFee?: number;
  priceFrom?: boolean;
  bpkcId: string;
  photo: string;
  /** true when the photo is a lavender cut-out (card renders it contained) */
  cutout?: boolean;
  gallery: string[];
  sellerId: string;
  verified: boolean;
  featured: boolean;
  createdAt: string;
  about: string[];
  healthReports: HealthReport[];
};

export type Seller = {
  id: string;
  kennel: string;
  owner: string;
  initials: string;
  city: string;
  stateName: string;
  avatar: string;
  cover: string;
  about: string;
  rating: number;
  reviewCount: number;
  /** Reviews from verified breeding clients ("Based on N verified breeding reviews") */
  verifiedReviewCount?: number;
  /** Rating breakdown in percent, index 0 = 5 stars … index 4 = 1 star */
  breakdown: [number, number, number, number, number];
  verified: boolean;
  premium: boolean;
};

export type SellerReview = {
  id: string;
  sellerId: string;
  author: string;
  avatar?: string;
  initials: string;
  badge: "Verified Breeder" | "Verified Client" | "Verified Buyer";
  meta: string;
  rating: number;
  body: string;
};

export type BreederPlan = {
  id: "basic" | "premium";
  name: string;
  price: number;
  features: string[];
};

const EMBARK: HealthReport = {
  fileName: "Embark DNA Genetic Panel.pdf",
  issuer: "Embark Veterinary",
  verifiedOn: "Aug 2026",
  meta: "2.4 MB • 210+ Variants Screened",
};

const OFA: HealthReport = {
  fileName: "OFA Hips & Elbows.pdf",
  issuer: "Orthopedic Foundation for Animals",
  verifiedOn: "Jun 2026",
  meta: "1.1 MB • Hips Good, Elbows Normal",
};

const IMG = "/figma/marketplace";

export const MARKETPLACE_LISTINGS: Listing[] = [
  {
    id: "lst_blue_litter",
    name: "Blue Bully Litter",
    cardMeta: "Puppy litter",
    priceFrom: true,
    breed: "American Bully",
    subtitle: "American Bully Puppies",
    type: "Puppy",
    sex: "Male",
    ageMonths: 2,
    ageLabel: "8 weeks",
    dateOfBirth: "01 Oct 2026",
    color: "Blue",
    pattern: "Tri-Color",
    city: "Atlanta",
    state: "GA",
    stateName: "Georgia",
    price: 2500,
    bpkcId: "BPKC-009821",
    photo: `${IMG}/listing-blue-bully-litter.webp`,
    gallery: [
      `${IMG}/listing-blue-bully-litter.webp`,
      `${IMG}/listing-nova.webp`,
      "/doggo-1.jpg",
      "/doggo-2.jpg",
      "/doge-1.webp",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: true,
    createdAt: "2026-12-02",
    about: [
      "A litter of three blue tri American Bully puppies, raised in our home with early socialisation and a strict health protocol.",
      "Each puppy comes with first vaccinations, a deworming schedule, a microchip and Bully Pedex registration paperwork. Prices start from $2,500.",
    ],
    healthReports: [EMBARK],
  },
  {
    id: "lst_bella_fr",
    name: "Bella",
    cardMeta: "Puppy",
    breed: "French Bulldog",
    subtitle: "French Bulldog Puppy",
    type: "Puppy",
    sex: "Female",
    ageMonths: 4,
    ageLabel: "16 weeks",
    dateOfBirth: "19 Aug 2026",
    color: "Blue",
    pattern: "Solid",
    city: "Dallas",
    state: "TX",
    stateName: "Texas",
    price: 4200,
    bpkcId: "BPKC-007710",
    photo: `${IMG}/listing-bella.webp`,
    gallery: [
      `${IMG}/listing-bella.webp`,
      "/doge-1.webp",
      "/doge-3.webp",
      "/doggo-2.jpg",
      "/doggo-1.jpg",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: true,
    createdAt: "2026-11-02",
    about: [
      "Bella is a blue French Bulldog puppy with a compact body, great ears and a cheerful personality.",
      "She is crate trained, vaccinated and ready to go home.",
    ],
    healthReports: [EMBARK],
  },
  {
    id: "lst_king",
    name: "King",
    cardMeta: "Puppy",
    breed: "English Bulldog",
    subtitle: "English Bulldog Puppy",
    type: "Puppy",
    sex: "Male",
    ageMonths: 3,
    ageLabel: "12 weeks",
    dateOfBirth: "17 Sep 2026",
    color: "Red & White",
    pattern: "Piebald",
    city: "Miami",
    state: "FL",
    stateName: "Florida",
    price: 2800,
    bpkcId: "BPKC-008812",
    photo: `${IMG}/listing-king.webp`,
    gallery: [
      `${IMG}/listing-king.webp`,
      "/doggo.webp",
      "/doggo-1.jpg",
      "/doge-1.webp",
      "/doggo-3.jpg",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: true,
    createdAt: "2026-11-20",
    about: [
      "King is a red & white English Bulldog puppy with a classic head type, a thick rope and a calm, affectionate temperament.",
      "He is vet checked, up to date on shots and comes with a full health record and Bully Pedex registration.",
    ],
    healthReports: [EMBARK, OFA],
  },
  {
    id: "lst_nova",
    name: "Nova",
    cardMeta: "Puppy",
    breed: "American Bully",
    subtitle: "American Bully Puppy",
    type: "Puppy",
    sex: "Female",
    ageMonths: 3,
    ageLabel: "11 weeks",
    dateOfBirth: "24 Sep 2026",
    color: "Blue",
    pattern: "Tri-Color",
    city: "Charlotte",
    state: "NC",
    stateName: "North Carolina",
    price: 3200,
    bpkcId: "BPKC-009870",
    photo: `${IMG}/listing-nova.webp`,
    gallery: [
      `${IMG}/listing-nova.webp`,
      "/doggo-1.jpg",
      "/doggo-2.jpg",
      "/doggo-3.jpg",
      "/doge-1.webp",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: true,
    createdAt: "2026-12-07",
    about: [
      "Nova is a blue tri American Bully puppy with a big head, short muzzle and an affectionate personality.",
      "She comes vet checked, microchipped and registered with Bully Pedex.",
    ],
    healthReports: [EMBARK],
  },
  {
    id: "lst_rocko",
    name: "BPX Rocko",
    breed: "Olde English Bulldogge",
    subtitle: "Olde English Bulldogge",
    type: "Adult",
    sex: "Male",
    ageMonths: 26,
    ageLabel: "2 years",
    dateOfBirth: "03 Oct 2024",
    color: "Fawn & White",
    pattern: "Pied",
    city: "Monroe",
    state: "GA",
    stateName: "Georgia",
    price: 4000,
    bpkcId: "BPKC-008790",
    photo: `${IMG}/listing-bpx-rocko.webp`,
    gallery: [
      `${IMG}/listing-bpx-rocko.webp`,
      "/doggo.webp",
      "/doggo-3.jpg",
      "/doge-1.webp",
      "/doggo-2.jpg",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: true,
    createdAt: "2026-11-12",
    about: [
      "BPX Rocko is an athletic Olde English Bulldogge with great stamina, a stable temperament and excellent breathing.",
      "He is fully health tested and ready to join an active family.",
    ],
    healthReports: [EMBARK, OFA],
  },
  {
    id: "lst_coco",
    name: "BPX Coco",
    breed: "French Bulldog",
    subtitle: "French Bulldog",
    type: "Stud",
    sex: "Male",
    ageMonths: 13,
    ageLabel: "1 year",
    dateOfBirth: "02 Nov 2025",
    color: "Black",
    pattern: "Solid",
    city: "Covington",
    state: "GA",
    stateName: "Georgia",
    price: null,
    studFee: 1500,
    bpkcId: "BPKC-009102",
    photo: `${IMG}/listing-bpx-coco.webp`,
    gallery: [
      `${IMG}/listing-bpx-coco.webp`,
      "/doge-3.webp",
      "/doggo-2.jpg",
      "/doggo-1.jpg",
      "/doge-2.webp",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: true,
    createdAt: "2026-11-30",
    about: [
      "BPX Coco is a compact black French Bulldog stud with a short muzzle, great ear set and a proven, easy-going temperament.",
      "Fresh chilled and frozen options are available. Stud services are offered to approved, health-tested females only.",
    ],
    healthReports: [EMBARK],
  },
  {
    id: "lst_kingston",
    name: "Kingston",
    breed: "American Bully",
    subtitle: "American Bully",
    type: "Stud",
    sex: "Male",
    ageMonths: 28,
    ageLabel: "2 Years, 4 Months",
    dateOfBirth: "12 Aug 2024",
    color: "Lilac",
    pattern: "Tri-Color",
    city: "Miami",
    state: "FL",
    stateName: "Florida",
    price: 4500,
    studFee: 1500,
    bpkcId: "BPKC-009821",
    photo: `${IMG}/kingston.webp`,
    gallery: [
      `${IMG}/kingston.webp`,
      `${IMG}/kingston-side.webp`,
      `${IMG}/kingston-head.webp`,
      `${IMG}/kingston-run.webp`,
      `${IMG}/kingston-shirt.webp`,
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: false,
    createdAt: "2026-10-30",
    about: [
      "Kingston is an exceptional Lilac Tri American Bully, representing the pinnacle of our breeding program at Ironclad Bullies. He boasts incredibly correct structure, massive bone density, and a perfectly blocky head type, all wrapped in a stunning and rare lilac tri-color coat.",
      "He is fully health tested and cleared for genetic markers. Kingston is a proven producer, passing down his structural integrity and calm, confident temperament to his offspring. We are offering limited stud services to approved females only.",
    ],
    healthReports: [EMBARK],
  },
  {
    id: "lst_bruno",
    name: "Bruno",
    breed: "American Bully",
    subtitle: "American Bully",
    type: "Stud",
    sex: "Male",
    ageMonths: 40,
    ageLabel: "3 years",
    dateOfBirth: "12 Jan 2023",
    color: "Lilac Tri",
    pattern: "Tri-Color",
    city: "Dallas",
    state: "TX",
    stateName: "Texas",
    price: null,
    studFee: 2500,
    bpkcId: "BPKC-004829",
    photo: "/doge-2.webp",
    gallery: [
      "/doge-2.webp",
      "/doggo-1.jpg",
      "/doggo-3.jpg",
      "/doge-1.webp",
      "/doggo-2.jpg",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: false,
    createdAt: "2026-09-18",
    about: [
      "Bruno is a lilac tri American Bully with an impressive frame and a gentle, people-loving temperament.",
      "He is fully health tested and comes from a champion pedigree. Stud services are offered to approved, health-tested females.",
    ],
    healthReports: [EMBARK, OFA],
  },
  {
    id: "lst_luna",
    name: "BPX Luna",
    breed: "French Bulldog",
    subtitle: "French Bulldog",
    type: "Puppy",
    sex: "Female",
    ageMonths: 2,
    ageLabel: "10 weeks",
    dateOfBirth: "01 Oct 2026",
    color: "Blue",
    pattern: "Solid",
    city: "Atlanta",
    state: "GA",
    stateName: "Georgia",
    price: 3200,
    bpkcId: "BPKC-009834",
    photo: "/doge-3.webp",
    gallery: [
      "/doge-3.webp",
      "/doge-1.webp",
      "/doggo-2.jpg",
      "/doggo-3.jpg",
      "/doge-2.webp",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: false,
    createdAt: "2026-11-28",
    about: [
      "BPX Luna is a playful blue French Bulldog puppy with a sweet temperament, raised in our home around children and other dogs.",
      "She is vet checked, up to date on shots and ready for her new family with a full health record.",
    ],
    healthReports: [EMBARK],
  },
  {
    id: "lst_bella",
    name: "BPX Bella",
    breed: "American Bully",
    subtitle: "American Bully",
    type: "Puppy",
    sex: "Female",
    ageMonths: 3,
    ageLabel: "12 weeks",
    dateOfBirth: "17 Sep 2026",
    color: "Chocolate",
    pattern: "Tri-Color",
    city: "Social Circle",
    state: "GA",
    stateName: "Georgia",
    price: 2800,
    bpkcId: "BPKC-009840",
    photo: "/doggo-2.jpg",
    gallery: [
      "/doggo-2.jpg",
      "/doge-2.webp",
      "/doggo-1.jpg",
      "/doge-3.webp",
      "/doggo-3.jpg",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: false,
    createdAt: "2026-12-05",
    about: [
      "BPX Bella is a chocolate tri American Bully female with a wide chest, short back and a loving, laid-back personality.",
      "She has been raised with early neurological stimulation and socialised with kids and other pets.",
    ],
    healthReports: [EMBARK],
  },
  {
    id: "lst_thor",
    name: "Thor",
    breed: "English Bulldog",
    subtitle: "English Bulldog Stud",
    type: "Stud",
    sex: "Male",
    ageMonths: 41,
    ageLabel: "3 years",
    dateOfBirth: "21 Jun 2023",
    color: "Red & White",
    pattern: "Piebald",
    city: "Atlanta",
    state: "GA",
    stateName: "Georgia",
    price: null,
    studFee: 2000,
    bpkcId: "BPKC-007711",
    photo: "/doggo.webp",
    gallery: [
      "/doggo.webp",
      "/doggo-1.jpg",
      "/doggo-2.jpg",
      "/doge-2.webp",
      "/doggo-3.jpg",
    ],
    sellerId: "sel_ironclad",
    verified: true,
    featured: false,
    createdAt: "2026-10-11",
    about: [
      "Thor is a proven English Bulldog stud with a classic rope, deep chest and excellent breathing.",
      "Stud services are available to approved, health-tested females.",
    ],
    healthReports: [EMBARK, OFA],
  },
  {
    id: "lst_luna_ab",
    name: "Luna",
    breed: "American Bully",
    subtitle: "American Bully",
    type: "Adult",
    sex: "Female",
    ageMonths: 39,
    ageLabel: "3 years",
    dateOfBirth: "03 Sep 2023",
    color: "Tri Merle",
    pattern: "Merle",
    city: "Charlotte",
    state: "NC",
    stateName: "North Carolina",
    price: 3800,
    bpkcId: "BPKC-007712",
    photo: "/doge-1.webp",
    gallery: [
      "/doge-1.webp",
      "/doggo-2.jpg",
      "/doggo-3.jpg",
      "/doggo-1.jpg",
      "/doge-3.webp",
    ],
    sellerId: "sel_ironclad",
    verified: false,
    featured: false,
    createdAt: "2026-08-21",
    about: [
      "Luna is a tri merle American Bully female with a sweet, loyal temperament and a striking coat.",
      "She is spayed and looking for a loving companion home.",
    ],
    healthReports: [EMBARK],
  },
];

export const MARKETPLACE_SELLERS: Seller[] = [
  {
    id: "sel_ironclad",
    kennel: "Ironclad Bullies",
    owner: "John Kane",
    initials: "IB",
    city: "Dallas",
    stateName: "Texas",
    avatar: `${IMG}/ironclad-logo.webp`,
    cover: `${IMG}/ironclad-cover.webp`,
    about:
      "We specialize in high-quality American Bully puppies with excellent bloodlines. Health, temperament and structure are our priority. All puppies come ABKC registered, dewormed, and microchipped with a full comprehensive 1-year health guarantee.",
    rating: 4.9,
    reviewCount: 48,
    verifiedReviewCount: 28,
    breakdown: [88, 10, 2, 0, 0],
    verified: true,
    premium: true,
  },
  {
    id: "sel_lonestar",
    kennel: "Lone Star Bullies",
    owner: "Sarah Williams",
    initials: "SW",
    city: "Dallas",
    stateName: "Texas",
    avatar: "/doge-2.webp",
    cover: "/doggo-2.jpg",
    about:
      "Family-run kennel raising American Bullies and French Bulldogs with a focus on health testing, temperament and lifelong owner support.",
    rating: 4.8,
    reviewCount: 31,
    breakdown: [82, 14, 4, 0, 0],
    verified: true,
    premium: true,
  },
  {
    id: "sel_peach",
    kennel: "Peach State Bulldogs",
    owner: "Robert Wilson",
    initials: "RW",
    city: "Monroe",
    stateName: "Georgia",
    avatar: "/doggo.webp",
    cover: "/doggo-3.jpg",
    about:
      "English and Olde English Bulldogge breeder dedicated to healthy, athletic dogs with great breathing and stable temperaments.",
    rating: 4.7,
    reviewCount: 19,
    breakdown: [76, 18, 6, 0, 0],
    verified: true,
    premium: false,
  },
  {
    id: "sel_queencity",
    kennel: "Queen City Kennel",
    owner: "Jessica Miller",
    initials: "JM",
    city: "Charlotte",
    stateName: "North Carolina",
    avatar: "/doge-1.webp",
    cover: "/doge-3.webp",
    about:
      "Small hobby kennel producing a few carefully planned American Bully litters each year.",
    rating: 4.6,
    reviewCount: 12,
    breakdown: [70, 22, 8, 0, 0],
    verified: false,
    premium: false,
  },
];

export const SELLER_REVIEWS: SellerReview[] = [
  {
    id: "rev_1",
    sellerId: "sel_ironclad",
    author: "Elena Rostova",
    avatar: "/doggo-2.jpg",
    initials: "ER",
    badge: "Verified Breeder",
    meta: "2 weeks ago • Verified Stud Client",
    rating: 5,
    body: "Kingston produced an extraordinary litter of 8 healthy, active pups! Exceptional bone structure and head size just like his sire. John made the AI shipping process seamless and arrived next-day in perfect condition.",
  },
  {
    id: "rev_2",
    sellerId: "sel_ironclad",
    author: "David Kim",
    initials: "DK",
    badge: "Verified Client",
    meta: "2 months ago • Progesterone & Breeding",
    rating: 5,
    body: "Super communicative breeder, provided all progesterone testing coordination and semen analysis certificates. High motility and great results.",
  },
  {
    id: "rev_3",
    sellerId: "sel_ironclad",
    author: "Marcus Vance",
    avatar: "/doggo.webp",
    initials: "MV",
    badge: "Verified Buyer",
    meta: "3 months ago • American Bully Puppy",
    rating: 5,
    body: "Purchased a lilac pocket bully male from Ironclad. The flight nanny delivery was directly to Chicago O'Hare with zero stress. Full pedigree paperwork and shot records were completely verified. Would 100% deal with John again!",
  },
  {
    id: "rev_4",
    sellerId: "sel_ironclad",
    author: "Tasha Green",
    initials: "TG",
    badge: "Verified Buyer",
    meta: "4 months ago • French Bulldog Puppy",
    rating: 4,
    body: "Our puppy arrived healthy and happy. Communication was great throughout, pickup took a little longer than planned but John kept us updated the whole time.",
  },
  {
    id: "rev_5",
    sellerId: "sel_ironclad",
    author: "Carlos Mendez",
    avatar: "/doge-1.webp",
    initials: "CM",
    badge: "Verified Client",
    meta: "5 months ago • Stud Service",
    rating: 5,
    body: "Professional from start to finish. Contract terms were clear and the stud was exactly as described in the listing.",
  },
  {
    id: "rev_6",
    sellerId: "sel_ironclad",
    author: "Amy Chen",
    initials: "AC",
    badge: "Verified Buyer",
    meta: "1 month ago • French Bulldog Puppy",
    rating: 5,
    body: "Sarah was amazing to work with. Our Frenchie is healthy, social and came with all of her records.",
  },
  {
    id: "rev_7",
    sellerId: "sel_ironclad",
    author: "Brian Lee",
    initials: "BL",
    badge: "Verified Buyer",
    meta: "2 months ago • English Bulldog",
    rating: 4,
    body: "Great dog and honest breeder. Would recommend to anyone looking for a healthy bulldog.",
  },
];

export const BREEDER_PLANS: BreederPlan[] = [
  { id: "basic", name: "Basic Breeder", price: 0, features: [] },
  {
    id: "premium",
    name: "Premium Breeder",
    price: 29,
    features: ["Video calls (planned)"],
  },
];

/* ---------- helpers ---------- */

/** The six demo listings every V2 browse view shows; the rest belong to seller profiles and the dashboard. */
export const DEMO_MARKETPLACE_LISTINGS = MARKETPLACE_LISTINGS.slice(0, 6);

export function findListing(id: string) {
  return MARKETPLACE_LISTINGS.find((l) => l.id === id);
}

export function findSeller(id: string) {
  return MARKETPLACE_SELLERS.find((s) => s.id === id);
}

export function findPlan(id: string | null | undefined) {
  return BREEDER_PLANS.find((p) => p.id === id);
}

export function listingsBySeller(sellerId: string) {
  return MARKETPLACE_LISTINGS.filter((l) => l.sellerId === sellerId);
}

export function reviewsBySeller(sellerId: string) {
  return SELLER_REVIEWS.filter((r) => r.sellerId === sellerId);
}

/** Card price text: "$4,200", "From $2,500" or "Stud Service". */
export function listingPriceLabel(l: Listing) {
  if (l.price == null) return "Stud Service";
  return `${l.priceFrom ? "From " : ""}${formatMoney(l.price)}`;
}

export function listingLocation(l: Listing) {
  return `${l.city}, ${l.state}`;
}

export const LISTING_TYPE_LABEL: Record<ListingType, string> = {
  Puppy: "Puppy",
  Adult: "Adult",
  Stud: "Stud",
};

export const AGE_OPTIONS = [
  { value: "u6m", label: "Under 6 months", test: (m: number) => m < 6 },
  {
    value: "6-12m",
    label: "6 – 12 months",
    test: (m: number) => m >= 6 && m <= 12,
  },
  {
    value: "1-3y",
    label: "1 – 3 years",
    test: (m: number) => m > 12 && m <= 36,
  },
  { value: "3y+", label: "3+ years", test: (m: number) => m > 36 },
] as const;

export const LOCATION_OPTIONS = Array.from(
  new Set(MARKETPLACE_LISTINGS.map((l) => l.stateName)),
).sort();

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

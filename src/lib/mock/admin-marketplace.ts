/**
 * Mock data for the marketplace admin panel (`/admin/marketplace/*`).
 * Shapes mirror what the API will return later; pages only import from here.
 */
import { DOG_PHOTOS } from "./core";

/* ---------------- Overview ---------------- */

export const MP_STATS = {
  totalUsers: 1248,
  registeredListings: 856,
  totalRevenue: 24580,
};

/** Monthly marketplace revenue (Revenue Overview bar chart, Aug highlighted). */
export const MP_REVENUE = [
  72_560.4, 42_920.1, 63_400.75, 83_874.2, 64_375.5, 59_010.3, 49_744.8,
  84_849.93, 66_326.1, 79_006.6, 64_375.5, 44_867.2,
];

export type ActivityItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  tone?: "danger";
  href: string;
};

export const MP_ACTIVITY: ActivityItem[] = [
  {
    id: "a1",
    title: "Marcus Vance upgraded to Premium Plan",
    detail: "Subscription renewal: Annual tier",
    time: "2m ago",
    href: "/admin/marketplace/subscriptions",
  },
  {
    id: "a2",
    title: 'New listing "Ironclads Titan" submitted',
    detail: "Stud service listing awaiting review",
    time: "14m ago",
    href: "/admin/marketplace/listings/lst_207",
  },
  {
    id: "a3",
    title: "Flagged external link violation",
    detail: "Unapproved payment URL sent by John Smith in direct message",
    time: "32m ago",
    tone: "danger",
    href: "/admin/marketplace/messages/thr_1",
  },
  {
    id: "a4",
    title: "Sarah Williams renewed Premium Plan",
    detail: "Subscription renewal: Monthly tier",
    time: "1h ago",
    href: "/admin/marketplace/subscriptions",
  },
];

/* ---------------- Users ---------------- */

export type MpUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  kennel: string;
  subscription: "Basic" | "Premium";
  status: "Active" | "Suspended";
  joined: string;
  memberSince: string;
  address: string;
  state: string;
  city: string;
  mailingAddress: string;
  rating: number;
  reviews: number;
  activeListings: number;
  studServices: number;
  verified: boolean;
  /** % of 5/4/3/2/1-star reviews */
  ratingBreakdown: [number, number, number, number, number];
};

const u = (
  id: string,
  name: string,
  kennel: string,
  city: string,
  state: string,
  subscription: MpUser["subscription"],
  status: MpUser["status"],
  joined: string,
  i: number,
  extra: Partial<MpUser> = {},
): MpUser => ({
  id,
  name,
  email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`,
  phone: `+1 (${200 + i * 37}) 555-01${(10 + i * 7).toString().slice(-2)}`,
  avatar: DOG_PHOTOS[i % DOG_PHOTOS.length],
  kennel,
  subscription,
  status,
  joined,
  memberSince: joined.replace(/^(\w+) \d+, (\d+)$/, "$1 $2"),
  address: `${1200 + i * 113} Main St. ${city}, ${state}`,
  state,
  city,
  mailingAddress: `PO Box ${400 + i * 21}, ${city}, ${state}`,
  rating: 4.9,
  reviews: 28,
  activeListings: 3 + (i % 9),
  studServices: 1 + (i % 4),
  verified: status === "Active",
  ratingBreakdown: [88, 10, 2, 0, 0],
  ...extra,
});

export const MP_USERS: MpUser[] = [
  u(
    "mpu_1",
    "John Smith",
    "John's Bully Kennel",
    "Dallas",
    "TX",
    "Basic",
    "Active",
    "Oct 12, 2023",
    0,
    {
      email: "john.smith@bullykennel.com",
      phone: "+1 (213) 555-0192",
      activeListings: 12,
      studServices: 4,
    },
  ),
  u(
    "mpu_2",
    "Sarah Williams",
    "Lone Star Bullies",
    "Austin",
    "TX",
    "Premium",
    "Active",
    "Feb 03, 2025",
    1,
  ),
  u(
    "mpu_3",
    "Mike Johnson",
    "Royal Kennels",
    "Atlanta",
    "GA",
    "Basic",
    "Active",
    "Jan 12, 2025",
    2,
  ),
  u(
    "mpu_4",
    "Robert Wilson",
    "Apex Kennels",
    "Monroe",
    "GA",
    "Basic",
    "Suspended",
    "Mar 30, 2025",
    3,
    { rating: 3.8, reviews: 9, ratingBreakdown: [40, 30, 20, 5, 5] },
  ),
  u(
    "mpu_5",
    "Marcus Vance",
    "Vance Elite Bullies",
    "Los Angeles",
    "CA",
    "Premium",
    "Active",
    "Apr 22, 2025",
    4,
  ),
  u(
    "mpu_6",
    "Jessica Miller",
    "Queen City Kennel",
    "Charlotte",
    "NC",
    "Basic",
    "Active",
    "Mar 08, 2025",
    5,
  ),
  u(
    "mpu_7",
    "David Brown",
    "Apex Muscle Bully Line",
    "Miami",
    "FL",
    "Basic",
    "Active",
    "Feb 21, 2025",
    6,
  ),
  u(
    "mpu_8",
    "Elena Rostova",
    "—",
    "Houston",
    "TX",
    "Basic",
    "Active",
    "Apr 02, 2025",
    7,
    { activeListings: 0, studServices: 0 },
  ),
  u(
    "mpu_9",
    "Andre Collins",
    "Ironborn Pits",
    "Atlanta",
    "GA",
    "Premium",
    "Active",
    "Dec 14, 2024",
    8,
  ),
  u(
    "mpu_10",
    "Tasha Greene",
    "Magic City Bullies",
    "Birmingham",
    "AL",
    "Basic",
    "Suspended",
    "Nov 02, 2024",
    9,
  ),
  u(
    "mpu_11",
    "Carlos Rivera",
    "Sunset Bully Co.",
    "Phoenix",
    "AZ",
    "Premium",
    "Active",
    "Jan 28, 2025",
    10,
  ),
  u(
    "mpu_12",
    "Hannah Lee",
    "Pacific Pocket Bullies",
    "Seattle",
    "WA",
    "Basic",
    "Active",
    "Mar 15, 2025",
    11,
  ),
  u(
    "mpu_13",
    "Kevin Brooks",
    "Brooks Bully Ranch",
    "Nashville",
    "TN",
    "Basic",
    "Active",
    "Apr 05, 2025",
    12,
  ),
];

export const findMpUser = (id: string) => MP_USERS.find((x) => x.id === id);

/* ---------------- Listings ---------------- */

export type ListingStatus = "Under Review" | "Approved" | "Rejected";
export type ListingCategory = "Puppy" | "Stud" | "Adult";

export type ListingDoc = { name: string; meta: string };

export type MpListing = {
  id: string;
  name: string;
  bpkcId: string;
  photo: string;
  photos: string[];
  category: ListingCategory;
  breed: string;
  breedDetail: string;
  price: number;
  submitted: string;
  status: ListingStatus;
  sex: "Male" | "Female";
  color: string;
  dateOfBirth: string;
  location: string;
  about: string;
  sellerId: string;
  verified: boolean;
  docs: ListingDoc[];
  rejectReason?: string;
};

const DOCS: ListingDoc[] = [
  {
    name: "Embark DNA Genetic Panel.pdf",
    meta: "Embark Veterinary • Verified Aug 2025 • 2.4 MB • 210+ Variants Screened",
  },
  {
    name: "OFA Hips & Elbows Certificate.pdf",
    meta: "Orthopedic Foundation for Animals • 1.1 MB • Hips: Good, Elbows: Normal",
  },
  {
    name: "Cardiac Evaluation Report.pdf",
    meta: "Board-certified cardiologist • 860 KB • Normal auscultation",
  },
  {
    name: "Brucellosis Negative Lab Result.pdf",
    meta: "IDEXX Laboratories • 420 KB • Negative",
  },
];

const photosFrom = (i: number) =>
  [0, 1, 2, 3].map((k) => DOG_PHOTOS[(i + k) % DOG_PHOTOS.length]);

const l = (
  id: string,
  name: string,
  category: ListingCategory,
  breed: string,
  price: number,
  submitted: string,
  status: ListingStatus,
  sellerId: string,
  i: number,
  extra: Partial<MpListing> = {},
): MpListing => ({
  id,
  name,
  bpkcId: `#BPKC-${(9821 + i * 37).toString().padStart(6, "0")}`,
  photo: DOG_PHOTOS[i % DOG_PHOTOS.length],
  photos: photosFrom(i),
  category,
  breed,
  breedDetail: `${breed} (Standard)`,
  price,
  submitted,
  status,
  sex: i % 2 === 0 ? "Male" : "Female",
  color: [
    "Blue Brindle",
    "Lilac Tri",
    "Fawn",
    "Chocolate Merle",
    "Blue Fawn",
    "Black Tri",
  ][i % 6],
  dateOfBirth: "Jan 14, 2022 (2 yrs)",
  location: "Los Angeles, CA",
  about:
    "Strong, healthy American Bully with registered pedigree and detailed lineage information. 4-panel health clear (NCL, HUU, CRD4 clear). Excellent temperament, great with families and other dogs. Proven producer with consistent structure and color.",
  sellerId,
  verified: status === "Approved",
  docs: DOCS,
  ...extra,
});

export const MP_LISTINGS: MpListing[] = [
  l(
    "lst_201",
    "Kingston",
    "Stud",
    "American Bully",
    1500,
    "Apr 24, 2025",
    "Under Review",
    "mpu_1",
    0,
    { location: "Dallas, TX", verified: true },
  ),
  l(
    "lst_202",
    "Thor",
    "Puppy",
    "English Bulldog",
    2800,
    "Apr 23, 2025",
    "Under Review",
    "mpu_3",
    1,
  ),
  l(
    "lst_203",
    "Bella",
    "Stud",
    "French Bulldog",
    1200,
    "Apr 22, 2025",
    "Approved",
    "mpu_2",
    2,
  ),
  l(
    "lst_204",
    "Max",
    "Adult",
    "Olde English Bulldogge",
    900,
    "Apr 22, 2025",
    "Under Review",
    "mpu_7",
    3,
  ),
  l(
    "lst_205",
    "Luna",
    "Puppy",
    "American Bully",
    3200,
    "Apr 21, 2025",
    "Under Review",
    "mpu_6",
    4,
  ),
  l(
    "lst_206",
    "Bella Luna",
    "Puppy",
    "American Bully",
    2400,
    "Apr 20, 2025",
    "Approved",
    "mpu_7",
    5,
    { location: "Miami, FL" },
  ),
  l(
    "lst_207",
    "Ironclads Titan",
    "Stud",
    "American Bully",
    2000,
    "Apr 20, 2025",
    "Under Review",
    "mpu_9",
    6,
    { location: "Atlanta, GA" },
  ),
  l(
    "lst_208",
    "King's Legacy",
    "Stud",
    "American Bully",
    1800,
    "Apr 18, 2025",
    "Approved",
    "mpu_2",
    7,
  ),
  l(
    "lst_209",
    "Rex",
    "Puppy",
    "American Bully",
    2100,
    "Apr 16, 2025",
    "Rejected",
    "mpu_4",
    8,
    {
      rejectReason: "Pedigree documents could not be verified.",
    },
  ),
  l(
    "lst_210",
    "Titan Reign",
    "Adult",
    "American Bully",
    1100,
    "Apr 14, 2025",
    "Approved",
    "mpu_9",
    9,
    { location: "Atlanta, GA" },
  ),
  l(
    "lst_211",
    "Duchess",
    "Puppy",
    "French Bulldog",
    3500,
    "Apr 12, 2025",
    "Approved",
    "mpu_5",
    10,
  ),
  l(
    "lst_212",
    "Brutus",
    "Stud",
    "Boerboel",
    1600,
    "Apr 10, 2025",
    "Under Review",
    "mpu_11",
    11,
  ),
  l(
    "lst_213",
    "Nala",
    "Puppy",
    "American Bully",
    2600,
    "Apr 09, 2025",
    "Approved",
    "mpu_1",
    12,
  ),
  l(
    "lst_214",
    "Zeus",
    "Stud",
    "American Bully",
    2500,
    "Apr 06, 2025",
    "Approved",
    "mpu_1",
    13,
  ),
];

export const findListing = (id: string) => MP_LISTINGS.find((x) => x.id === id);

/* ---------------- Featured dogs ---------------- */

export type FeaturedStatus = "Under Review" | "Approved";
export type FeaturedRequest = {
  id: string;
  listingId: string;
  requested: string;
  status: FeaturedStatus;
};

export const MP_FEATURED: FeaturedRequest[] = [
  {
    id: "ftr_1",
    listingId: "lst_201",
    requested: "Apr 24, 2025",
    status: "Under Review",
  },
  {
    id: "ftr_2",
    listingId: "lst_203",
    requested: "Apr 22, 2025",
    status: "Approved",
  },
  {
    id: "ftr_3",
    listingId: "lst_206",
    requested: "Apr 21, 2025",
    status: "Approved",
  },
  {
    id: "ftr_4",
    listingId: "lst_208",
    requested: "Apr 19, 2025",
    status: "Under Review",
  },
  {
    id: "ftr_5",
    listingId: "lst_210",
    requested: "Apr 15, 2025",
    status: "Approved",
  },
  {
    id: "ftr_6",
    listingId: "lst_211",
    requested: "Apr 13, 2025",
    status: "Under Review",
  },
  {
    id: "ftr_7",
    listingId: "lst_213",
    requested: "Apr 10, 2025",
    status: "Approved",
  },
];

/* ---------------- Messages & link moderation ---------------- */

export type ThreadFlag =
  | "External Link Detected"
  | "Clean • Verified Premium"
  | "Under Review"
  | "Normal";
export type ChatMessage = {
  id: string;
  from: "buyer" | "seller";
  time: string;
  text: string;
  link?: string;
  after?: string;
};

export type MessageThread = {
  id: string;
  sellerId: string;
  sellerPlan: "BASIC" | "PREMIUM";
  buyer: string;
  buyerLabel: string;
  recipientPrefix: "To Buyer" | "To Kennel";
  listing: string;
  listingSub: string;
  price: number;
  deposit: number;
  time: string;
  date: string;
  flag: ThreadFlag;
  messages: ChatMessage[];
  /** `summary` is the one-line description shown in the red "External Link Detected" box. */
  violation?: { link: string; rule: string; summary: string };
};

export const MP_THREADS: MessageThread[] = [
  {
    id: "thr_1",
    sellerId: "mpu_1",
    sellerPlan: "BASIC",
    buyer: "Elena Rostova",
    buyerLabel: "VERIFIED BUYER",
    recipientPrefix: "To Buyer",
    listing: "American Bully Puppy",
    listingSub: "Pocket Bully Female",
    price: 3200,
    deposit: 500,
    time: "12m ago",
    date: "MON, OCT 28",
    flag: "External Link Detected",
    messages: [
      {
        id: "m1",
        from: "buyer",
        time: "10:14 AM",
        text: "Hi John, is the puppy still available? Can we discuss health clearances?",
      },
      {
        id: "m2",
        from: "seller",
        time: "10:22 AM",
        text: "Yes, she's available! Join me on Zoom: ",
        link: "https://zoom.us/j/982341829",
        after: " to discuss payment directly and see her live right now.",
      },
    ],
    violation: {
      link: "zoom.us/j/982341829",
      summary: "Prohibited video/off-platform communication link",
      rule: "Basic plan accounts cannot route buyer communications or payments off-platform without escrow protection or Stud Registry authorization.",
    },
  },
  {
    id: "thr_2",
    sellerId: "mpu_2",
    sellerPlan: "PREMIUM",
    buyer: "Marcus Vance",
    buyerLabel: "VERIFIED BUYER",
    recipientPrefix: "To Buyer",
    listing: "King's Legacy Stud",
    listingSub: "Stud Service • Standard",
    price: 1800,
    deposit: 300,
    time: "45m ago",
    date: "MON, OCT 28",
    flag: "Clean • Verified Premium",
    messages: [
      {
        id: "m1",
        from: "buyer",
        time: "9:40 AM",
        text: "Hello Sarah, what are the stud terms for King's Legacy?",
      },
      {
        id: "m2",
        from: "seller",
        time: "9:52 AM",
        text: "Thanks for reaching out! Terms and the contract are attached to the listing. Deposit goes through Bully Pedex escrow.",
      },
    ],
  },
  {
    id: "thr_3",
    sellerId: "mpu_3",
    sellerPlan: "BASIC",
    buyer: "David Miller",
    buyerLabel: "BUYER",
    recipientPrefix: "To Buyer",
    listing: "French Bulldog Puppy",
    listingSub: "Blue Fawn Male",
    price: 2800,
    deposit: 400,
    time: "2h ago",
    date: "MON, OCT 28",
    flag: "Under Review",
    messages: [
      {
        id: "m1",
        from: "buyer",
        time: "8:05 AM",
        text: "Can I pay the rest in cash at pickup?",
      },
      {
        id: "m2",
        from: "seller",
        time: "8:20 AM",
        text: "Let's keep everything on the platform. I can send an invoice through checkout.",
      },
    ],
  },
  {
    id: "thr_4",
    sellerId: "mpu_4",
    sellerPlan: "BASIC",
    buyer: "Apex Kennels",
    buyerLabel: "KENNEL",
    recipientPrefix: "To Kennel",
    listing: "Micro Exotic Stud Inquiries",
    listingSub: "Stud Service • Micro",
    price: 1500,
    deposit: 250,
    time: "Yesterday",
    date: "SUN, OCT 27",
    flag: "External Link Detected",
    messages: [
      {
        id: "m1",
        from: "buyer",
        time: "6:12 PM",
        text: "Is your stud still available for December?",
      },
      {
        id: "m2",
        from: "seller",
        time: "6:30 PM",
        text: "Yes — pay the deposit here first: ",
        link: "https://paypal.me/rwilsonbullies",
        after: " and I'll lock the date.",
      },
    ],
    violation: {
      link: "paypal.me/rwilsonbullies",
      summary: "Prohibited off-platform payment link",
      rule: "Payments must be processed through Bully Pedex checkout. Personal payment links are prohibited for all plans.",
    },
  },
  {
    id: "thr_5",
    sellerId: "mpu_6",
    sellerPlan: "BASIC",
    buyer: "Kevin Brooks",
    buyerLabel: "BUYER",
    recipientPrefix: "To Buyer",
    listing: "Luna",
    listingSub: "American Bully Puppy",
    price: 3200,
    deposit: 500,
    time: "2d ago",
    date: "SAT, OCT 26",
    flag: "External Link Detected",
    messages: [
      {
        id: "m1",
        from: "buyer",
        time: "1:02 PM",
        text: "Do you have more videos of Luna?",
      },
      {
        id: "m2",
        from: "seller",
        time: "1:15 PM",
        text: "Sure, check her full gallery here: ",
        link: "https://bit.ly/luna-pups",
        after: "",
      },
    ],
    violation: {
      link: "bit.ly/luna-pups",
      summary: "Unverified shortened link",
      rule: "Shortened and unverified links are blocked to protect buyers from phishing and off-platform sales.",
    },
  },
  {
    id: "thr_6",
    sellerId: "mpu_5",
    sellerPlan: "PREMIUM",
    buyer: "Hannah Lee",
    buyerLabel: "VERIFIED BUYER",
    recipientPrefix: "To Buyer",
    listing: "Duchess",
    listingSub: "French Bulldog Puppy",
    price: 3500,
    deposit: 500,
    time: "3d ago",
    date: "FRI, OCT 25",
    flag: "Normal",
    messages: [
      {
        id: "m1",
        from: "buyer",
        time: "4:40 PM",
        text: "Is Duchess microchipped?",
      },
      {
        id: "m2",
        from: "seller",
        time: "4:55 PM",
        text: "Yes, chipped and vaccinated. Records are on the listing.",
      },
    ],
  },
];

/* ---------------- Reports & violations ---------------- */

export type ReportStatus =
  | "Action Required"
  | "Under Review"
  | "Resolved"
  | "Dismissed";

export type ViolationReport = {
  id: string;
  code: string;
  listingId: string;
  dogName: string;
  kind: "STUD" | "PUPPY" | "ADULT";
  kindLabel: string;
  sellerLine: string;
  summary: string;
  claim: string;
  time: string;
  status: ReportStatus;
  profileLine: string;
  price: number;
  evidence: { name: string; meta: string; kind: "pdf" | "image" }[];
  note?: string;
};

export const MP_REPORTS: ViolationReport[] = [
  {
    id: "rep_84",
    code: "#REP-2026-084",
    listingId: "lst_201",
    dogName: "Kingston",
    kind: "STUD",
    kindLabel: "STUD SERVICE",
    sellerLine: "John's Bully Kennel • Dallas, TX",
    summary:
      '"Inquiry regarding stud fee deposit: Seller insisted on crypto wire transfer outside platform escrow before showing registration papers."',
    claim:
      '"Seller contacted me via off-platform direct message asking for an unlisted $500 wire transfer deposit to lock in stud service for December 2026, refusing to provide registration papers until payment was received."',
    time: "Today, 10:24 AM",
    status: "Action Required",
    profileLine: "American Bully • Pocket Class • Age: 2.4 yrs",
    price: 1500,
    evidence: [
      {
        name: "ABKC_Pedigree_Kingston.pdf",
        meta: "2.4 MB • Official Scan",
        kind: "pdf",
      },
      {
        name: "Chat_Log_Wire_Offer.png",
        meta: "840 KB • Screenshot Proof",
        kind: "image",
      },
    ],
  },
  {
    id: "rep_83",
    code: "#REP-2026-083",
    listingId: "lst_206",
    dogName: "Bella Luna",
    kind: "PUPPY",
    kindLabel: "PUPPY",
    sellerLine: "Apex Muscle Bully Line • Miami, FL",
    summary:
      '"Duplicate microchip registration number #98514100234 matches an existing active registry dog profile in California."',
    claim:
      '"The microchip number on this listing matches a dog I already own and registered. I believe the listing is using copied paperwork."',
    time: "Yesterday, 04:15 PM",
    status: "Under Review",
    profileLine: "American Bully • Standard • Age: 0.4 yrs",
    price: 2400,
    evidence: [
      {
        name: "Microchip_Registration.pdf",
        meta: "1.2 MB • Official Scan",
        kind: "pdf",
      },
      {
        name: "Listing_Screenshot.png",
        meta: "620 KB • Screenshot Proof",
        kind: "image",
      },
    ],
  },
  {
    id: "rep_82",
    code: "#REP-2026-082",
    listingId: "lst_210",
    dogName: "Titan Reign",
    kind: "ADULT",
    kindLabel: "ADULT",
    sellerLine: "Ironborn Pits • Atlanta, GA",
    summary:
      '"Disputed health screening certificate OFA verification successfully corrected by seller with updated lab results."',
    claim:
      '"The OFA certificate attached to the listing did not match the OFA database entry for this dog."',
    time: "Apr 18, 2026",
    status: "Resolved",
    profileLine: "American Bully • XL • Age: 3.1 yrs",
    price: 1100,
    evidence: [
      {
        name: "OFA_Updated_Results.pdf",
        meta: "980 KB • Lab Results",
        kind: "pdf",
      },
    ],
    note: "Seller uploaded corrected OFA results; verified against OFA database.",
  },
  {
    id: "rep_81",
    code: "#REP-2026-081",
    listingId: "lst_209",
    dogName: "Rex",
    kind: "PUPPY",
    kindLabel: "PUPPY",
    sellerLine: "Apex Kennels • Monroe, GA",
    summary:
      '"Listing photos appear to be taken from another breeder\'s website."',
    claim:
      '"These are photos of my litter from last year, used without permission."',
    time: "Apr 15, 2026",
    status: "Action Required",
    profileLine: "American Bully • Pocket • Age: 0.3 yrs",
    price: 2100,
    evidence: [
      {
        name: "Original_Photo_Source.png",
        meta: "1.4 MB • Screenshot Proof",
        kind: "image",
      },
    ],
  },
];

/* ---------------- Subscriptions ---------------- */

export type Subscriber = {
  id: string;
  userId: string;
  plan: "Basic" | "Premium";
  billing: "Monthly" | "Annual" | "Free";
  amount: number;
  started: string;
  renews: string;
  status: "Active" | "Cancelled" | "Past Due";
};

export const MP_PLANS = {
  basic: { name: "Basic Plan", price: 0, note: "Always Complimentary" },
  premium: { name: "Premium Breeder Plan", price: 29, active: true },
};

export const MP_SUBSCRIBERS: Subscriber[] = MP_USERS.map((x, i) => {
  const premium = x.subscription === "Premium";
  const annual = premium && i % 3 === 0;
  return {
    id: `sub_${i + 1}`,
    userId: x.id,
    plan: x.subscription,
    billing: premium ? (annual ? "Annual" : "Monthly") : "Free",
    amount: premium ? (annual ? 290 : 29) : 0,
    started: x.joined,
    renews: premium ? (annual ? "Jan 12, 2026" : "May 12, 2025") : "—",
    status:
      x.status === "Suspended" ? "Cancelled" : i === 10 ? "Past Due" : "Active",
  };
});

/* ---------------- Settings ---------------- */

export const MP_LEGAL = {
  updated: "Dec 4, 2019 21:42",
  terms: `1. Acceptance of Terms
By creating a marketplace account or publishing a listing on Bully Pedex, you agree to these Terms and Conditions.
2. Listings
a. Sellers must provide accurate information about each dog, including registration, health records and pricing.
b. Listings are reviewed by Bully Pedex before publication and may be rejected or removed at any time.
3. Communication & Payments
All buyer communication and payments must stay on the Bully Pedex platform. Sharing off-platform payment or video links is prohibited for Basic plan accounts.
4. Subscriptions
Premium Breeder Plan subscriptions renew automatically until cancelled from the seller dashboard.`,
  privacy: `1. Information We Collect
We collect personal information to provide and improve our services. The types of information we collect include:
a. Information You Provide Directly:
• Account Registration: Name, email address, team name, age group, and other details required for registration.
• Uploaded Content: Videos, scores, and other materials submitted for events.
• Communication: Any messages or inquiries sent to us.
b. Automatically Collected Information:
• Device Information: IP address, browser type, operating system, and device identifiers.
• Usage Data: Pages visited, time spent on pages, and navigation patterns.
c. Cookies and Tracking Technologies:
We use cookies to enhance your experience, track usage, and analyze performance. You can manage your cookie preferences in your browser settings.`,
};

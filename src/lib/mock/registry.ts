/**
 * Mock data for the "registry-database" area: registration flow, pedigree
 * database, full-access upgrade and mating simulator.
 *
 * Frontend-only: replace these exports with API calls during integration,
 * keeping the same shapes so the page components do not need to change.
 */
import {
  type Breed,
  DOGS,
  REGISTRATION_PACKAGES,
  type RegistrationType,
} from "./core";

/* ------------------------------------------------------------------ */
/* Registration flow                                                    */
/* ------------------------------------------------------------------ */

export type RegistrationSlug = "single" | "permanent" | "litter";

export const REGISTRATION_SLUGS: RegistrationSlug[] = [
  "permanent",
  "litter",
  "single",
];

export const slugToType = (slug: RegistrationSlug): RegistrationType =>
  ({ single: "Single", permanent: "Permanent", litter: "Litter" })[
    slug
  ] as RegistrationType;

export const typeToSlug = (type: RegistrationType): RegistrationSlug =>
  type.toLowerCase() as RegistrationSlug;

export const isRegistrationSlug = (v: unknown): v is RegistrationSlug =>
  v === "single" || v === "permanent" || v === "litter";

export const packageFor = (slug: RegistrationSlug) =>
  REGISTRATION_PACKAGES.find((p) => p.type === slugToType(slug)) ??
  REGISTRATION_PACKAGES[0];

/** Flat fees used on the order summary (Figma "order summary"). */
export const SHIPPING_FEE = 15;
export const TAX_RATE = 0.06;

export function orderTotals(slug: RegistrationSlug) {
  const fee = packageFor(slug).price;
  const tax = Math.round((fee + SHIPPING_FEE) * TAX_RATE * 100) / 100;
  return { fee, shipping: SHIPPING_FEE, tax, total: fee + SHIPPING_FEE + tax };
}

/** "How it works" modal copy (Figma 44926:5099 / 44926:6071 / 44926:6793). */
export const HOW_IT_WORKS: Record<
  RegistrationSlug,
  {
    title: string;
    subtitle: string;
    needs: string[];
    steps: string[];
    extra?: { heading: string; body: string[] }[];
  }
> = {
  single: {
    title: "How Single Registration Works",
    subtitle: "This package is for dogs with an unknown registry history.",
    needs: [
      "Dog information",
      "Owner information",
      "Front photograph",
      "Full side-profile photograph",
      "Rear photograph",
    ],
    steps: [
      "Complete your registration information.",
      "Upload all 3 required dog photographs.",
      "Review and submit your registration.",
      "Pay $149 + shipping.",
      "Bully Pedex reviews your submission.",
    ],
    extra: [
      {
        heading: "Approval",
        body: [
          "If approved, your dog receives a Single Registration record.",
          "Your Bully Pedex lineage begins from this registration. Future generations are added as they are registered.",
        ],
      },
    ],
  },
  permanent: {
    title: "How Permanent Registration Works",
    subtitle:
      "This package is for dogs already registered with another registry.",
    needs: [
      "Current registry name",
      "Current registration/cert. no.",
      "Signed current registry paperwork",
      "Owner information",
      "Supporting documents, if required",
    ],
    steps: [
      "Enter your dog's current registration information.",
      "Upload clear copies/photos of your signed paperwork.",
      "Review and submit your registration.",
      "Pay $40 + shipping.",
      "Bully Pedex reviews the submitted records.",
    ],
    extra: [
      {
        heading: "Pedigree",
        body: [
          "You do not need to build the pedigree yourself. Bully Pedex staff extracts lineage from your submitted paperwork.",
        ],
      },
      {
        heading: "Approval",
        body: ["Registration must be reviewed and approved by Bully Pedex."],
      },
    ],
  },
  litter: {
    title: "How Litter Registration Works",
    subtitle:
      "This package is for registering an entire litter with one application.",
    needs: [
      "Sire information",
      "Dam information",
      "Litter information",
      "Breeder information",
      "Puppy information",
      "Required supporting documents",
    ],
    steps: [
      "Provide the litter and breeder information.",
      "Provide required sire and dam information.",
      "Add the individual puppies included in the litter.",
      "Upload required supporting documents.",
      "Review and submit your registration.",
      "Pay $60 + shipping.",
      "Bully Pedex reviews the submitted records.",
    ],
    extra: [
      {
        heading: "Approval",
        body: [
          "Bully Pedex reviews the litter information and supporting documents before approval.",
        ],
      },
    ],
  },
};

/** The three mandatory photo positions (Figma "Upload dog photos"). */
export const PHOTO_SLOTS = [
  {
    key: "front",
    index: "01",
    title: "Front Photo",
    label: "Front",
    sample: "/upload-1.png",
    hint: "Direct Front View",
  },
  {
    key: "side",
    index: "02",
    title: "Full Side Profile",
    label: "Side profile",
    sample: "/upload-2.png",
    hint: "Standing Full Side Profile",
  },
  {
    key: "rear",
    index: "03",
    title: "Rear Photo",
    label: "Rear",
    sample: "/upload-3.png",
    hint: "Direct Rear / Hocks View",
  },
] as const;

export type PhotoSlotKey = (typeof PHOTO_SLOTS)[number]["key"];

export const CURRENT_REGISTRIES = [
  "ABKC (American Bully Kennel Club)",
  "UKC (United Kennel Club)",
  "AKC (American Kennel Club)",
  "IOEBA (International Olde English Bulldogge Association)",
  "Other",
];

export const COUNTRIES = [
  "United States",
  "Canada",
  "Mexico",
  "United Kingdom",
  "Australia",
  "Brazil",
  "France",
  "Germany",
  "Ireland",
  "Italy",
  "Japan",
  "Netherlands",
  "New Zealand",
  "Philippines",
  "South Africa",
  "Spain",
];

export const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "District of Columbia",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];

/** Steps on the "Registration Details" tracker (Figma 44089:16582). */
export const REGISTRATION_PROGRESS_STEPS = [
  "Registration Submitted",
  "Under Review",
  "Registration Approved",
  "Certificate Number Assigned",
  "Online Pedigree Created",
  "BPKC Number Assigned",
  "Certificate Printed",
  "Shipped",
  "Delivered",
] as const;

export type RegistrationApplication = {
  id: string;
  slug: RegistrationSlug;
  dogName: string;
  breed: Breed;
  photo: string;
  submittedAt: string;
  amountPaid: number;
  /** index into REGISTRATION_PROGRESS_STEPS of the step currently in progress */
  currentStep: number;
  /** dates for completed steps, by index */
  stepDates: Record<number, string>;
};

export const MOCK_APPLICATIONS: RegistrationApplication[] = [
  {
    id: "app_1001",
    slug: "single",
    dogName: "Max",
    breed: "American Bully",
    photo: "/doggo-3.jpg",
    submittedAt: "Sep 15, 2026",
    amountPaid: 149,
    currentStep: 1,
    stepDates: { 0: "Sep 15, 2026" },
  },
  {
    id: "app_1002",
    slug: "permanent",
    dogName: "Kingston",
    breed: "American Bully",
    photo: "/doge-1.webp",
    submittedAt: "Aug 02, 2026",
    amountPaid: 40,
    currentStep: 5,
    stepDates: {
      0: "Aug 02, 2026",
      1: "Aug 04, 2026",
      2: "Aug 09, 2026",
      3: "Aug 10, 2026",
      4: "Aug 11, 2026",
    },
  },
  {
    id: "app_1003",
    slug: "litter",
    dogName: "Ironclad Bullys Spring 2024",
    breed: "American Bully",
    photo: "/doggo-2.jpg",
    submittedAt: "Jul 18, 2026",
    amountPaid: 60,
    currentStep: 9,
    stepDates: {
      0: "Jul 18, 2026",
      1: "Jul 20, 2026",
      2: "Jul 24, 2026",
      3: "Jul 25, 2026",
      4: "Jul 25, 2026",
      5: "Jul 26, 2026",
      6: "Jul 29, 2026",
      7: "Aug 01, 2026",
      8: "Aug 05, 2026",
    },
  },
];

export const findApplication = (id: string) =>
  MOCK_APPLICATIONS.find((a) => a.id === id);

/* ------------------------------------------------------------------ */
/* Pedigree database                                                    */
/* ------------------------------------------------------------------ */

export type Silhouette = "titan" | "luna" | "duke" | "bella" | "rocko" | "coco";

export type RegistrationState = "Registered" | "Pending";

export type DatabaseDog = {
  id: string;
  name: string;
  regNo: string;
  breed: Breed;
  sex: "Male" | "Female";
  color: string;
  age: number;
  photo: string;
  silhouette: Silhouette;
  status: RegistrationState;
  kennel: string;
};

const silhouetteFor = (breed: Breed, sex: "Male" | "Female"): Silhouette => {
  if (breed === "French Bulldog") return sex === "Male" ? "luna" : "coco";
  if (breed === "English Bulldog") return "duke";
  if (breed === "Olde English Bulldogge") return "rocko";
  return sex === "Male" ? "titan" : "bella";
};

/** The six dogs shown in the Figma database grid (cover frame 46584:19). */
const FIGMA_DOGS: DatabaseDog[] = [
  {
    id: "bpx_1001",
    name: "BPX Titan",
    regNo: "BPX-1001",
    breed: "American Bully",
    sex: "Male",
    color: "Blue Brindle",
    age: 3,
    photo: "/doge-1.webp",
    silhouette: "titan",
    status: "Registered",
    kennel: "Ironclad Bullies",
  },
  {
    id: "bpx_1002",
    name: "BPX Luna",
    regNo: "BPX-1002",
    breed: "French Bulldog",
    sex: "Female",
    color: "Blue",
    age: 2,
    photo: "/doge-3.webp",
    silhouette: "luna",
    status: "Registered",
    kennel: "Queen City Kennel",
  },
  {
    id: "bpx_1003",
    name: "BPX Duke",
    regNo: "BPX-1003",
    breed: "English Bulldog",
    sex: "Male",
    color: "Red & White",
    age: 4,
    photo: "/doggo.webp",
    silhouette: "duke",
    status: "Registered",
    kennel: "Royal Kennels",
  },
  {
    id: "bpx_1004",
    name: "BPX Bella",
    regNo: "BPX-1004",
    breed: "American Bully",
    sex: "Female",
    color: "Lilac Tri",
    age: 2,
    photo: "/doggo-2.jpg",
    silhouette: "bella",
    status: "Registered",
    kennel: "Lone Star Bullies",
  },
  {
    id: "bpx_1005",
    name: "BPX Rocko",
    regNo: "BPX-1005",
    breed: "Olde English Bulldogge",
    sex: "Male",
    color: "Brindle",
    age: 5,
    photo: "/doggo-3.jpg",
    silhouette: "rocko",
    status: "Registered",
    kennel: "Prime Heavyweights",
  },
  {
    id: "bpx_1006",
    name: "BPX Coco",
    regNo: "BPX-1006",
    breed: "French Bulldog",
    sex: "Female",
    color: "Chocolate",
    age: 3,
    photo: "/doge-2.webp",
    silhouette: "coco",
    status: "Registered",
    kennel: "Vance Elite Bullies",
  },
];

const KENNELS = [
  "Royal Kennels",
  "Lone Star Bullies",
  "Queen City Kennel",
  "Ironclad Bullies",
  "Prime Heavyweights",
  "Vance Elite Bullies",
];

/** Database listing = Figma demo dogs + the shared core DOGS. */
export const DATABASE_DOGS: DatabaseDog[] = [
  ...FIGMA_DOGS,
  ...DOGS.map((d, i) => ({
    id: d.id,
    name: d.name,
    regNo: d.bpkcId,
    breed: d.breed,
    sex: d.sex,
    color: d.color,
    age: Math.max(1, 2026 - Number(d.dateOfBirth.slice(0, 4))),
    photo: d.photo,
    silhouette: silhouetteFor(d.breed, d.sex),
    status: (d.verified ? "Registered" : "Pending") as RegistrationState,
    kennel: KENNELS[i % KENNELS.length],
  })),
];

/** Pretend total in the registry; the listing pages through DATABASE_DOGS. */
export const DATABASE_TOTAL = 125;

export const findDatabaseDog = (id: string) =>
  DATABASE_DOGS.find(
    (d) => d.id === id || d.regNo.toLowerCase() === id.toLowerCase(),
  );

export type Ancestor = { name: string; regNo: string; photo: string };

export type Pedigree = {
  sire: Ancestor;
  dam: Ancestor;
  /** [sire's sire, sire's dam] */
  sireParents: [Ancestor, Ancestor];
  /** [dam's sire, dam's dam] */
  damParents: [Ancestor, Ancestor];
  /** great-grandparents, in order: sire's sire's parents, sire's dam's parents, dam's sire's parents, dam's dam's parents */
  greatGrandparents: [Ancestor, Ancestor][];
};

const ANCESTOR_MALES = [
  "Titan's King",
  "King Tyson",
  "Ironclad Samson",
  "Gotti's Legacy",
  "Blue Diesel",
  "Remyline Hercules",
  "Razor's Edge Kong",
  "Bossy Kennels Zeus",
  "Venom Line Apollo",
  "Dax of Ironclad",
  "Grand Duke Rocco",
  "Night Ryder",
];
const ANCESTOR_FEMALES = [
  "Lady Storm",
  "Queen Cleo",
  "Maya Rose",
  "Dynasty Bellatrix",
  "Sugar Plum",
  "Lilac Duchess",
  "Miss Valentina",
  "Diamond Ivy",
  "Hazel Blue",
  "Royal Nala",
  "Cocoa Belle",
  "Stella Marie",
];
const ANCESTOR_PHOTOS = [
  "/doggo-1.jpg",
  "/doggo-2.jpg",
  "/doggo-3.jpg",
  "/doge-1.webp",
  "/doge-2.webp",
  "/doge-3.webp",
  "/doggo.webp",
];

const seedOf = (s: string) =>
  [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/** Deterministic 3-generation pedigree with distinct ancestor names. */
export function getPedigree(dog: DatabaseDog): Pedigree {
  const seed = seedOf(dog.id);
  let m = seed % ANCESTOR_MALES.length;
  let f = (seed >>> 3) % ANCESTOR_FEMALES.length;
  let reg = 100 + (seed % 800);
  let p = seed % ANCESTOR_PHOTOS.length;
  const make = (pool: string[], idx: number): Ancestor => {
    reg += 7;
    p = (p + 1) % ANCESTOR_PHOTOS.length;
    return {
      name: pool[idx % pool.length],
      regNo: `BPKC #BP-${reg}`,
      photo: ANCESTOR_PHOTOS[p],
    };
  };
  const male = () => make(ANCESTOR_MALES, m++);
  const female = () => make(ANCESTOR_FEMALES, f++);

  // Use real parents from the core data when available.
  const core = DOGS.find((d) => d.id === dog.id);
  const coreSire = core?.sireId
    ? DOGS.find((d) => d.id === core.sireId)
    : undefined;
  const coreDam = core?.damId
    ? DOGS.find((d) => d.id === core.damId)
    : undefined;

  const sire = coreSire
    ? { name: coreSire.name, regNo: coreSire.bpkcId, photo: coreSire.photo }
    : male();
  const dam = coreDam
    ? { name: coreDam.name, regNo: coreDam.bpkcId, photo: coreDam.photo }
    : female();
  if (coreSire) m++;
  if (coreDam) f++;
  const sireParents: [Ancestor, Ancestor] = [male(), female()];
  const damParents: [Ancestor, Ancestor] = [male(), female()];
  const greatGrandparents: [Ancestor, Ancestor][] = [
    [male(), female()],
    [male(), female()],
    [male(), female()],
    [male(), female()],
  ];
  return { sire, dam, sireParents, damParents, greatGrandparents };
}

/* ------------------------------------------------------------------ */
/* Full access (app access plan)                                        */
/* ------------------------------------------------------------------ */

export const FULL_ACCESS = {
  price: 59.99,
  from: "Sep 28, 2026",
  through: "Sep 28, 2027",
  source: "Dog Registration",
  reminders: [
    "30 days before",
    "14 days before",
    "7 days before",
    "1 day before",
    "On expiration",
  ],
  included: [
    "Full access to applicable app features",
    "Access to your registrations & pedigrees",
    "Marketplace access",
    "Events and more",
  ],
};

/* ------------------------------------------------------------------ */
/* Mating simulator                                                     */
/* ------------------------------------------------------------------ */

export type CoatPrediction = {
  name: string;
  percent: number;
  swatch: string;
  bar: string;
};

export type SimulationResult = {
  colors: CoatPrediction[];
  patterns: string[];
  physical: string;
  sireLine: { name: string; tag: string }[];
  damLine: { name: string; tag: string }[];
  sharedAncestor?: { name: string; regNo: string; generation: number };
  coi: number;
};

const COLOR_SETS: CoatPrediction[][] = [
  [
    { name: "Black", percent: 45, swatch: "#0f172a", bar: "#0f172a" },
    { name: "Blue", percent: 30, swatch: "#53657d", bar: "#2563eb" },
    { name: "Fawn", percent: 15, swatch: "#c69a68", bar: "#d97706" },
    {
      name: "Other / Lilac Variation",
      percent: 10,
      swatch: "linear-gradient(135deg,#d5c3dc,#c2b2cf)",
      bar: "#c084fc",
    },
  ],
  [
    { name: "Blue", percent: 40, swatch: "#53657d", bar: "#2563eb" },
    { name: "Chocolate", percent: 25, swatch: "#5b3a29", bar: "#92400e" },
    { name: "Fawn", percent: 20, swatch: "#c69a68", bar: "#d97706" },
    {
      name: "Other / Lilac Variation",
      percent: 15,
      swatch: "linear-gradient(135deg,#d5c3dc,#c2b2cf)",
      bar: "#c084fc",
    },
  ],
  [
    { name: "Fawn", percent: 50, swatch: "#c69a68", bar: "#d97706" },
    { name: "Black", percent: 25, swatch: "#0f172a", bar: "#0f172a" },
    { name: "Brindle", percent: 15, swatch: "#6b4f32", bar: "#78350f" },
    {
      name: "Other / Lilac Variation",
      percent: 10,
      swatch: "linear-gradient(135deg,#d5c3dc,#c2b2cf)",
      bar: "#c084fc",
    },
  ],
];

const PATTERN_SETS = [
  ["Brindle", "Solid"],
  ["Tri", "Solid"],
  ["Merle", "Piebald"],
  ["Solid"],
];

export function simulateMating(
  sire: DatabaseDog,
  dam: DatabaseDog,
): SimulationResult {
  const seed = seedOf(sire.id + dam.id);
  const sp = getPedigree(sire);
  const dp = getPedigree(dam);
  const shared = seed % 2 === 0;
  const coi = shared ? 4.2 : 1.6;
  const first = (n: string) => n.replace(/^BPX\s+/, "");
  return {
    colors: COLOR_SETS[seed % COLOR_SETS.length],
    patterns: PATTERN_SETS[seed % PATTERN_SETS.length],
    physical:
      sire.breed === dam.breed
        ? `Standard ${sire.breed === "American Bully" ? "bully" : sire.breed.toLowerCase()} frame, muscular structure, balanced muzzle ratio.`
        : "Mixed-breed frame, moderate bone, balanced muzzle ratio. Results vary more between puppies.",
    sireLine: [
      { name: first(sire.name), tag: "" },
      { name: sp.sire.name, tag: "F" },
      { name: sp.sireParents[0].name, tag: "GF" },
    ],
    damLine: [
      { name: first(dam.name), tag: "" },
      { name: dp.dam.name, tag: "M" },
      { name: dp.damParents[1].name, tag: "GM" },
    ],
    sharedAncestor: shared
      ? { name: "Ironclad Samson", regNo: "BPKC-004112", generation: 4 }
      : undefined,
    coi,
  };
}

/** Always two decimals, e.g. "$158.94" (order totals, payments). */
export const formatUsd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

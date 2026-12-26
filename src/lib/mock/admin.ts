/**
 * Mock data for the registry admin dashboard (`/admin/**`, excluding events + marketplace).
 *
 * Frontend-only: replace these exports with API calls that return the same shapes
 * during API integration. Lists are generated deterministically so every page
 * (list + detail) agrees on ids.
 */
import {
  DOG_PHOTOS,
  DOGS,
  type Dog,
  findDog,
  PEOPLE,
  type RegistrationType,
} from "./core";

/* ------------------------------------------------------------------ */
/* Dashboard overview                                                  */
/* ------------------------------------------------------------------ */

export const ADMIN_OVERVIEW_STATS = [
  { label: "Total Users", value: "1,248" },
  { label: "Registered Dogs", value: "856" },
  { label: "Total Revenue", value: "$24,580" },
  { label: "Event Promotions", value: "—" },
] as const;

export const REGISTRATION_OVERVIEW = [
  { label: "Submitted", value: 68, color: "#052096" },
  { label: "Under Review", value: 74, color: "#f59e0b" },
  { label: "Correction Required", value: 27, color: "#f43f5e" },
  { label: "Approved", value: 62, color: "#10b981" },
  { label: "Completed", value: 15, color: "#8b5cf6" },
];

/** Monthly revenue Jan → Dec used by the "Revenue Overview" bar charts. */
export const REVENUE_BY_MONTH = [
  61200, 36100, 53300, 70500, 54100, 49600, 41800, 84849.93, 55700, 66400,
  54000, 37700,
];

export type ActivityItem = {
  id: string;
  title: string;
  detail: string;
  time: string;
  href: string;
};

export const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: "act_1",
    title: "New user registered",
    detail: "John Smith",
    time: "2m ago",
    href: "/admin/users/usr_1006",
  },
  {
    id: "act_2",
    title: "Registration approved",
    detail: "Luna (XL Bully)",
    time: "32m ago",
    href: "/admin/registrations/reg_1004",
  },
  {
    id: "act_3",
    title: "Promotion request · demo",
    detail: "Example organizer (not live)",
    time: "Example",
    href: "/admin/events",
  },
  {
    id: "act_4",
    title: "Registration approved",
    detail: "Bella (French Bulldog)",
    time: "1h ago",
    href: "/admin/registrations/reg_1002",
  },
];

/* ------------------------------------------------------------------ */
/* Users                                                               */
/* ------------------------------------------------------------------ */

export type UserStatus = "Active" | "Suspended";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  joined: string;
  status: UserStatus;
  kennel?: string;
  address: string;
  state: string;
  city: string;
  mailingAddress: string;
};

const FIRST = [
  "John",
  "Sarah",
  "David",
  "Jessica",
  "Robert",
  "Emily",
  "Marcus",
  "Olivia",
  "Daniel",
  "Sophia",
  "James",
  "Ava",
];
const LAST = [
  "Smith",
  "Williams",
  "Brown",
  "Miller",
  "Wilson",
  "Davis",
  "Vance",
  "Moore",
  "Taylor",
  "Clark",
  "Lewis",
  "Hall",
];
const CITIES: [string, string][] = [
  ["Atlanta", "Georgia"],
  ["Dallas", "Texas"],
  ["Miami", "Florida"],
  ["Charlotte", "North Carolina"],
  ["Austin", "Texas"],
  ["Los Angeles", "California"],
  ["Phoenix", "Arizona"],
];
const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const ADMIN_USERS: AdminUser[] = [
  ...PEOPLE.map((p, i) => {
    const [city, state] = CITIES[i % CITIES.length];
    return {
      id: p.id,
      name: p.name,
      email: p.email,
      phone: p.phone,
      avatar: p.avatar,
      joined: p.joined,
      kennel: p.kennel,
      status: (p.status === "Suspended" ? "Suspended" : "Active") as UserStatus,
      address: `${1900 + i * 37} Thornridge Cir. ${city}, ${state}`,
      state,
      city,
      mailingAddress: `${8500 + i * 11} Preston Rd. ${city}, ${state}`,
    };
  }),
  ...Array.from({ length: 31 }, (_, k) => {
    const i = k + PEOPLE.length;
    const first = FIRST[k % FIRST.length];
    const last = LAST[(k * 5 + 3) % LAST.length];
    const [city, state] = CITIES[k % CITIES.length];
    return {
      id: `usr_${1001 + i}`,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${k}@example.com`,
      phone: `+1 (${200 + ((k * 37) % 700)}) 555-0${String(100 + k).slice(-3)}`,
      avatar: DOG_PHOTOS[k % DOG_PHOTOS.length],
      joined: `${MONTHS_SHORT[k % 12]} ${String((k % 27) + 1).padStart(2, "0")}, 2025`,
      status: (k % 4 === 1 ? "Suspended" : "Active") as UserStatus,
      address: `${1200 + k * 23} Oak Ave. ${city}, ${state}`,
      state,
      city,
      mailingAddress: `${4100 + k * 9} Elm St. ${city}, ${state}`,
    };
  }),
];

export const findAdminUser = (id: string) =>
  ADMIN_USERS.find((u) => u.id === id);

/** Profile photo for an owner shown in the registry tables (by email). */
export const avatarForEmail = (email: string) =>
  ADMIN_USERS.find((u) => u.email === email)?.avatar ?? "/doggo-2.jpg";

/* ------------------------------------------------------------------ */
/* Roles / staff                                                       */
/* ------------------------------------------------------------------ */

export const ADMIN_MODULES = [
  "Dashboard",
  "Users",
  "Registrations",
  "Pedigree Database",
  "Events",
  "Resources",
  "Messages",
  "Roles",
  "Payments & Revenue",
  "Settings",
] as const;

export type AdminModule = (typeof ADMIN_MODULES)[number];

/** Modules only a super admin can grant (shown "locked" in the Assign Role modal). */
export const LOCKED_MODULES: AdminModule[] = ["Roles"];

export const STAFF_ROLES = [
  "Pedigree Registrar",
  "Registration Reviewer",
  "Content Manager",
  "Support Agent",
  "Finance Officer",
  "Super Admin",
] as const;

export type StaffMember = {
  id: string;
  name: string;
  email: string;
  role: string;
  modules: AdminModule[];
};

const STAFF_NAMES = [
  "Marcus Vance",
  "Elena Rostova",
  "Jordan Blake",
  "Priya Nair",
  "Tom Becker",
  "Aisha Khan",
  "Liam Carter",
  "Nora Fields",
  "Victor Hale",
  "Grace Lin",
  "Owen Price",
  "Maya Ortiz",
  "Caleb Stone",
  "Zoe Grant",
];

const DEFAULT_MODULES: AdminModule[] = [
  "Dashboard",
  "Users",
  "Registrations",
  "Pedigree Database",
  "Events",
  "Resources",
  "Messages",
];

export const STAFF: StaffMember[] = STAFF_NAMES.map((name, i) => ({
  id: `STF-${1001 + i}`,
  name,
  email: `${name.toLowerCase().replace(" ", ".")}@bullypedex.com`,
  role: STAFF_ROLES[i % STAFF_ROLES.length],
  modules:
    i % 3 === 0 ? DEFAULT_MODULES : DEFAULT_MODULES.slice(0, 3 + (i % 4)),
}));

export const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ------------------------------------------------------------------ */
/* Registrations                                                       */
/* ------------------------------------------------------------------ */

export type AdminRegistrationStatus =
  | "Submitted"
  | "Under Review"
  | "Correction Required"
  | "Approved"
  | "Completed"
  | "Rejected"
  | "Added by Admin";

export type RegistrationDocument = {
  name: string;
  label: string;
  kind: "JPG" | "PDF";
  size: string;
};

export type CorrectionNotice = {
  category: string;
  headline: string;
  message: string;
};

export type AdminRegistration = {
  id: string;
  /** application / certificate number, e.g. BP-2026-000123 */
  number: string;
  bpkcId: string;
  dogName: string;
  callName: string;
  breed: string;
  sex: "Male" | "Female";
  dateOfBirth: string;
  color: string;
  microchip: string;
  photo: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  mailingAddress: string;
  type: RegistrationType;
  amount: number;
  paid: boolean;
  submitted: string;
  status: AdminRegistrationStatus;
  documents: RegistrationDocument[];
  photos: { src: string; title: string; caption: string }[];
  /** index into REGISTRATION_PROGRESS_STEPS of the last completed step */
  progress: number;
  correction?: CorrectionNotice;
  dogId?: string;
};

export const REGISTRATION_PROGRESS_STEPS = [
  { title: "Registration Submitted", hint: "", action: "View Details" },
  {
    title: "Under Review",
    hint: "Admin is reviewing the application",
    action: "Review Application",
  },
  { title: "Registration Approved", hint: "", action: "Approve Registration" },
  {
    title: "Certificate Number Assigned",
    hint: "",
    action: "Assign Certificate Number",
  },
  {
    title: "Online Pedigree Created",
    hint: "",
    action: "Create Online Pedigree",
  },
  { title: "BPKC Number Assigned", hint: "", action: "Assign BPKC Number" },
  { title: "Certificate Printed", hint: "", action: "Mark as Printed" },
  { title: "Shipped", hint: "", action: "Mark as Shipped" },
  { title: "Delivered", hint: "", action: "Mark as Delivered" },
] as const;

export const CORRECTION_PRESETS = [
  "Missing Signature Page",
  "Blurry / Unreadable Scan",
  "Missing Mandatory Photo",
  "Microchip Mismatch",
  "Incomplete Pedigree Lineage",
  "Custom Reason",
] as const;

const PRICE: Record<RegistrationType, number> = {
  Single: 149,
  Permanent: 40,
  Litter: 60,
};

const REG_SEED: {
  name: string;
  call: string;
  owner: number;
  type: RegistrationType;
  status: AdminRegistrationStatus;
  dog?: Dog;
}[] = [
  {
    name: "Thor",
    call: "Thor",
    owner: 0,
    type: "Single",
    status: "Under Review",
    dog: findDog("dog_7711"),
  },
  {
    name: "Bella",
    call: "Bella",
    owner: 1,
    type: "Permanent",
    status: "Approved",
    dog: findDog("dog_7710"),
  },
  {
    name: "Max",
    call: "Max",
    owner: 2,
    type: "Litter",
    status: "Correction Required",
    dog: findDog("dog_7713"),
  },
  {
    name: "Luna",
    call: "Luna",
    owner: 3,
    type: "Single",
    status: "Approved",
    dog: findDog("dog_7712"),
  },
  {
    name: "Rex",
    call: "Rex",
    owner: 4,
    type: "Permanent",
    status: "Submitted",
    dog: findDog("dog_9844"),
  },
  {
    name: "Ironclads King Titan",
    call: "Kingston",
    owner: 5,
    type: "Single",
    status: "Under Review",
    dog: findDog("dog_9921"),
  },
  {
    name: "Poseidon",
    call: "Poseidon",
    owner: 6,
    type: "Single",
    status: "Added by Admin",
  },
  {
    name: "Bruno Von Hause",
    call: "Bruno",
    owner: 0,
    type: "Permanent",
    status: "Completed",
    dog: findDog("dog_4829"),
  },
  {
    name: "Athena",
    call: "Athena",
    owner: 1,
    type: "Litter",
    status: "Correction Required",
  },
  {
    name: "Zeus",
    call: "Zeus",
    owner: 2,
    type: "Single",
    status: "Under Review",
  },
  {
    name: "Nova",
    call: "Nova",
    owner: 3,
    type: "Permanent",
    status: "Rejected",
  },
  {
    name: "Diesel",
    call: "Diesel",
    owner: 4,
    type: "Single",
    status: "Submitted",
  },
  { name: "Hera", call: "Hera", owner: 5, type: "Litter", status: "Approved" },
  {
    name: "Apollo",
    call: "Apollo",
    owner: 6,
    type: "Permanent",
    status: "Under Review",
  },
  {
    name: "Kira",
    call: "Kira",
    owner: 0,
    type: "Single",
    status: "Added by Admin",
  },
  {
    name: "Brutus",
    call: "Brutus",
    owner: 1,
    type: "Single",
    status: "Completed",
  },
  {
    name: "Sasha",
    call: "Sasha",
    owner: 2,
    type: "Permanent",
    status: "Submitted",
  },
  {
    name: "Odin",
    call: "Odin",
    owner: 3,
    type: "Litter",
    status: "Under Review",
  },
  { name: "Roxy", call: "Roxy", owner: 4, type: "Single", status: "Approved" },
  {
    name: "Tank",
    call: "Tank",
    owner: 5,
    type: "Permanent",
    status: "Correction Required",
  },
  {
    name: "Ivy",
    call: "Ivy",
    owner: 6,
    type: "Single",
    status: "Under Review",
  },
  { name: "Hulk", call: "Hulk", owner: 0, type: "Litter", status: "Approved" },
];

const PROGRESS_FOR: Record<AdminRegistrationStatus, number> = {
  Submitted: 0,
  "Under Review": 1,
  "Correction Required": 1,
  Rejected: 1,
  Approved: 2,
  "Added by Admin": 2,
  Completed: 8,
};

export const REGISTRATIONS: AdminRegistration[] = REG_SEED.map((s, i) => {
  const owner = PEOPLE[s.owner];
  const photo = s.dog?.photo ?? DOG_PHOTOS[i % DOG_PHOTOS.length];
  const day = 22 - (i % 20);
  return {
    id: `reg_${1001 + i}`,
    number: `BP-2026-${String(123 + i * 41).padStart(6, "0")}`,
    bpkcId: s.dog?.bpkcId ?? `BPKC-00${1240 + i}`,
    dogName: s.name,
    callName: s.call,
    breed: s.dog?.breed ?? "American Bully",
    sex: s.dog?.sex ?? (i % 2 ? "Female" : "Male"),
    dateOfBirth: `0${(i % 9) + 1}/12/2024`,
    color: s.dog?.color ?? "Blue Fawn / White Markings",
    microchip: `98210000043${String(8301 + i * 7)}`,
    photo,
    ownerName: owner.name,
    ownerEmail: owner.email,
    ownerPhone: owner.phone,
    mailingAddress: `${123 + i} Main Street, ${owner.location}, United States`,
    type: s.type,
    amount: PRICE[s.type],
    paid: true,
    submitted: `Apr ${String(day).padStart(2, "0")}, 2025`,
    status: s.status,
    documents: [
      { name: "Owner ID.jpg", label: "Valid ID", kind: "JPG", size: "1.2 MB" },
      {
        name: "Vaccination Record.pdf",
        label: "Vaccination",
        kind: "PDF",
        size: "820 KB",
      },
      {
        name: "Pedigree Certificate.pdf",
        label: "Pedigree",
        kind: "PDF",
        size: "2.4 MB",
      },
    ],
    photos: [
      { src: photo, title: "Front Photo", caption: "Direct Front View" },
      {
        src: DOG_PHOTOS[(i + 1) % DOG_PHOTOS.length],
        title: "Full Side Profile",
        caption: "Standing Side View",
      },
      {
        src: DOG_PHOTOS[(i + 2) % DOG_PHOTOS.length],
        title: "Rear Photo",
        caption: "Direct Rear / Hocks",
      },
    ],
    progress: PROGRESS_FOR[s.status],
    correction:
      s.status === "Correction Required"
        ? {
            category: "Missing Signature Page",
            headline: "Action Required: Missing Signature Page",
            message: `Our team reviewed ${s.call}'s application (BP-2026-${String(4821 + i).padStart(6, "0")}). We just need the signed page of your current registry paperwork to approve it.`,
          }
        : undefined,
    dogId: s.dog?.id,
  };
});

export const findRegistration = (id: string) =>
  REGISTRATIONS.find((r) => r.id === id);

export const REGISTRATION_STATUS_FILTERS: AdminRegistrationStatus[] = [
  "Submitted",
  "Under Review",
  "Correction Required",
  "Approved",
  "Completed",
  "Rejected",
  "Added by Admin",
];

/* ------------------------------------------------------------------ */
/* Pedigree database                                                   */
/* ------------------------------------------------------------------ */

export type PedigreeEntry = {
  id: string;
  bpkcId: string;
  name: string;
  breed: string;
  sex: "Male" | "Female";
  color: string;
  photo: string;
  ownerName: string;
  ownerEmail: string;
  registeredAt: string;
  verifiedAt: string | null;
  sireId?: string;
  damId?: string;
};

const EXTRA_PEDIGREE = [
  "Poseidon",
  "Athena",
  "Zeus",
  "Nova",
  "Diesel",
  "Hera",
  "Apollo",
  "Kira",
  "Brutus",
  "Sasha",
  "Odin",
  "Roxy",
  "Tank",
  "Ivy",
];

export const PEDIGREE_ENTRIES: PedigreeEntry[] = [
  ...DOGS.map((d, i) => {
    const owner = PEOPLE.find((p) => p.id === d.ownerId) ?? PEOPLE[0];
    return {
      id: d.id,
      bpkcId: d.bpkcId,
      name: d.name,
      breed: d.breed,
      sex: d.sex,
      color: d.color,
      photo: d.photo,
      ownerName: owner.name,
      ownerEmail: owner.email,
      registeredAt: `Sep ${10 + i}, 2026 ; 5:25 AM`,
      verifiedAt: d.verified ? `Sep ${11 + i}, 2026 ; 9:40 AM` : null,
      sireId: d.sireId,
      damId: d.damId,
    };
  }),
  ...EXTRA_PEDIGREE.map((name, k) => {
    const owner = PEOPLE[k % PEOPLE.length];
    return {
      id: `dog_p${100 + k}`,
      bpkcId: `BPKC-00${1240 + k}`,
      name,
      breed: k % 3 === 2 ? "French Bulldog" : "American Bully",
      sex: (k % 2 ? "Female" : "Male") as "Male" | "Female",
      color: ["Blue Fawn", "Lilac Tri", "Chocolate", "Tri Merle"][k % 4],
      photo: DOG_PHOTOS[k % DOG_PHOTOS.length],
      ownerName: owner.name,
      ownerEmail: owner.email,
      registeredAt: `Sep ${(k % 20) + 1}, 2026 ; 5:25 AM`,
      verifiedAt: k % 3 === 0 ? null : `Sep ${(k % 20) + 2}, 2026 ; 11:05 AM`,
      sireId: "dog_0102",
      damId: "dog_0103",
    };
  }),
];

export const findPedigree = (id: string) =>
  PEDIGREE_ENTRIES.find((p) => p.id === id || p.bpkcId === id);

/* ------------------------------------------------------------------ */
/* Resources                                                           */
/* ------------------------------------------------------------------ */

export const RESOURCE_CATEGORIES = [
  "Breed Information",
  "Guides",
  "Registry Documentation",
  "Health & Care",
  "Events",
] as const;
export const RESOURCE_CONTENT_TYPES = [
  "Article",
  "Guide",
  "PDF Download",
] as const;

export type ResourceStatus = "Published" | "Unpublished";

export type AdminResource = {
  id: string;
  title: string;
  summary: string;
  category: string;
  contentType: string;
  status: ResourceStatus;
  publishedDate: string | null;
  image: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const PEDIGREE_GUIDE_SECTIONS = [
  {
    heading: "What Is a Pedigree?",
    paragraphs: [
      "A pedigree is more than just a family tree; it's a comprehensive genetic roadmap. For professional breeders and serious enthusiasts, understanding this document is crucial for predicting traits, ensuring health, and maintaining breed standards.",
      "It records the lineage of a dog, detailing its ancestors over several generations. This information helps in identifying the origin of specific physical characteristics, temperament traits, and potential genetic health conditions.",
    ],
  },
  {
    heading: "Understanding the 3-Generation Pedigree",
    paragraphs: [
      "The standard pedigree chart visually represents three generations. It reads from left to right, starting with the subject dog and expanding outward to parents (Sire and Dam), grandparents, and great-grandparents.",
    ],
  },
  {
    heading: "Decoding Abbreviations",
    paragraphs: [
      "Titles and abbreviations next to a name record achievements and registrations — for example CH (Champion) or GRCH (Grand Champion). Registry numbers let you verify every ancestor in the Bully Pedex database.",
    ],
  },
  {
    heading: "Spotting Linebreeding",
    paragraphs: [
      "When the same ancestor appears more than once within a few generations, the pedigree is linebred. Linebreeding can fix desirable traits, but it should always be balanced against genetic diversity and health testing.",
    ],
  },
];

const RESOURCE_SEED: {
  title: string;
  summary: string;
  category: string;
  type: string;
  status: ResourceStatus;
}[] = [
  {
    title: "Official American Bully Breed Standards & Conformation Guide",
    summary:
      "Complete anatomical proportions, pocket, standard, classic, and XL criteria",
    category: "Breed Information",
    type: "Guide",
    status: "Published",
  },
  {
    title: "How to Read a Bully Pedigree",
    summary:
      "Sire and dam lines, generations, abbreviations and linebreeding explained",
    category: "Guides",
    type: "Article",
    status: "Published",
  },
  {
    title: "Registration Paperwork Checklist",
    summary:
      "Every document you need before submitting a registration application",
    category: "Registry Documentation",
    type: "PDF Download",
    status: "Unpublished",
  },
  {
    title: "Nutrition Plan for Growing Bully Puppies",
    summary:
      "Protein and fat targets, feeding schedule and supplements for the first year",
    category: "Health & Care",
    type: "Article",
    status: "Published",
  },
  {
    title: "Litter Registration: Step-by-Step",
    summary:
      "Register an entire litter with one application and track every puppy",
    category: "Registry Documentation",
    type: "Guide",
    status: "Published",
  },
  {
    title: "Preparing Your Dog for Its First Show",
    summary: "Grooming, handling and ring etiquette for conformation events",
    category: "Events",
    type: "Article",
    status: "Unpublished",
  },
  {
    title: "Understanding Coat Colors & Patterns",
    summary:
      "Lilac, tri, merle and fawn — what the color fields on a pedigree mean",
    category: "Breed Information",
    type: "Article",
    status: "Published",
  },
  {
    title: "Microchipping & Identification",
    summary: "How microchip numbers are verified during registration review",
    category: "Health & Care",
    type: "Guide",
    status: "Published",
  },
  {
    title: "Transferring Ownership of a Registered Dog",
    summary:
      "What buyers and sellers need to complete a registry ownership transfer",
    category: "Registry Documentation",
    type: "PDF Download",
    status: "Published",
  },
  {
    title: "Joint Health in Heavy-Built Breeds",
    summary:
      "Exercise, weight management and early screening for hips and elbows",
    category: "Health & Care",
    type: "Article",
    status: "Unpublished",
  },
  {
    title: "Bully Pedex Event Sanctioning Rules",
    summary: "Requirements for sanctioned shows, judges and point records",
    category: "Events",
    type: "PDF Download",
    status: "Published",
  },
  {
    title: "Choosing the Right Registration Package",
    summary: "Single, permanent or litter — which registration fits your dog",
    category: "Guides",
    type: "Guide",
    status: "Published",
  },
];

export const RESOURCES: AdminResource[] = RESOURCE_SEED.map((r, i) => ({
  id: `res_${101 + i}`,
  title: r.title,
  summary: r.summary,
  category: r.category,
  contentType: r.type,
  status: r.status,
  publishedDate:
    r.status === "Published"
      ? `Oct ${String(12 - (i % 10)).padStart(2, "0")}, 2026`
      : null,
  image: DOG_PHOTOS[i % DOG_PHOTOS.length],
  sections: PEDIGREE_GUIDE_SECTIONS,
}));

export const findResource = (id: string) => RESOURCES.find((r) => r.id === id);

/* ------------------------------------------------------------------ */
/* Payments                                                            */
/* ------------------------------------------------------------------ */

export const PAYMENT_TYPES = [
  "Single Registration",
  "Permanent Registration",
  "Litter Registration",
  "Event Promotion",
  "Pedigree Access",
] as const;
export const PAYMENT_PERIODS = [
  "Q1 2026 (Jan - Mar)",
  "Q2 2026 (Apr - Jun)",
  "Q3 2026 (Jul - Sep)",
  "Q4 2026 (Oct - Dec)",
] as const;

export const PAYMENT_STATS = [
  {
    label: "TOTAL REVENUE",
    value: "$184,620.00",
    hint: "Gross platform revenue",
  },
  {
    label: "REGISTRATION",
    value: "$86,920.00",
    hint: "Litters & dog registration",
  },
  { label: "EVENTS", value: "$65,250.00", hint: "Show entries & sanctioning" },
] as const;

export type Transaction = {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerId: string;
  kennel: string;
  type: (typeof PAYMENT_TYPES)[number];
  amount: number;
  date: string;
  time: string;
  period: (typeof PAYMENT_PERIODS)[number];
  method: string;
  methodExpiry: string;
  status: "Settled" | "Pending" | "Refunded";
  breakdown: { label: string; amount: number }[];
};

const TXN_AMOUNT: Record<Transaction["type"], number> = {
  "Single Registration": 149,
  "Permanent Registration": 40,
  "Litter Registration": 60,
  "Event Promotion": 75,
  "Pedigree Access": 29,
};

export const TRANSACTIONS: Transaction[] = Array.from(
  { length: 36 },
  (_, i) => {
    const p = PEOPLE[i % PEOPLE.length];
    const type = PAYMENT_TYPES[i % PAYMENT_TYPES.length];
    const amount = TXN_AMOUNT[type];
    const monthIdx = (9 - (i % 10) + 12) % 12;
    const shipping = type.includes("Registration") ? 15 : 0;
    return {
      id: `TXN-2026-${9042 - i * 7}`,
      customerName: p.name,
      customerEmail: p.email,
      customerPhone: p.phone,
      customerId: `#US-${8821 + i}`,
      kennel: p.kennel ?? `${p.name.split(" ")[1]} Kennels`,
      type,
      amount,
      date: `${MONTHS_SHORT[monthIdx]} ${String(14 - (i % 13)).padStart(2, "0")}, 2026`,
      time: `${String(9 + (i % 9)).padStart(2, "0")}:32:18 UTC`,
      period: PAYMENT_PERIODS[Math.floor(monthIdx / 3)],
      method: ["Visa ···· 4242", "Mastercard ···· 5100", "Amex ···· 0005"][
        i % 3
      ],
      methodExpiry: ["Exp 08/29", "Exp 11/27", "Exp 02/28"][i % 3],
      status: i % 11 === 5 ? "Refunded" : i % 7 === 3 ? "Pending" : "Settled",
      breakdown: shipping
        ? [
            { label: "Registration Fee", amount: amount - shipping },
            { label: "Insured Parchment Shipping", amount: shipping },
          ]
        : [{ label: type, amount }],
    };
  },
);

export const findTransaction = (id: string) =>
  TRANSACTIONS.find((t) => t.id === id || t.id === `TXN-${id}`);

/* ------------------------------------------------------------------ */
/* Support messages                                                    */
/* ------------------------------------------------------------------ */

export type SupportMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  time: string;
  status: "Open" | "Resolved";
  replies: { from: "admin" | "user"; text: string; time: string }[];
};

const MESSAGE_SEED: [string, string, string][] = [
  [
    "Elena Rostova",
    "elena@apexpedex.com",
    "Hi Sarah, I am interested in booking King's Legacy for an upcoming breeding cycle in November. Could you please share your contract terms and availability?",
  ],
  [
    "David Miller",
    "david@millerbullies.com",
    "Hi Sarah, I am interested in booking King's Legacy for an upcoming breeding cycle in November. Could you please share your contract terms and availability?",
  ],
  [
    "Jessica Miller",
    "jessica@millerkennels.com",
    "My registration for Luna shows Correction Required but I already uploaded the signed page. Can you take another look?",
  ],
  [
    "Robert Wilson",
    "rwilson@example.com",
    "I was charged twice for the litter registration. Could you refund the duplicate payment?",
  ],
  [
    "Sarah Williams",
    "sarah.w@example.com",
    "How long does it usually take for the printed certificate to arrive after approval?",
  ],
  [
    "Marcus Vance",
    "marcus.vance@example.com",
    "Can I add a dog whose sire is registered with another kennel club?",
  ],
  [
    "Mike Johnson",
    "mike.johnson@example.com",
    "The pedigree for Bruno Von Hause lists the wrong color for the dam. Please update it to Chocolate.",
  ],
  [
    "Olivia Moore",
    "olivia.moore@example.com",
    "Is there a discount for registering more than five dogs at once?",
  ],
  [
    "Daniel Clark",
    "daniel.clark@example.com",
    "I cannot log in to my account after changing my email address.",
  ],
  [
    "Sophia Hall",
    "sophia.hall@example.com",
    "Please confirm whether the event on Nov 22 is sanctioned by Bully Pedex.",
  ],
  [
    "James Lewis",
    "james.lewis@example.com",
    "My microchip number was entered incorrectly on the application. How can I fix it?",
  ],
  [
    "Ava Taylor",
    "ava.taylor@example.com",
    "Do you ship certificates internationally? I am located in Canada.",
  ],
];

export const SUPPORT_MESSAGES: SupportMessage[] = MESSAGE_SEED.map(
  ([name, email, message], i) => ({
    id: `msg_${201 + i}`,
    name,
    email,
    subject: message.split(/[.?!]/)[0],
    message,
    date:
      i < 2
        ? "Today"
        : i < 5
          ? "Yesterday"
          : `Oct ${String(14 - i).padStart(2, "0")}, 2026`,
    time: `${String(((10 + i) % 12) + 1).padStart(2, "0")}:42 ${i % 2 ? "PM" : "AM"}`,
    status: i % 3 === 1 ? "Resolved" : "Open",
    replies:
      i % 3 === 1
        ? [
            {
              from: "admin",
              text: "Thanks for reaching out! We have taken care of this — let us know if anything else comes up.",
              time: "Oct 14, 2026 · 11:05 AM",
            },
          ]
        : [],
  }),
);

export const findSupportMessage = (id: string) =>
  SUPPORT_MESSAGES.find((m) => m.id === id);

/* ------------------------------------------------------------------ */
/* Notifications                                                       */
/* ------------------------------------------------------------------ */

export type AdminNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  kind: "registration" | "user" | "payment" | "message" | "resource";
  href: string;
};

export const ADMIN_NOTIFICATIONS: AdminNotification[] = [
  {
    id: "ntf_1",
    kind: "registration",
    title: "New registration submitted",
    body: "Rex (American Bully) was submitted by Robert Wilson.",
    time: "2m ago",
    read: false,
    href: "/admin/registrations/reg_1005",
  },
  {
    id: "ntf_2",
    kind: "user",
    title: "New user registered",
    body: "John Smith created an account.",
    time: "18m ago",
    read: false,
    href: "/admin/users/usr_1006",
  },
  {
    id: "ntf_3",
    kind: "payment",
    title: "Payment received",
    body: "$149.00 single registration payment from Jessica Miller.",
    time: "1h ago",
    read: false,
    href: "/admin/payments/TXN-2026-9042",
  },
  {
    id: "ntf_4",
    kind: "message",
    title: "New support message",
    body: "Elena Rostova sent a new inquiry.",
    time: "3h ago",
    read: true,
    href: "/admin/messages/msg_201",
  },
  {
    id: "ntf_5",
    kind: "registration",
    title: "Correction resubmitted",
    body: "Max's application was updated after a correction request.",
    time: "Yesterday",
    read: true,
    href: "/admin/registrations/reg_1003",
  },
  {
    id: "ntf_6",
    kind: "resource",
    title: "Resource published",
    body: "“How to Read a Bully Pedigree” is now live.",
    time: "2 days ago",
    read: true,
    href: "/admin/resources/res_102",
  },
  {
    id: "ntf_7",
    kind: "payment",
    title: "Refund processed",
    body: "Duplicate litter registration payment refunded to Robert Wilson.",
    time: "3 days ago",
    read: true,
    href: "/admin/payments",
  },
];

/* ------------------------------------------------------------------ */
/* Admin profile + legal                                               */
/* ------------------------------------------------------------------ */

export const ADMIN_PROFILE = {
  name: "Wade Warren",
  email: "tan@gmail.com",
  phone: "0139000000",
  avatar: "/doggo-2.jpg",
};

export const LEGAL_UPDATED = "Dec 4, 2019 21:42";

export const LEGAL_SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. Information We Collect",
    body: [
      "We collect personal information to provide and improve our services. The types of information we collect include:",
      "a. Information You Provide Directly:",
      "Account Registration: Name, email address, kennel name, and other details required for registration.",
      "Uploaded Content: Dog photos, registration paperwork, and other materials submitted for registrations and events.",
      "Communication: Any messages or inquiries sent to us.",
      "b. Automatically Collected Information:",
      "Device Information: IP address, browser type, operating system, and device identifiers.",
      "Usage Data: Pages visited, time spent on pages, and navigation patterns.",
      "c. Cookies and Tracking Technologies:",
      "We use cookies to enhance your experience, track usage, and analyze performance. You can manage your cookie preferences in your browser settings.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    body: [
      "We use the information we collect to process registrations, maintain the pedigree database, provide customer support, process payments, and send important updates about your account.",
    ],
  },
  {
    title: "3. Sharing of Information",
    body: [
      "We do not sell your personal information. Public pedigree records show dog and kennel details only. We share data with payment and shipping providers solely to complete your orders.",
    ],
  },
  {
    title: "4. Your Rights",
    body: [
      "You can access, update, or delete your account information at any time from your account settings, or by contacting our support team.",
    ],
  },
];

export const formatUSD = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });

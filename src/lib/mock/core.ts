/**
 * Shared mock data used by both the website and the admin dashboard.
 *
 * Frontend-only for now: every page imports its data from `src/lib/mock/*`.
 * During API integration, replace these exports with fetch calls that return
 * the same shapes, so page components do not need to change.
 *
 * Area-specific mock data lives in its own file next to this one
 * (e.g. `marketplace.ts`, `events.ts`, `admin.ts`) and may import from here.
 */

export const BREEDS = [
  "American Bully",
  "English Bulldog",
  "French Bulldog",
  "Olde English Bulldogge",
  "Continental Bulldog",
  "Alapaha Blue-Blood Bulldog",
  "Boerboel",
  "Goldendoodle",
] as const;

export type Breed = (typeof BREEDS)[number];

export type RegistrationType = "Single" | "Permanent" | "Litter";

/** Prices from the Figma "Choose the Right Registration" section. */
export const REGISTRATION_PACKAGES: {
  type: RegistrationType;
  title: string;
  price: number;
  description: string;
  features: string[];
}[] = [
  {
    type: "Permanent",
    title: "Permanent Registration",
    price: 40,
    description:
      "Three generation pedigree with official registration paperwork.",
    features: [
      "Official Bully Pedex registration",
      "Three generation pedigree",
      "Professionally prepared paperwork",
      "Mailed to you",
    ],
  },
  {
    type: "Litter",
    title: "Litter Registration",
    price: 60,
    description: "Register an entire litter with one application.",
    features: [
      "Litter pedigree registration",
      "Multiple puppies on one application",
      "Professionally prepared paperwork",
      "Mailed to you",
    ],
  },
  {
    type: "Single",
    title: "Single Registration",
    price: 149,
    description: "For dogs without available lineage information.",
    features: [
      "Single generation registration",
      "Perfect for pets or unknown lineage",
      "Professionally prepared paperwork",
      "Mailed to you",
    ],
  },
];

export type RegistrationStatus =
  | "Submitted"
  | "Under Review"
  | "Correction Required"
  | "Approved"
  | "Completed";

/** Local photos available in /public — reuse these for mock imagery. */
export const DOG_PHOTOS = [
  "/doggo-1.jpg",
  "/doggo-2.jpg",
  "/doggo-3.jpg",
  "/doge-1.webp",
  "/doge-2.webp",
  "/doge-3.webp",
  "/doggo.webp",
] as const;

export type Dog = {
  id: string;
  /** BPKC registration number shown across the site, e.g. "BPKC-004829" */
  bpkcId: string;
  name: string;
  breed: Breed;
  sex: "Male" | "Female";
  color: string;
  dateOfBirth: string;
  photo: string;
  ownerId: string;
  verified: boolean;
  sireId?: string;
  damId?: string;
};

export type Person = {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  avatar: string;
  joined: string;
  kennel?: string;
  status: "Active" | "Suspended" | "Pending";
};

export const PEOPLE: Person[] = [
  {
    id: "usr_1001",
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    phone: "+1 (404) 555-0134",
    location: "Atlanta, GA",
    avatar: "/doggo-1.jpg",
    joined: "Jan 12, 2025",
    kennel: "Royal Kennels",
    status: "Active",
  },
  {
    id: "usr_1002",
    name: "Sarah Williams",
    email: "sarah.w@example.com",
    phone: "+1 (214) 555-0101",
    location: "Dallas, TX",
    avatar: "/doggo-2.jpg",
    joined: "Feb 03, 2025",
    kennel: "Lone Star Bullies",
    status: "Active",
  },
  {
    id: "usr_1003",
    name: "David Brown",
    email: "david.brown@example.com",
    phone: "+1 (305) 555-0199",
    location: "Miami, FL",
    avatar: "/doggo-3.jpg",
    joined: "Feb 21, 2025",
    status: "Pending",
  },
  {
    id: "usr_1004",
    name: "Jessica Miller",
    email: "jess.miller@example.com",
    phone: "+1 (704) 555-0145",
    location: "Charlotte, NC",
    avatar: "/doge-1.webp",
    joined: "Mar 08, 2025",
    kennel: "Queen City Kennel",
    status: "Active",
  },
  {
    id: "usr_1005",
    name: "Robert Wilson",
    email: "rwilson@example.com",
    phone: "+1 (770) 555-0177",
    location: "Monroe, GA",
    avatar: "/doge-2.webp",
    joined: "Mar 30, 2025",
    status: "Suspended",
  },
  {
    id: "usr_1006",
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+1 (678) 555-0122",
    location: "Covington, GA",
    avatar: "/doge-3.webp",
    joined: "Apr 18, 2025",
    kennel: "Ironclad Bullies",
    status: "Active",
  },
  {
    id: "usr_1007",
    name: "Marcus Vance",
    email: "marcus.vance@example.com",
    phone: "+1 (323) 555-0188",
    location: "Los Angeles, CA",
    avatar: "/doggo.webp",
    joined: "Apr 22, 2025",
    kennel: "Vance Elite Bullies",
    status: "Active",
  },
];

export const DOGS: Dog[] = [
  {
    id: "dog_4829",
    bpkcId: "BPKC-004829",
    name: "Bruno Von Hause",
    breed: "American Bully",
    sex: "Male",
    color: "Lilac Tri",
    dateOfBirth: "2023-01-12",
    photo: "/doggo-1.jpg",
    ownerId: "usr_1001",
    verified: true,
    sireId: "dog_0102",
    damId: "dog_0103",
  },
  {
    id: "dog_0102",
    bpkcId: "BPKC-000102",
    name: "Titan's King",
    breed: "American Bully",
    sex: "Male",
    color: "Blue Fawn",
    dateOfBirth: "2020-05-02",
    photo: "/doggo-2.jpg",
    ownerId: "usr_1001",
    verified: true,
  },
  {
    id: "dog_0103",
    bpkcId: "BPKC-000103",
    name: "Lady Storm",
    breed: "American Bully",
    sex: "Female",
    color: "Chocolate",
    dateOfBirth: "2020-08-19",
    photo: "/doggo-3.jpg",
    ownerId: "usr_1002",
    verified: true,
  },
  {
    id: "dog_9921",
    bpkcId: "BPKC-009921",
    name: "Kingston",
    breed: "American Bully",
    sex: "Male",
    color: "Blue Brindle",
    dateOfBirth: "2022-03-10",
    photo: "/doge-1.webp",
    ownerId: "usr_1001",
    verified: true,
  },
  {
    id: "dog_9844",
    bpkcId: "BPKC-009844",
    name: "Rex",
    breed: "American Bully",
    sex: "Male",
    color: "Fawn",
    dateOfBirth: "2025-02-01",
    photo: "/doge-2.webp",
    ownerId: "usr_1001",
    verified: false,
  },
  {
    id: "dog_7710",
    bpkcId: "BPKC-007710",
    name: "Bella",
    breed: "French Bulldog",
    sex: "Female",
    color: "Blue",
    dateOfBirth: "2024-11-15",
    photo: "/doge-3.webp",
    ownerId: "usr_1002",
    verified: true,
  },
  {
    id: "dog_7711",
    bpkcId: "BPKC-007711",
    name: "Thor",
    breed: "English Bulldog",
    sex: "Male",
    color: "Red & White",
    dateOfBirth: "2023-06-21",
    photo: "/doggo.webp",
    ownerId: "usr_1001",
    verified: true,
  },
  {
    id: "dog_7712",
    bpkcId: "BPKC-007712",
    name: "Luna",
    breed: "American Bully",
    sex: "Female",
    color: "Tri Merle",
    dateOfBirth: "2023-09-03",
    photo: "/doggo-2.jpg",
    ownerId: "usr_1004",
    verified: true,
  },
  {
    id: "dog_7713",
    bpkcId: "BPKC-007713",
    name: "Max",
    breed: "Olde English Bulldogge",
    sex: "Male",
    color: "Brindle",
    dateOfBirth: "2022-12-28",
    photo: "/doggo-3.jpg",
    ownerId: "usr_1003",
    verified: false,
  },
];

export const findDog = (id: string) =>
  DOGS.find((d) => d.id === id || d.bpkcId === id);
export const findPerson = (id: string) => PEOPLE.find((p) => p.id === id);

export const formatMoney = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: n % 1 === 0 ? 0 : 2,
  });

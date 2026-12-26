/**
 * Mock data for the admin "Event Promotion Management" screens
 * (`/admin/events`, `/admin/events/queue`, `/admin/events/new`, `/admin/events/[id]`).
 *
 * Bully Pedex only promotes third-party events: a promotion moves through
 * Draft → Pending Review → (Changes Requested | Rejected | Approved) → Scheduled → Published → Expired.
 * Replace `PROMOTIONS` with an API call later; keep the `Promotion` shape.
 */

export type PromotionStatus =
  | "Draft"
  | "Pending Review"
  | "Changes Requested"
  | "Approved"
  | "Scheduled"
  | "Published"
  | "Expired"
  | "Rejected";

export const PROMOTION_CATEGORIES = [
  "Dog show",
  "Meetup",
  "Workshop",
  "Education",
  "Training",
] as const;
export type PromotionCategory = (typeof PROMOTION_CATEGORIES)[number];

export type Promotion = {
  id: string;
  title: string;
  category: PromotionCategory;
  organizer: string;
  organizerVerified: boolean;
  contactEmail: string;
  /** Organizer-confirmed date/time; empty string = not confirmed yet ("Date TBA"). */
  date: string;
  venue: string;
  website: string;
  overview: string;
  activities: string;
  benefits: string;
  cover?: string;
  gallery?: string[];
  status: PromotionStatus;
  submitted: string;
  /** Publication window, set when the promotion is scheduled. */
  startDate?: string;
  endDate?: string;
  /** Reviewer reason recorded with "Changes Requested" / "Rejected". */
  reason?: string;
};

export const PROMOTIONS: Promotion[] = [
  {
    id: "promo_101",
    title: "American Bully Showcase",
    category: "Dog show",
    organizer: "Southern Bully Kennel Club",
    organizerVerified: false,
    contactEmail: "events@southernbullykc.com",
    date: "",
    venue: "",
    website: "https://southernbullykc.com/events/showcase",
    overview:
      "Independent dog show promotion. The organizer must confirm the final description and rights to all promotional media.",
    activities: "Breed showcases · Community meetups · Education sessions",
    benefits: "Connect with enthusiasts and learn from the community",
    cover: "/event.jpg",
    status: "Pending Review",
    submitted: "Apr 22, 2025",
  },
  {
    id: "promo_102",
    title: "Community Bully Meetup",
    category: "Meetup",
    organizer: "Lone Star Bullies",
    organizerVerified: true,
    contactEmail: "hello@lonestarbullies.com",
    date: "May 17, 2025 · 11:00 AM",
    venue: "Fair Park, 1200 Grand Ave, Dallas, TX",
    website: "https://lonestarbullies.com/meetup",
    overview:
      "A relaxed community meetup for owners, breeders and families who love the American Bully.",
    activities:
      "Owner meet & greet · Puppy socialization corner · Handling tips",
    benefits:
      "Meet local breeders, swap training tips and enjoy a family-friendly day out.",
    cover: "/doggo-2.jpg",
    status: "Changes Requested",
    submitted: "Apr 20, 2025",
    reason:
      "Verify your official event URL and replace the unapproved event flyer.",
  },
  {
    id: "promo_103",
    title: "Breed Education Workshop",
    category: "Workshop",
    organizer: "Queen City Kennel",
    organizerVerified: true,
    contactEmail: "workshops@queencitykennel.com",
    date: "Jun 07, 2025 · 9:30 AM",
    venue: "Charlotte Convention Center, Charlotte, NC",
    website: "https://queencitykennel.com/workshop",
    overview:
      "Hands-on breed education covering structure, health testing and responsible pairing decisions.",
    activities:
      "Structure evaluation · Health testing panel · Pedigree reading session",
    benefits:
      "Learn directly from experienced breeders and veterinary professionals.",
    cover: "/doge-1.webp",
    status: "Approved",
    submitted: "Apr 18, 2025",
  },
  {
    id: "promo_104",
    title: "Bully Fun Show & Expo",
    category: "Dog show",
    organizer: "Ironclad Bullies",
    organizerVerified: true,
    contactEmail: "expo@ironcladbullies.com",
    date: "Jul 12, 2025 · 10:00 AM",
    venue: "Georgia International Horse Park, Conyers, GA",
    website: "https://ironcladbullies.com/expo",
    overview:
      "A fun show and vendor expo with conformation classes for every bully class.",
    activities: "Fun show rings · Vendor expo · Weight pull exhibition",
    benefits:
      "Show your dog in a friendly setting and shop from trusted vendors.",
    cover: "/doge-2.webp",
    status: "Scheduled",
    submitted: "Apr 12, 2025",
    startDate: "2025-06-01",
    endDate: "2025-07-12",
  },
  {
    id: "promo_105",
    title: "Responsible Ownership Forum",
    category: "Education",
    organizer: "Royal Kennels",
    organizerVerified: true,
    contactEmail: "forum@royalkennels.com",
    date: "May 03, 2025 · 1:00 PM",
    venue: "Atlanta Tech Village, Atlanta, GA",
    website: "https://royalkennels.com/forum",
    overview:
      "Panel discussion on responsible ownership, nutrition and lifelong care for bully breeds.",
    activities: "Expert panel · Nutrition Q&A · Rescue partner booths",
    benefits: "Practical guidance for new and experienced owners.",
    cover: "/doggo-1.jpg",
    status: "Published",
    submitted: "Apr 02, 2025",
    startDate: "2025-04-10",
    endDate: "2025-05-03",
  },
  {
    id: "promo_106",
    title: "Training & Demo Day",
    category: "Training",
    organizer: "Vance Elite Bullies",
    organizerVerified: true,
    contactEmail: "training@vanceelite.com",
    date: "Mar 22, 2025 · 10:00 AM",
    venue: "Griffith Park, Los Angeles, CA",
    website: "https://vanceelite.com/demo-day",
    overview: "Obedience and handling demonstrations with certified trainers.",
    activities: "Obedience demos · Handling clinic · Q&A with trainers",
    benefits: "See proven training methods in action.",
    cover: "/doggo-3.jpg",
    status: "Expired",
    submitted: "Mar 01, 2025",
    startDate: "2025-03-05",
    endDate: "2025-03-22",
  },
  {
    id: "promo_107",
    title: "Spring Puppy Social",
    category: "Meetup",
    organizer: "Magic City Bullies",
    organizerVerified: false,
    contactEmail: "social@magiccitybullies.com",
    date: "",
    venue: "",
    website: "",
    overview: "Early-stage draft for a spring puppy social.",
    activities: "Puppy play groups",
    benefits: "",
    status: "Draft",
    submitted: "Apr 24, 2025",
  },
  {
    id: "promo_108",
    title: "Registry Champions Invitational",
    category: "Dog show",
    organizer: "Other Registry Events LLC",
    organizerVerified: false,
    contactEmail: "info@otherregistry.example",
    date: "Aug 30, 2025",
    venue: "Orlando, FL",
    website: "https://otherregistry.example/invitational",
    overview: "Invitational show sponsored by another registry.",
    activities: "Championship rings",
    benefits: "",
    status: "Rejected",
    submitted: "Apr 10, 2025",
    reason:
      "Event sponsored by another dog registry; this promotion is ineligible.",
  },
];

/** Statuses shown on the Review Queue tab. */
export const QUEUE_STATUSES: PromotionStatus[] = [
  "Pending Review",
  "Changes Requested",
  "Approved",
];

/** Short label used in tables ("Changes Needed" in the Figma list). */
export const STATUS_TABLE_LABEL: Record<PromotionStatus, string> = {
  Draft: "Draft",
  "Pending Review": "Pending Review",
  "Changes Requested": "Changes Needed",
  Approved: "Approved",
  Scheduled: "Scheduled",
  Published: "Published",
  Expired: "Expired",
  Rejected: "Rejected",
};

/** Copy for the "Promotion Review Status" + "Promotion Lifecycle" cards per state (Figma decision states). */
export const STATUS_COPY: Record<
  PromotionStatus,
  { detail: string; nextStep: string }
> = {
  Draft: {
    detail:
      "A saved promotion draft remains private and editable. No review approval or public publishing has happened.",
    nextStep: "Complete materials and request review",
  },
  "Pending Review": {
    detail:
      "Review is pending. No publication action should occur until the organizer and materials are verified.",
    nextStep: "Record a review decision",
  },
  "Changes Requested": {
    detail:
      "The organizer must correct the official URL, event schedule or promotion artwork before approval.",
    nextStep: "Await organizer corrections",
  },
  Approved: {
    detail:
      "Review criteria satisfied. The promotion is eligible for scheduling.",
    nextStep: "Schedule publication",
  },
  Scheduled: {
    detail:
      "Approved promotion is queued for a scheduled public listing window.",
    nextStep: "Await publication",
  },
  Published: {
    detail:
      "Promotional listing is publicly discoverable. The external organizer still manages attendance, ticket fees and operations.",
    nextStep: "Monitor / expire listing",
  },
  Expired: {
    detail:
      "The promotional listing has reached its publication end date. This does not imply the external event was cancelled or concluded.",
    nextStep: "Archive promotion",
  },
  Rejected: {
    detail:
      "Rejected for ineligible or misleading promotional content. The request was not published and needs a separate eligible submission.",
    nextStep: "Return to promotion review queue",
  },
};

export const MODERATOR_CHECKLIST = [
  "Confirm organizer identity and contact",
  "Verify official URL and event schedule",
  "Check promotional claims and artwork rights",
  "Verify third-party independence",
  "Exclude other-registry-sponsored events",
  "Record a reviewer decision and reason",
];

/** Shorter checklist labels used by the tablet layout (1024 / 768 designs). */
export const MODERATOR_CHECKLIST_SHORT = [
  "Organizer identity and contact",
  "Official website and schedule",
  "Media and usage rights",
  "Independent organizer eligibility",
  "No other-registry sponsorship",
  "Record reviewer decision and reason",
];

/** "Promotion Status" card copy in the tablet layout (1024 / 768 decision-state designs). */
export const STATUS_COPY_COMPACT: Record<
  PromotionStatus,
  { chip: string; nextStep: string; detail: string }
> = {
  Draft: {
    chip: "Draft · Not public",
    nextStep: "Complete organizer materials",
    detail:
      "Draft promotions remain private and editable until a review request is submitted.",
  },
  "Pending Review": {
    chip: "Pending review",
    nextStep: "Record a review decision",
    detail:
      "No publication action should occur until the organizer and materials are verified.",
  },
  "Changes Requested": {
    chip: "Changes requested",
    nextStep: "Await organizer corrections",
    detail:
      "The event requires updated information or approved marketing materials before review can continue.",
  },
  Approved: {
    chip: "Approved",
    nextStep: "Schedule the promotion",
    detail:
      "An approved promotion can be scheduled for publication after verification.",
  },
  Scheduled: {
    chip: "Scheduled",
    nextStep: "Await scheduled publication",
    detail: "The promotion has an approved publication window.",
  },
  Published: {
    chip: "Published",
    nextStep: "Monitor public listing",
    detail:
      "Approved promotional material is visible in the Events directory; organizer runs event operations.",
  },
  Expired: {
    chip: "Expired",
    nextStep: "Archive or renew placement",
    detail:
      "The promotional visibility window ended. This does not mean the external event was cancelled.",
  },
  Rejected: {
    chip: "Rejected",
    nextStep: "Return to the review queue",
    detail:
      "This request is not eligible for promotion. No public listing was published.",
  },
};

export const APPROVAL_REQUIREMENTS = [
  "Organizer identity and contact verified",
  "Official website, dates and venue verified",
  "Photograph and flyer rights verified",
  "Promotional claims and activities reviewed",
  "Other-registry sponsorship exclusion checked",
  "Reviewer reason and decision logged",
];

export const PREPUBLICATION_CHECKLIST = [
  "Organizer contact and event URL",
  "Event date and venue information",
  "Activities and visitor advantages",
  "Flyer rights and image permission",
  "No other-registry sponsorship",
  "Approval decision recorded",
];

export const PUBLISHING_STEPS = [
  "Draft — editable, not public",
  "Pending review — awaiting decision",
  "Changes requested — organizer correction",
  "Approved — eligible for scheduling",
  "Scheduled → Published → Expired",
];

export const findPromotion = (id: string) =>
  PROMOTIONS.find((p) => p.id === id);

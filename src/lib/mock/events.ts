/**
 * Mock data for the community events area (discovery, details, promotion requests).
 * Replace with API calls during integration — pages only import from this file.
 */

export const EVENT_CATEGORIES = [
  "Dog Show",
  "Meet & Greet",
  "Championship",
] as const;
export type EventCategory = (typeof EVENT_CATEGORIES)[number];

/** Options of the "All Events" dropdown next to the search bar. */
export const EVENT_SCOPE_OPTIONS = [
  { value: "all", label: "All Events" },
  { value: "Dog Show", label: "Dog Shows" },
  { value: "Meet & Greet", label: "Meet & Greets" },
  { value: "Championship", label: "Championships" },
] as const;

export type EventItem = {
  id: string;
  title: string;
  category: EventCategory;
  /** Short line under the title on cards, e.g. "Independent organizer · Example promotion" */
  organizerLine: string;
  overview: string;
  /** Long description on the details page */
  about: string;
  dateLabel: string;
  /** ISO date used by the date filter (YYYY-MM-DD); undefined while the organizer has not confirmed */
  date?: string;
  timeLabel: string;
  venue: string;
  location: string;
  eventType: string;
  image: string;
  gallery: string[];
  /** Badge shown on the photo, e.g. "ILLUSTRATIVE EVENT" */
  badge: string;
  statusNote: string;
  expectations: string[];
  advantages: { title: string; description: string }[];
  activities: { title: string; detail: string }[];
  program: { activity: string; status: string }[];
  organizer: { name: string; description: string; websiteStatus: string };
  venueInfo: { headline: string; description: string; mapStatus: string };
  shareUrl: string;
  /**
   * Copy used by the 1024/768 responsive designs (Figma "Responsive" frames), which word
   * the same content more compactly. Falls back to the desktop fields when omitted.
   */
  compact?: EventCompactCopy;
};

export type EventCompactCopy = {
  badge: string;
  categoryLine: string;
  organizerLine: string;
  overview: string;
  expectations: string[];
  cardNote: string;
  heroSubtitle: string;
  about: string;
  advantages: { title: string; description: string }[];
  activities: string[];
  activitiesNote: string;
  program: { activity: string; status: string }[];
  eventType: string;
  organizerName: string;
  organizerDescription: string;
  websiteStatus: string;
  venueDescription: string;
  galleryTitle: string;
  galleryNote: string;
  disclaimer: string;
};

/** Illustrative hero/gallery photo extracted from the Figma export. */
export const EVENTS_HERO_IMAGE = "/figma/events/community-hero.webp";

const DEFAULT_ADVANTAGES = [
  {
    title: "Discover breed showcases",
    description: "Explore a range of bully breeds and exhibitions.",
  },
  {
    title: "Learn from the community",
    description: "See example education sessions and demonstrations.",
  },
  {
    title: "Connect with enthusiasts",
    description: "Meet dog owners, breeders, and event visitors.",
  },
];

const DEFAULT_ACTIVITIES = [
  {
    title: "Breed showcases",
    detail: "Examples of conformation and breed presentations",
  },
  {
    title: "Learning sessions",
    detail: "Responsible ownership and breed education topics",
  },
  {
    title: "Community meetups",
    detail: "Opportunities to connect with other enthusiasts",
  },
];

const DEFAULT_PROGRAM = [
  { activity: "Arrival & welcome", status: "Organizer to confirm" },
  { activity: "Show and activity sessions", status: "Program to be announced" },
  { activity: "Community networking", status: "Times to be confirmed" },
];

const DEFAULT_ORGANIZER = {
  name: "Organized by an independent third party",
  description:
    "The organizer is responsible for event operations, admission rules, attendance registration, and any payments. Bully Pedex only promotes the listing.",
  websiteStatus: "Official event website: Awaiting verification",
};

const DEFAULT_VENUE = {
  headline: "Venue information pending",
  description:
    "The organizer will provide the address, entry instructions, and relevant directions. No location or travel details are verified for this example.",
  mapStatus: "Map available once venue is confirmed",
};

export const EVENTS: EventItem[] = [
  {
    id: "american-bully-showcase",
    title: "American Bully Showcase",
    category: "Dog Show",
    organizerLine: "Independent organizer · Example promotion",
    overview:
      "A community-focused bully breed showcase with exhibitions, learning opportunities and opportunities to connect with enthusiasts.",
    about:
      "This sample event page illustrates how independent dog shows, community meetups, and breed events will appear on Bully Pedex. Organizer-supplied descriptions and confirmed details will replace these examples before publication.",
    dateLabel: "Organizer to confirm",
    timeLabel: "Organizer to confirm",
    venue: "To be announced",
    location: "Location to be announced",
    eventType: "Community bully show (example)",
    image: "/event.jpg",
    gallery: ["/event.jpg", EVENTS_HERO_IMAGE],
    badge: "ILLUSTRATIVE EVENT",
    statusNote: "Example listing only — not confirmed live inventory",
    expectations: [
      "Breed showcases",
      "Community connections",
      "Learning sessions",
    ],
    advantages: DEFAULT_ADVANTAGES,
    activities: DEFAULT_ACTIVITIES,
    program: DEFAULT_PROGRAM,
    organizer: DEFAULT_ORGANIZER,
    venueInfo: DEFAULT_VENUE,
    shareUrl: "https://example.com/events/american-bully-showcase",
    compact: {
      badge: "SAMPLE EVENT",
      categoryLine: "DOG SHOW · INDEPENDENT",
      organizerLine: "Independent organizer · Illustrative listing",
      overview:
        "A community-focused bully breed showcase featuring exhibitions, educational activities and opportunities to connect with enthusiasts.",
      expectations: ["Breed showcases", "Learning sessions", "Networking"],
      cardNote:
        "Marketing preview only. Organizer manages admissions, ticketing and on-site operations.",
      heroSubtitle: "Independent organizer · Promoted on Bully Pedex",
      about:
        "This illustrative event page demonstrates how independent shows, meetups and breed events are promoted. Verified organizer descriptions and details will be added before publication.",
      advantages: [
        {
          title: "Explore breeds",
          description: "Showcase and exhibition formats",
        },
        {
          title: "Learn together",
          description: "Community education and ownership",
        },
        {
          title: "Make connections",
          description: "Meet dog owners and breeders",
        },
      ],
      activities: [
        "Breed showcases (illustrative)",
        "Education sessions (illustrative)",
        "Community meetups (illustrative)",
      ],
      activitiesNote:
        "Final activity schedule must be confirmed by the organizer.",
      program: [
        { activity: "Welcome & arrival", status: "TBA" },
        { activity: "Community activities", status: "TBA" },
        { activity: "Networking and close", status: "TBA" },
      ],
      eventType: "Community bully show · example",
      organizerName: "Independent organizer · information pending",
      organizerDescription:
        "The organizer is responsible for admission rules, registration, payments and safe event operation. Bully Pedex only promotes approved events.",
      websiteStatus: "Official event website: awaiting verification",
      venueDescription:
        "The organizer will confirm address, venue access, and directions before publication.",
      galleryTitle: "Illustrative Event Gallery",
      galleryNote:
        "Organizer-approved photographs will replace these examples.",
      disclaimer:
        "Bully Pedex advertises independent events. Registrations, tickets, fees and event operations are managed by the external organizer.",
    },
  },
  {
    id: "southeast-bully-meet-greet",
    title: "Southeast Bully Meet & Greet",
    category: "Meet & Greet",
    organizerLine: "Lone Star Bullies · Example promotion",
    overview:
      "A relaxed afternoon for owners and breeders to meet, share experiences and introduce their dogs to the community.",
    about:
      "An informal community gathering hosted by an independent organizer. Bring your dog, meet fellow owners and learn about responsible bully ownership in a friendly setting.",
    dateLabel: "Sat, Mar 14, 2027",
    date: "2027-03-14",
    timeLabel: "11:00 AM – 4:00 PM",
    venue: "Atlanta, GA",
    location: "Piedmont Park Pavilion, Atlanta, GA",
    eventType: "Community meetup (example)",
    image: "/doggo.webp",
    gallery: ["/doggo-2.jpg", "/doggo-3.jpg"],
    badge: "ILLUSTRATIVE EVENT",
    statusNote: "Example listing only — not confirmed live inventory",
    expectations: ["Owner meetups", "Puppy socials", "Q&A with breeders"],
    advantages: DEFAULT_ADVANTAGES,
    activities: DEFAULT_ACTIVITIES,
    program: DEFAULT_PROGRAM,
    organizer: DEFAULT_ORGANIZER,
    venueInfo: DEFAULT_VENUE,
    shareUrl: "https://example.com/events/southeast-bully-meet-greet",
  },
  {
    id: "national-bully-championship",
    title: "National Bully Championship",
    category: "Championship",
    organizerLine: "Independent organizer · Example promotion",
    overview:
      "A championship-style competition featuring conformation classes, judging panels and awards for top exhibitors.",
    about:
      "An example championship listing. Judging criteria, entry rules and fees are set and managed entirely by the independent organizer.",
    dateLabel: "Fri, May 21, 2027",
    date: "2027-05-21",
    timeLabel: "9:00 AM – 6:00 PM",
    venue: "Dallas, TX",
    location: "Fair Park Exhibit Hall, Dallas, TX",
    eventType: "Championship show (example)",
    image: "/doggo-3.jpg",
    gallery: ["/doggo-1.jpg", "/doggo-2.jpg"],
    badge: "ILLUSTRATIVE EVENT",
    statusNote: "Example listing only — not confirmed live inventory",
    expectations: ["Conformation classes", "Judging panels", "Award ceremony"],
    advantages: DEFAULT_ADVANTAGES,
    activities: DEFAULT_ACTIVITIES,
    program: DEFAULT_PROGRAM,
    organizer: DEFAULT_ORGANIZER,
    venueInfo: DEFAULT_VENUE,
    shareUrl: "https://example.com/events/national-bully-championship",
  },
];

export const findEvent = (id: string) => EVENTS.find((e) => e.id === id);

/** Responsive-design copy for an event (explicit `compact` copy or derived from the desktop fields). */
export function compactCopy(e: EventItem): EventCompactCopy {
  return (
    e.compact ?? {
      badge: e.badge,
      categoryLine: `${e.category.toUpperCase()} · INDEPENDENT`,
      organizerLine: e.organizerLine,
      overview: e.overview,
      expectations: e.expectations,
      cardNote:
        "Marketing preview only. Organizer manages admissions, ticketing and on-site operations.",
      heroSubtitle: "Independent organizer · Promoted on Bully Pedex",
      about: e.about,
      advantages: e.advantages,
      activities: e.activities.map((a) => a.title),
      activitiesNote:
        "Final activity schedule must be confirmed by the organizer.",
      program: e.program,
      eventType: e.eventType,
      organizerName: e.organizer.name,
      organizerDescription: e.organizer.description,
      websiteStatus: e.organizer.websiteStatus,
      venueDescription: e.venueInfo.description,
      galleryTitle: "Illustrative Event Gallery",
      galleryNote:
        "Organizer-approved photographs will replace these examples.",
      disclaimer:
        "Bully Pedex advertises independent events. Registrations, tickets, fees and event operations are managed by the external organizer.",
    }
  );
}

/* ------------------------------------------------------------------ */
/* Promotion requests ("My Promotions")                                */
/* ------------------------------------------------------------------ */

export type PromotionStatus = "pending" | "changes" | "approved";

export type PromotionRequest = {
  id: string;
  eventId?: string;
  title: string;
  category: EventCategory;
  date: string;
  venue: string;
  organizer: string;
  email: string;
  website: string;
  overview: string;
  activities?: string;
  advantages?: string;
  status: PromotionStatus;
  submittedAt: string;
  image: string;
};

export const PROMOTION_STATUS_COPY: Record<
  PromotionStatus,
  {
    eyebrow: string;
    badge: string;
    headline: string;
    message: string;
    nextStep: string;
    guidance: string;
  }
> = {
  pending: {
    eyebrow: "REQUEST PENDING REVIEW",
    badge: "PENDING REVIEW",
    headline: "Request Received for Review",
    message:
      "Your event promotion request is awaiting review. Bully Pedex will evaluate the organizer details, official URL and promotional materials before deciding whether to publish.",
    nextStep: "Review in progress",
    guidance:
      "You can monitor the request in My Promotions. Approval is not guaranteed, and no event ticketing or operations are handled here.",
  },
  changes: {
    eyebrow: "REQUEST NEEDS UPDATES",
    badge: "CHANGES REQUESTED",
    headline: "Changes Requested",
    message:
      "The review team needs clearer event information, an updated organizer link or an approved flyer before the request can move forward.",
    nextStep: "Organizer action required",
    guidance:
      "Return to your promotion request to update the requested materials. This is a demonstration state; no actual correction request was issued.",
  },
  approved: {
    eyebrow: "PROMOTION APPROVAL PREVIEW",
    badge: "APPROVED · EXAMPLE",
    headline: "Approved for Promotion",
    message:
      "Once an organizer request passes review, the event can be scheduled for publication in the Bully Pedex Events directory.",
    nextStep: "Publication scheduled by reviewer",
    guidance:
      "The independent organizer still manages the venue, attendance registration, fees, safety and event operations.",
  },
};

/** Example requests shown in "My Promotions" for the signed-in demo user. */
export const PROMOTION_REQUESTS: PromotionRequest[] = [
  {
    id: "req-1001",
    title: "Lone Star Bully Showdown",
    category: "Dog Show",
    date: "2027-02-20",
    venue: "Houston, TX",
    organizer: "Lone Star Bullies",
    email: "events@lonestarbullies.example",
    website: "https://lonestarbullies.example/showdown",
    overview: "Independent conformation show for bully breeds.",
    status: "pending",
    submittedAt: "Dec 02, 2026",
    image: "/event.jpg",
  },
  {
    id: "req-1002",
    title: "Gulf Coast Bully Meetup",
    category: "Meet & Greet",
    date: "2027-04-10",
    venue: "Mobile, AL",
    organizer: "Gulf Coast Bully Club",
    email: "hello@gulfcoastbully.example",
    website: "https://gulfcoastbully.example/meetup",
    overview: "Community meetup for local owners and breeders.",
    status: "changes",
    submittedAt: "Nov 18, 2026",
    image: "/doggo-2.jpg",
  },
  {
    id: "req-1003",
    title: "Midwest Bully Classic",
    category: "Championship",
    date: "2027-06-05",
    venue: "Columbus, OH",
    organizer: "Midwest Classic Events",
    email: "info@midwestclassic.example",
    website: "https://midwestclassic.example",
    overview: "Annual classic championship show.",
    status: "approved",
    submittedAt: "Oct 30, 2026",
    image: "/doggo-1.jpg",
  },
];

export const PROMOTION_GUIDELINES = [
  {
    title: "Eligible Event Promotions",
    detail:
      "Independent shows, meetups and community events supplied by their organizers for promotional review.",
  },
  {
    title: "Not Eligible for Promotion",
    detail:
      "Other-registry-hosted or sponsored events, incomplete organizer details, or misleading promotional claims.",
  },
  {
    title: "Review & Publication",
    detail:
      "Requests are reviewed before publishing. Approval is not automatic; corrections may be requested.",
  },
  {
    title: "Promotional Materials",
    detail:
      "Provide the official event URL, organizer contact, date, venue, activities, advantages and suitable event artwork.",
  },
];

/** Guideline cards in the 1024/768 responsive design. */
export const PROMOTION_GUIDELINES_COMPACT = [
  {
    title: "Eligible Promotions",
    detail:
      "Independent shows, meetups and community events submitted by authorized organizers.",
  },
  {
    title: "Not Eligible",
    detail:
      "Events hosted or sponsored by other registries, misleading claims or incomplete documents.",
  },
  {
    title: "Review & Publication",
    detail:
      "All requests are reviewed and may require corrections before Bully Pedex promotes them.",
  },
  {
    title: "Required Materials",
    detail:
      "Organizer contact, official URL, date, venue, highlights, advantages and approved promotional artwork.",
  },
];

/** Promotion request fee charged on the payment step. */
export const PROMOTION_FEE = 100;

export const REQUEST_SIDEBAR_RULES = [
  "Independent organizers may request promotion for eligible events.",
  "Other-registry-hosted or sponsored events are not eligible.",
  "Organizer website, event details and creative assets are required.",
];

export const REQUEST_NEXT_STEPS = [
  "Bully Pedex reviews the organizer and materials.",
  "We may ask for corrections or a clearer official link.",
  "Approved promotions appear in the Events directory.",
  "You remain responsible for the event and admission.",
];

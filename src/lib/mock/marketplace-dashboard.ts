/**
 * Mock data for the signed-in breeder's marketplace dashboard
 * (`/marketplace/dashboard/**`).
 *
 * Frontend-only: during API integration replace these exports with fetch
 * calls that return the same shapes. Pages only read this data through the
 * dashboard store (`src/components/marketplace-dashboard/store.tsx`).
 */

export type ListingCategory = "Dog" | "Puppy" | "Stud Service";
export type ListingStatus =
  | "Active"
  | "Pending Approval"
  | "Rejected"
  | "Archived";

export type HealthReport = {
  name: string;
  issuer: string;
  meta: string;
};

export type MyListing = {
  id: string;
  name: string;
  category: ListingCategory;
  status: ListingStatus;
  breed: string;
  /** e.g. "American Bully (Standard)" */
  variety: string;
  color: string;
  pattern: string;
  sex: "Male" | "Female";
  age: string;
  dateOfBirth: string;
  bpkcId: string;
  location: string;
  price: number;
  /** shown under the price, e.g. "STUD FEE" */
  priceLabel: string;
  availability: string;
  views: number;
  viewsTrend: number;
  inquiries: number;
  unreadInquiries: number;
  saves: number;
  photos: string[];
  verifiedStud: boolean;
  visible: boolean;
  featured: boolean;
  description: string[];
  healthReports: HealthReport[];
  createdAt: string;
};

export const PLAN_LIMITS = {
  Basic: { listings: 5, photos: 5, video: 0 },
  Premium: { listings: 25, photos: 15, video: 1 },
} as const;

const KINGSTON_ABOUT = [
  "Kingston is an exceptional Lilac Tri American Bully, representing the pinnacle of our breeding program at Royal Kennels. He boasts incredibly correct structure, massive bone density, and a perfectly blocky head type, all wrapped in a stunning and rare lilac tri-color coat.",
  "He is fully health tested and cleared for genetic markers. Kingston is a proven producer, passing down his structural integrity and calm, confident temperament to his offspring. We are offering limited stud services to approved females only.",
];

const EMBARK: HealthReport = {
  name: "Embark DNA Genetic Panel.pdf",
  issuer: "Embark Veterinary • Verified Aug 2026",
  meta: "2.4 MB • 210+ Variants Screened",
};

export const MY_LISTINGS: MyListing[] = [
  {
    id: "kingston",
    name: "Kingston",
    category: "Stud Service",
    status: "Active",
    breed: "American Bully",
    variety: "American Bully (Standard)",
    color: "Blue Brindle",
    pattern: "Tri-Color",
    sex: "Male",
    age: "2 Years, 4 Months",
    dateOfBirth: "12 Jan 2024",
    bpkcId: "BPKC-009921",
    location: "Los Angeles, CA",
    price: 1500,
    priceLabel: "STUD FEE",
    availability: "Available for booking",
    views: 342,
    viewsTrend: 14,
    inquiries: 18,
    unreadInquiries: 3,
    saves: 45,
    photos: [
      "/figma/marketplace/kingston-shirt.webp",
      "/figma/marketplace/kingston-head.webp",
      "/figma/marketplace/kingston-side.webp",
      "/figma/marketplace/kingston-run.webp",
      "/figma/marketplace/kingston.webp",
      "/doge-1.webp",
      "/doggo-1.jpg",
    ],
    verifiedStud: true,
    visible: true,
    featured: true,
    description: KINGSTON_ABOUT,
    healthReports: [EMBARK],
    createdAt: "2026-12-09",
  },
  {
    id: "rex",
    name: "Rex",
    category: "Puppy",
    status: "Pending Approval",
    breed: "American Bully",
    variety: "American Bully (Pocket)",
    color: "Fawn",
    pattern: "Solid",
    sex: "Male",
    age: "10 Months",
    dateOfBirth: "01 Feb 2026",
    bpkcId: "BPKC-009844",
    location: "Atlanta, GA",
    price: 1200,
    priceLabel: "LISTING PRICE",
    availability: "Available now",
    views: 0,
    viewsTrend: 0,
    inquiries: 0,
    unreadInquiries: 0,
    saves: 0,
    photos: ["/doge-2.webp", "/doggo-3.jpg", "/doggo-2.jpg"],
    verifiedStud: false,
    visible: false,
    featured: false,
    description: [
      "Rex is a compact pocket American Bully puppy with a fawn coat, a big head and an easy-going temperament. Raised in-home with kids and other dogs.",
    ],
    healthReports: [],
    createdAt: "2026-12-08",
  },
  {
    id: "thor",
    name: "Thor",
    category: "Dog",
    status: "Active",
    breed: "English Bulldog",
    variety: "English Bulldog",
    color: "Red & White",
    pattern: "Piebald",
    sex: "Male",
    age: "3 Years",
    dateOfBirth: "21 Jun 2023",
    bpkcId: "BPKC-007711",
    location: "Covington, GA",
    price: 3800,
    priceLabel: "LISTING PRICE",
    availability: "Available now",
    views: 286,
    viewsTrend: 8,
    inquiries: 11,
    unreadInquiries: 1,
    saves: 31,
    photos: ["/doggo.webp", "/doggo-1.jpg", "/doge-3.webp"],
    verifiedStud: false,
    visible: true,
    featured: false,
    description: [
      "Thor is a well-socialized adult English Bulldog with excellent breathing, a calm temperament and full health records.",
    ],
    healthReports: [EMBARK],
    createdAt: "2026-11-20",
  },
  {
    id: "bella",
    name: "Bella",
    category: "Puppy",
    status: "Active",
    breed: "French Bulldog",
    variety: "French Bulldog",
    color: "Blue",
    pattern: "Solid",
    sex: "Female",
    age: "1 Year",
    dateOfBirth: "15 Nov 2025",
    bpkcId: "BPKC-007710",
    location: "Dallas, TX",
    price: 4200,
    priceLabel: "LISTING PRICE",
    availability: "Available now",
    views: 198,
    viewsTrend: 21,
    inquiries: 9,
    unreadInquiries: 0,
    saves: 27,
    photos: ["/doge-3.webp", "/doggo-2.jpg", "/doge-1.webp"],
    verifiedStud: false,
    visible: true,
    featured: false,
    description: [
      "Bella is a playful blue French Bulldog with a sweet personality, vaccinated and microchipped.",
    ],
    healthReports: [],
    createdAt: "2026-11-12",
  },
  {
    id: "titan",
    name: "Titan",
    category: "Stud Service",
    status: "Active",
    breed: "American Bully",
    variety: "American Bully (XL)",
    color: "Blue Fawn",
    pattern: "Solid",
    sex: "Male",
    age: "4 Years",
    dateOfBirth: "02 May 2022",
    bpkcId: "BPKC-000102",
    location: "Los Angeles, CA",
    price: 1500,
    priceLabel: "STUD FEE",
    availability: "Available for booking",
    views: 512,
    viewsTrend: 5,
    inquiries: 6,
    unreadInquiries: 0,
    saves: 52,
    photos: ["/doggo-2.jpg", "/doge-1.webp", "/doggo-1.jpg"],
    verifiedStud: true,
    visible: true,
    featured: true,
    description: [
      "Titan is a proven XL stud with a massive frame and a calm, confident temperament.",
    ],
    healthReports: [EMBARK],
    createdAt: "2026-10-30",
  },
  {
    id: "luna",
    name: "Luna",
    category: "Dog",
    status: "Pending Approval",
    breed: "American Bully",
    variety: "American Bully (Standard)",
    color: "Tri Merle",
    pattern: "Merle",
    sex: "Female",
    age: "3 Years",
    dateOfBirth: "03 Sep 2023",
    bpkcId: "BPKC-007712",
    location: "Charlotte, NC",
    price: 2600,
    priceLabel: "LISTING PRICE",
    availability: "Available now",
    views: 0,
    viewsTrend: 0,
    inquiries: 0,
    unreadInquiries: 0,
    saves: 0,
    photos: ["/doggo-3.jpg", "/doge-2.webp"],
    verifiedStud: false,
    visible: false,
    featured: false,
    description: [
      "Luna is a tri merle American Bully female with great structure and temperament.",
    ],
    healthReports: [],
    createdAt: "2026-12-06",
  },
];

/** Monthly engagement points for the listing analytics sparkline. */
export const ENGAGEMENT_TREND = [
  12, 18, 15, 22, 19, 27, 24, 31, 29, 36, 33, 42,
];

// ---------------------------------------------------------------------------
// Inquiries & offers
// ---------------------------------------------------------------------------

export type InquiryStatus =
  | "Pending"
  | "Accepted"
  | "Rejected"
  | "Counter Offered";
export type InquiryDirection = "received" | "sent";

export type InquiryEvent = {
  title: string;
  date: string;
  body: string;
  tone: "neutral" | "brand" | "danger" | "success";
};

export type Inquiry = {
  id: string;
  direction: InquiryDirection;
  listingName: string;
  /** small tag next to the dog name, e.g. "STUD" */
  tag: string;
  dogMeta: string;
  photo: string;
  status: InquiryStatus;
  /** buyer (received) or seller/breeder (sent) */
  counterparty: string;
  counterpartyLocation: string;
  counterpartyRating: string;
  offer: number;
  listedPrice: number;
  /** latest counter offer amount, when status is "Counter Offered" */
  counter?: number;
  /** who sent the latest counter */
  counterBy?: "me" | "them";
  agreedPrice?: number;
  note: string;
  statusNote?: string;
  time: string;
  history: InquiryEvent[];
};

const JOHN_NOTE =
  "Hi John, I'm interested in booking Kingston for an upcoming breeding cycle in mid-November. FedEx chilled semen shipping with 80%+ motility guarantee to Los Angeles. I can complete the deposit immediately upon acceptance.";

export const INQUIRIES: Inquiry[] = [
  {
    id: "inq-1001",
    direction: "received",
    listingName: "Kingston",
    tag: "STUD",
    dogMeta: "American Bully (Standard) • Lilac Tri • #BPKC-009921",
    photo: "/doge-1.webp",
    status: "Pending",
    counterparty: "John's Bully Kennel",
    counterpartyLocation: "Dallas, TX",
    counterpartyRating: "4.9 rating (34 reviews)",
    offer: 900,
    listedPrice: 1500,
    note: JOHN_NOTE,
    time: "Received Today, 10:24 AM",
    history: [
      {
        title: "Offer Submitted",
        date: "Today • 10:24 AM",
        body: "John's Bully Kennel offered $900.00 for 1 breeding session (Chilled Semen via FedEx Priority).",
        tone: "neutral",
      },
    ],
  },
  {
    id: "inq-1002",
    direction: "received",
    listingName: "Rex Puppy",
    tag: "PUPPY",
    dogMeta: "American Bully (Pocket) • Fawn • #BPKC-009844",
    photo: "/doge-2.webp",
    status: "Accepted",
    counterparty: "Elena Rostova",
    counterpartyLocation: "San Diego, CA",
    counterpartyRating: "5.0 rating (12 reviews)",
    offer: 1200,
    listedPrice: 1200,
    agreedPrice: 1200,
    note: "Sample agreement recorded. Delivery arrangements remain unconfirmed.",
    time: "Yesterday, 3:15 PM",
    history: [
      {
        title: "Offer Submitted",
        date: "Dec 8, 2026 • 11:02 AM",
        body: "Elena Rostova offered $1,200.00 for Rex.",
        tone: "neutral",
      },
      {
        title: "Offer Accepted",
        date: "Dec 9, 2026 • 3:15 PM",
        body: "Royal Kennels accepted the offer at $1,200.00.",
        tone: "success",
      },
    ],
  },
  {
    id: "inq-1003",
    direction: "received",
    listingName: "Titan - American Bully XL",
    tag: "XL STUD",
    dogMeta: "American Bully (XL) • Blue Fawn • #BPKC-000102",
    photo: "/doggo-2.jpg",
    status: "Rejected",
    counterparty: "Apex Bullies",
    counterpartyLocation: "Houston, TX",
    counterpartyRating: "4.6 rating (19 reviews)",
    offer: 700,
    listedPrice: 1500,
    note: JOHN_NOTE,
    statusNote:
      "Counter offer was declined. Listing stud price non-negotiable for external matings without health panel.",
    time: "Closed 3 days ago",
    history: [
      {
        title: "Initial Buyer Offer Submitted",
        date: "Sep 28, 2026 • 2:15 PM",
        body: "Apex Bullies offered $700.00 for 1 breeding session (Frozen Semen via Priority Shipping).",
        tone: "neutral",
      },
      {
        title: "Breeder Counter-Offer Sent",
        date: "Sep 29, 2026 • 9:00 AM",
        body: "Royal Kennels proposed reduced rate of $1,350.00 conditioned on first pick of female pup option.",
        tone: "brand",
      },
      {
        title: "Counter-Offer Declined / Inquiry Closed",
        date: "Oct 3, 2026 • 4:20 PM",
        body: "Negotiation terminated by Royal Kennels due to unprovided dam genetic panel clearance.",
        tone: "danger",
      },
    ],
  },
  {
    id: "inq-1004",
    direction: "received",
    listingName: "Bella Puppy - Lilac Tri",
    tag: "PUPPY",
    dogMeta: "French Bulldog • Blue • #BPKC-007710",
    photo: "/doge-3.webp",
    status: "Counter Offered",
    counterparty: "Sarah Jenkins",
    counterpartyLocation: "Phoenix, AZ",
    counterpartyRating: "4.8 rating (8 reviews)",
    offer: 1200,
    listedPrice: 1500,
    counter: 1400,
    counterBy: "me",
    note: "Offered $1,450 including 1-year genetic health guarantee and second round vaccination package.",
    time: "Awaiting Sarah's response (Expires in 18h)",
    history: [
      {
        title: "Offer Submitted",
        date: "Dec 9, 2026 • 8:40 AM",
        body: "Sarah Jenkins offered $1,200.00 for Bella.",
        tone: "neutral",
      },
      {
        title: "Breeder Counter-Offer Sent",
        date: "Dec 9, 2026 • 6:10 PM",
        body: "Royal Kennels countered at $1,400.00.",
        tone: "brand",
      },
    ],
  },
  {
    id: "inq-1005",
    direction: "received",
    listingName: "Thor",
    tag: "DOG",
    dogMeta: "English Bulldog • Red & White • #BPKC-007711",
    photo: "/doggo.webp",
    status: "Pending",
    counterparty: "Marcus Vance",
    counterpartyLocation: "Los Angeles, CA",
    counterpartyRating: "4.7 rating (22 reviews)",
    offer: 3400,
    listedPrice: 3800,
    note: "Would you consider $3,400 with pickup this weekend? Happy to send a deposit today.",
    time: "Received Today, 8:05 AM",
    history: [
      {
        title: "Offer Submitted",
        date: "Today • 8:05 AM",
        body: "Marcus Vance offered $3,400.00 for Thor.",
        tone: "neutral",
      },
    ],
  },
  {
    id: "inq-2001",
    direction: "sent",
    listingName: "Kingston",
    tag: "STUD",
    dogMeta: "American Bully (Standard) • Lilac Tri • #BPKC-009921",
    photo: "/doggo-1.jpg",
    status: "Pending",
    counterparty: "John's Bully Kennel",
    counterpartyLocation: "Dallas, TX",
    counterpartyRating: "4.9 rating (34 reviews)",
    offer: 900,
    listedPrice: 1500,
    note: "Inquiry regarding Thor stud availability for December 2026 season. 4-panel health docs attached. DNA clear on OFA.",
    time: "Sent Today, 10:24 AM",
    history: [
      {
        title: "Offer Submitted",
        date: "Today • 10:24 AM",
        body: "You offered $900.00 for 1 breeding session.",
        tone: "neutral",
      },
    ],
  },
  {
    id: "inq-2002",
    direction: "sent",
    listingName: "Rex Puppy",
    tag: "PUPPY",
    dogMeta: "American Bully (Pocket) • Fawn • #BPKC-009844",
    photo: "/doggo-3.jpg",
    status: "Accepted",
    counterparty: "Elena Rostova",
    counterpartyLocation: "San Diego, CA",
    counterpartyRating: "5.0 rating (12 reviews)",
    offer: 900,
    listedPrice: 1500,
    agreedPrice: 900,
    note: "Sample agreement recorded. Delivery arrangements remain unconfirmed.",
    time: "Yesterday, 3:15 PM",
    history: [
      {
        title: "Offer Submitted",
        date: "Dec 8, 2026 • 9:00 AM",
        body: "You offered $900.00.",
        tone: "neutral",
      },
      {
        title: "Offer Accepted",
        date: "Dec 9, 2026 • 3:15 PM",
        body: "Elena Rostova accepted your offer.",
        tone: "success",
      },
    ],
  },
  {
    id: "inq-2003",
    direction: "sent",
    listingName: "Titan - American Bully XL",
    tag: "XL STUD",
    dogMeta: "American Bully (XL) • Blue Fawn • #BPKC-000102",
    photo: "/doge-2.webp",
    status: "Rejected",
    counterparty: "Apex Bullies",
    counterpartyLocation: "Houston, TX",
    counterpartyRating: "4.6 rating (19 reviews)",
    offer: 700,
    listedPrice: 1500,
    note: JOHN_NOTE,
    statusNote:
      "Counter offer was declined. Listing stud price non-negotiable for external matings without health panel.",
    time: "Closed 3 days ago",
    history: [
      {
        title: "Offer Submitted",
        date: "Sep 28, 2026 • 2:15 PM",
        body: "You offered $700.00 for 1 breeding session (Frozen Semen via Priority Shipping).",
        tone: "neutral",
      },
      {
        title: "Breeder Counter-Offer Sent",
        date: "Sep 29, 2026 • 9:00 AM",
        body: "Apex Bullies proposed a rate of $1,350.00 conditioned on first pick of female pup option.",
        tone: "brand",
      },
      {
        title: "Counter-Offer Declined / Inquiry Closed",
        date: "Oct 3, 2026 • 4:20 PM",
        body: "Negotiation terminated due to unprovided dam genetic panel clearance.",
        tone: "danger",
      },
    ],
  },
  {
    id: "inq-2004",
    direction: "sent",
    listingName: "Bella Puppy - Lilac Tri",
    tag: "PUPPY",
    dogMeta: "French Bulldog • Lilac Tri • #BPKC-007790",
    photo: "/doge-3.webp",
    status: "Counter Offered",
    counterparty: "Ironclad Bullies",
    counterpartyLocation: "Covington, GA",
    counterpartyRating: "4.9 rating (41 reviews)",
    offer: 1200,
    listedPrice: 1500,
    counter: 1350,
    counterBy: "them",
    note: "Hi, I'd like to reserve Bella for our family. We can pick her up in person in Covington and are happy to sign your puppy contract.",
    time: "Counter received (Expires in 48 hrs)",
    history: [
      {
        title: "Offer Submitted",
        date: "Dec 7, 2026 • 1:00 PM",
        body: "You offered $1,200.00 for Bella.",
        tone: "neutral",
      },
      {
        title: "Breeder Counter-Offer Sent",
        date: "Dec 8, 2026 • 9:30 AM",
        body: "Ironclad Bullies countered at $1,350.00.",
        tone: "brand",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Messages
// ---------------------------------------------------------------------------

export type ChatAttachment = {
  name: string;
  meta: string;
  verified?: boolean;
  kind: "pdf" | "doc";
};

export type ChatMessage = {
  id: string;
  from: "me" | "them";
  text: string;
  time: string;
  attachments?: ChatAttachment[];
};

export type Conversation = {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
  online: boolean;
  context: string;
  location: string;
  replies: string;
  lastTime: string;
  unread: number;
  messages: ChatMessage[];
};

export const CONVERSATIONS: Conversation[] = [
  {
    id: "c-john",
    name: "John's Bully Kennel",
    avatar: "/doggo-1.jpg",
    initials: "JB",
    online: true,
    context: "Kingston • Stud Service",
    location: "Dallas, TX",
    replies: "Typically replies in 15m",
    lastTime: "10:24 AM",
    unread: 2,
    messages: [
      {
        id: "m1",
        from: "them",
        text: "Hi Royal Kennels! I am very interested in booking Kingston for an upcoming breeding cycle in November with our female dam Luna. Is his collection and shipping window open?",
        time: "10:15 AM",
      },
      {
        id: "m2",
        from: "me",
        text: "Hello John! Yes, Kingston is available in mid-November. We require a 48-hr notice for chilled semen collection and ship with 80%+ guaranteed motility via FedEx Priority Overnight.",
        time: "10:18 AM",
      },
      {
        id: "m3",
        from: "them",
        text: "Thanks! We just sent over the $900 offer. Also attached Luna's 4-panel DNA and ABKC pedigree papers for your review. Let me know if that works!",
        time: "10:24 AM",
        attachments: [
          {
            name: "Luna_ABKC_5Gen_Pedigree.pdf",
            meta: "1.8 MB",
            verified: true,
            kind: "pdf",
          },
          {
            name: "Luna_OFA_Clearance.pdf",
            meta: "2.1 MB • Health Cleared",
            kind: "doc",
          },
        ],
      },
      {
        id: "m4",
        from: "them",
        text: "That sounds perfect. Will FedEx chilled shipping arrive by Thursday morning? Our reproductive vet is booked for Thursday afternoon.",
        time: "10:24 AM",
      },
    ],
  },
  {
    id: "c-elena",
    name: "Elena Rostova",
    avatar: "/doggo-2.jpg",
    initials: "ER",
    online: true,
    context: "Rex • Puppy Adoption",
    location: "San Diego, CA",
    replies: "Typically replies in 1h",
    lastTime: "Yesterday",
    unread: 1,
    messages: [
      {
        id: "m1",
        from: "me",
        text: "Deposit received, thank you! Rex is ready for his new home.",
        time: "2:58 PM",
      },
      {
        id: "m2",
        from: "them",
        text: "Deposit receipt received! When will the puppy health guarantee certificate and microchip number be shared?",
        time: "3:15 PM",
      },
    ],
  },
  {
    id: "c-marcus",
    name: "Marcus Vance",
    avatar: "/doggo.webp",
    initials: "MV",
    online: false,
    context: "Bella • Lilac Tri Female",
    location: "Los Angeles, CA",
    replies: "Typically replies in 3h",
    lastTime: "2 days ago",
    unread: 0,
    messages: [
      {
        id: "m1",
        from: "me",
        text: "Bella is available for a video walkthrough this week.",
        time: "11:20 AM",
      },
      {
        id: "m2",
        from: "them",
        text: "Understood, we would love to schedule a FaceTime video call to see Bella this Saturday morning.",
        time: "11:42 AM",
      },
    ],
  },
  {
    id: "c-apex",
    name: "Apex Bullies",
    initials: "AB",
    online: false,
    context: "Titan • Stud Service",
    location: "Houston, TX",
    replies: "Typically replies in 1d",
    lastTime: "3 days ago",
    unread: 0,
    messages: [
      {
        id: "m1",
        from: "them",
        text: "Thanks for clarifying the semen motility guarantee terms. We will discuss with our co-owner.",
        time: "9:10 AM",
      },
    ],
  },
  {
    id: "c-sarah",
    name: "Sarah Jenkins",
    avatar: "/doge-3.webp",
    initials: "SJ",
    online: false,
    context: "Thor • Stud Booking",
    location: "Phoenix, AZ",
    replies: "Typically replies in 2h",
    lastTime: "Oct 8",
    unread: 0,
    messages: [
      {
        id: "m1",
        from: "them",
        text: "We are planning our breeding for next spring. Can we reserve a slot early?",
        time: "4:30 PM",
      },
    ],
  },
  {
    id: "c-ironclad",
    name: "Ironclad Bullies",
    initials: "IB",
    online: false,
    context: "Breeder Inquiry",
    location: "Covington, GA",
    replies: "Typically replies in 4h",
    lastTime: "Sep 29",
    unread: 0,
    messages: [
      {
        id: "m1",
        from: "them",
        text: "Hey Royal Kennels, great win at the ABKC Nationals! Would love to collaborate.",
        time: "1:05 PM",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Favorites & featured opportunities
// ---------------------------------------------------------------------------

export type SavedListing = {
  id: string;
  name: string;
  tag: "Puppy" | "Stud" | "Adult";
  category: "Dogs & Puppies" | "Stud Service";
  subtitle: string;
  meta: string;
  location: string;
  priceText: string;
  priceLabel: string;
  photo: string;
};

export const FAVORITES: SavedListing[] = [
  {
    id: "lst_blue_litter",
    name: "Blue Bully Litter",
    tag: "Puppy",
    category: "Dogs & Puppies",
    subtitle: "American Bully Puppies",
    meta: "Demo listing",
    location: "Atlanta, GA",
    priceText: "From $2,500",
    priceLabel: "LISTING PRICE",
    photo: "/figma/marketplace/listing-blue-bully-litter.webp",
  },
  {
    id: "lst_bella_fr",
    name: "Bella",
    tag: "Puppy",
    category: "Dogs & Puppies",
    subtitle: "French Bulldog Puppy",
    meta: "Demo listing",
    location: "Dallas, TX",
    priceText: "$4,200",
    priceLabel: "LISTING PRICE",
    photo: "/figma/marketplace/listing-bella.webp",
  },
  {
    id: "lst_king",
    name: "King",
    tag: "Puppy",
    category: "Dogs & Puppies",
    subtitle: "English Bulldog Puppy",
    meta: "Demo listing",
    location: "Miami, FL",
    priceText: "$2,800",
    priceLabel: "LISTING PRICE",
    photo: "/figma/marketplace/listing-king.webp",
  },
  {
    id: "lst_coco",
    name: "Coco",
    tag: "Stud",
    category: "Stud Service",
    subtitle: "French Bulldog • Male • 1 year",
    meta: "#BPX-1006",
    location: "Covington, GA",
    priceText: "Inquire",
    priceLabel: "STUD SERVICE",
    photo: "/figma/marketplace/listing-bpx-coco.webp",
  },
];

/** Price to feature one listing (Figma "Pay $100.00 & Submit"). */
export const FEATURE_PRICE = 100;

// ---------------------------------------------------------------------------
// Reviews about this seller
// ---------------------------------------------------------------------------

export type SellerReview = {
  id: string;
  author: string;
  avatar?: string;
  initials: string;
  badge: "Verified Breeder" | "Verified Client" | "Verified Buyer";
  when: string;
  context: string;
  category: "Dogs & Puppies" | "Stud Service";
  rating: number;
  body: string;
};

export const REVIEW_SUMMARY = {
  average: 4.9,
  total: 28,
  distribution: [
    { stars: 5, percent: 88 },
    { stars: 4, percent: 10 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 0 },
    { stars: 1, percent: 0 },
  ],
};

export const MY_REVIEWS: SellerReview[] = [
  {
    id: "r1",
    author: "Elena Rostova",
    avatar: "/doggo-2.jpg",
    initials: "ER",
    badge: "Verified Breeder",
    when: "2 weeks ago",
    context: "Verified Stud Client",
    category: "Stud Service",
    rating: 5,
    body: "Kingston produced an extraordinary litter of 8 healthy, active pups! Exceptional bone structure and head size just like his sire. The AI shipping process was seamless and arrived next-day in perfect condition.",
  },
  {
    id: "r2",
    author: "David Kim",
    initials: "DK",
    badge: "Verified Client",
    when: "2 months ago",
    context: "Progesterone & Breeding",
    category: "Stud Service",
    rating: 5,
    body: "Super communicative breeder, provided all progesterone testing coordination and semen analysis certificates. High motility and great results.",
  },
  {
    id: "r3",
    author: "Marcus Vance",
    avatar: "/doggo.webp",
    initials: "MV",
    badge: "Verified Buyer",
    when: "3 months ago",
    context: "American Bully Puppy",
    category: "Dogs & Puppies",
    rating: 5,
    body: "Purchased a lilac pocket bully male from Royal Kennels. The flight nanny delivery was directly to Chicago O'Hare with zero stress. Full pedigree paperwork and shot records were completely verified. Would 100% deal with them again!",
  },
  {
    id: "r4",
    author: "Sarah Jenkins",
    avatar: "/doge-3.webp",
    initials: "SJ",
    badge: "Verified Buyer",
    when: "4 months ago",
    context: "French Bulldog Puppy",
    category: "Dogs & Puppies",
    rating: 4,
    body: "Beautiful, healthy puppy and very honest communication. Pickup took a little longer to arrange than expected, but everything was handled professionally.",
  },
  {
    id: "r5",
    author: "Apex Bullies",
    initials: "AB",
    badge: "Verified Breeder",
    when: "5 months ago",
    context: "Verified Stud Client",
    category: "Stud Service",
    rating: 5,
    body: "Second time using Titan. Great collection timing, quick shipping and a strong litter again. Highly recommended stud service.",
  },
];

// ---------------------------------------------------------------------------
// Listing reports (buyer reports about my listings)
// ---------------------------------------------------------------------------

export type ReportStatus =
  | "Action Required"
  | "Under Investigation"
  | "Resolved"
  | "Deleted";

export type ListingReport = {
  id: string;
  listingName: string;
  listingTag: string;
  listingSubtitle: string;
  listingPrice: number;
  photo: string;
  status: ReportStatus;
  reporter: string;
  reporterLocation: string;
  reason: string;
  summary: string;
  buyerNote: string;
  received: string;
  response?: string;
  responseFile?: HealthReport;
  adminNote?: string;
  timeline: { label: string; date: string }[];
};

const REPORT_SUMMARY =
  '"Inquiry regarding Thor stud availability for December 2026 season. 4-panel health docs attached. DNA clear on OFA."';

export const LISTING_REPORTS: ListingReport[] = [
  {
    id: "rep-301",
    listingName: "Kingston",
    listingTag: "STUD",
    listingSubtitle: "American Bully • Stud Service",
    listingPrice: 1500,
    photo: "/doge-1.webp",
    status: "Action Required",
    reporter: "John's Bully Kennel",
    reporterLocation: "Dallas, TX",
    reason: "Fake listing / Scam",
    summary: REPORT_SUMMARY,
    buyerNote:
      "“Seller requested an unlisted deposit wire transfer outside the Bully Pedex guarantee before providing ABKC pedigree registration papers.”",
    received: "Received Today, 10:24 AM",
    timeline: [{ label: "Report submitted by buyer", date: "Today, 10:24 AM" }],
  },
  {
    id: "rep-302",
    listingName: "Kingston",
    listingTag: "STUD",
    listingSubtitle: "American Bully • Stud Service",
    listingPrice: 1500,
    photo: "/doggo-1.jpg",
    status: "Under Investigation",
    reporter: "John's Bully Kennel",
    reporterLocation: "Dallas, TX",
    reason: "Incorrect pedigree",
    summary: REPORT_SUMMARY,
    buyerNote:
      "“The sire listed on the pedigree does not match the registration certificate shown in the photos.”",
    received: "Received Dec 6, 2026",
    response:
      "The pedigree was updated after re-registration with Bully Pedex. The attached genetic panel confirms the sire. Happy to provide anything else the team needs.",
    responseFile: EMBARK,
    timeline: [
      { label: "Report submitted by buyer", date: "Dec 6, 2026, 9:12 AM" },
      { label: "You responded with proof", date: "Dec 6, 2026, 2:40 PM" },
      { label: "Admin investigation started", date: "Dec 7, 2026, 10:00 AM" },
    ],
  },
  {
    id: "rep-303",
    listingName: "Kingston",
    listingTag: "STUD",
    listingSubtitle: "American Bully • Stud Service",
    listingPrice: 1500,
    photo: "/doggo-2.jpg",
    status: "Resolved",
    reporter: "John's Bully Kennel",
    reporterLocation: "Dallas, TX",
    reason: "Misleading photos",
    summary: REPORT_SUMMARY,
    buyerNote:
      "“Photos look edited and do not match the color described in the listing.”",
    received: "Received Nov 20, 2026",
    response:
      "All photos are unedited and taken this month. Color is lilac tri as described; DNA panel attached.",
    responseFile: EMBARK,
    adminNote:
      "Thanks for the quick clarification. The listing photos and DNA panel were verified and the report was closed. No action needed.",
    timeline: [
      { label: "Report submitted by buyer", date: "Nov 20, 2026, 4:05 PM" },
      { label: "You responded with proof", date: "Nov 21, 2026, 9:30 AM" },
      { label: "Admin investigation started", date: "Nov 21, 2026, 1:00 PM" },
      {
        label: "Resolved — no violation found",
        date: "Nov 23, 2026, 11:15 AM",
      },
    ],
  },
  {
    id: "rep-304",
    listingName: "Kingston",
    listingTag: "STUD",
    listingSubtitle: "American Bully • Stud Service",
    listingPrice: 1500,
    photo: "/doggo-3.jpg",
    status: "Deleted",
    reporter: "John's Bully Kennel",
    reporterLocation: "Dallas, TX",
    reason: "Duplicate listing",
    summary: REPORT_SUMMARY,
    buyerNote: "“This dog is listed twice with different prices.”",
    received: "Received Oct 30, 2026",
    response:
      "The older listing should have been archived. Please remove the duplicate.",
    responseFile: EMBARK,
    adminNote:
      "The duplicate listing was removed from the marketplace. Please keep one active listing per dog to avoid future reports.",
    timeline: [
      { label: "Report submitted by buyer", date: "Oct 30, 2026, 8:45 AM" },
      { label: "You responded with proof", date: "Oct 30, 2026, 12:10 PM" },
      { label: "Admin investigation started", date: "Oct 31, 2026, 9:00 AM" },
      { label: "Listing deleted by admin", date: "Nov 1, 2026, 3:30 PM" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Subscription
// ---------------------------------------------------------------------------

export type SellerPlan = {
  id: "Basic" | "Premium";
  title: string;
  price: number;
  daysRemaining: number;
  features: string[];
};

export const SELLER_PLANS: SellerPlan[] = [
  {
    id: "Basic",
    title: "Basic Breeder",
    price: 0,
    daysRemaining: 12,
    features: [
      "Up to 5 active listings",
      "5 photos per listing",
      "In-app messaging",
    ],
  },
  {
    id: "Premium",
    title: "Premium Breeder",
    price: 29,
    daysRemaining: 12,
    features: [
      "Video calls (planned)",
      "Up to 25 active listings",
      "15 photos + 1 video per listing",
      "Featured placement eligibility",
    ],
  },
];

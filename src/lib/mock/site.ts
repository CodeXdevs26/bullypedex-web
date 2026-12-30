/**
 * Mock content for the public website (resources, FAQs, testimonials, legal copy, contact info).
 *
 * During API integration, replace these exports with fetch calls that return the same shapes.
 */

export const SUPPORT_CONTACT = {
  email: "support@bullypedex.com",
  phone: "+1 (800) 285-5973",
  responseTime: "We usually respond within 1 business day.",
};

export const CONTACT_SUBJECTS = [
  "General enquiry",
  "Registration question",
  "Pedigree correction",
  "Shipping & delivery",
  "Marketplace support",
  "Events & promotions",
  "Billing",
] as const;

export const SOCIAL_LINKS = {
  telegram: "https://t.me/bullypedex",
  instagram: "https://www.instagram.com/bullypedex",
  facebook: "https://www.facebook.com/bullypedex",
  x: "https://x.com/bullypedex",
};

export const APP_LINKS = {
  android: "https://play.google.com/store/apps/details?id=com.bullypedex.app",
  ios: "https://apps.apple.com/app/bully-pedex/id0000000000",
};

/**
 * Whether each store listing is published. Neither is yet (both links return 404), so the
 * badges say "coming soon". Set a store to true, and its real link above, once it is live.
 */
export const APP_LIVE = { android: false, ios: false };

/* ------------------------------------------------------------------ */
/* Resources                                                           */
/* ------------------------------------------------------------------ */

export const RESOURCE_CATEGORIES = [
  "Pedigree",
  "Registration",
  "Care",
  "Health",
  "Breeding",
] as const;
export type ResourceCategory = (typeof RESOURCE_CATEGORIES)[number];

export type ResourceSection = {
  id: string;
  /** Short label used in the "In this guide" table of contents */
  label: string;
  heading: string;
  paragraphs: string[];
};

export type Resource = {
  id: string;
  title: string;
  excerpt: string;
  category: ResourceCategory;
  image: string;
  /** ISO date */
  publishedAt: string;
  readMinutes: number;
  featured?: boolean;
  sections: ResourceSection[];
};

const PEDIGREE_SECTIONS: ResourceSection[] = [
  {
    id: "what-is-a-pedigree",
    label: "What Is a Pedigree?",
    heading: "What Is a Pedigree?",
    paragraphs: [
      "A pedigree is more than just a family tree; it's a comprehensive genetic roadmap. For professional breeders and serious enthusiasts, understanding this document is crucial for predicting traits, ensuring health, and maintaining breed standards.",
      "It records the lineage of a dog, detailing its ancestors over several generations. This information helps in identifying the origin of specific physical characteristics, temperament traits, and potential genetic health conditions.",
    ],
  },
  {
    id: "three-generation-pedigree",
    label: "Understanding the 3-Gen",
    heading: "Understanding the 3-Generation Pedigree",
    paragraphs: [
      "The standard pedigree chart visually represents three generations. It reads from left to right, starting with the subject dog and expanding outward to parents (Sire and Dam), grandparents, and great-grandparents.",
      "The top half of the chart always follows the Sire's side of the family, while the bottom half follows the Dam's side. Each box lists the dog's registered name, registration number, and color where available.",
      "When two boxes on the chart share the same dog, the pedigree contains linebreeding. Knowing where those overlaps happen is the first step to understanding how strongly a trait may be expressed.",
    ],
  },
  {
    id: "decoding-abbreviations",
    label: "Decoding Abbreviations",
    heading: "Decoding Abbreviations",
    paragraphs: [
      'Pedigrees use short codes to save space. "CH" marks a champion, "GRCH" a grand champion, and "BPKC" numbers identify dogs registered with Bully Pedex Kennel Club.',
      'Color abbreviations such as "BLU" (blue), "TRI" (tri-color) and "LIL" (lilac) describe the coat recorded at the time of registration. If you are unsure about a code, open the dog in the online database for the full record.',
    ],
  },
  {
    id: "spotting-linebreeding",
    label: "Spotting Linebreeding",
    heading: "Spotting Linebreeding",
    paragraphs: [
      "Linebreeding means a common ancestor appears more than once within the pedigree. It is commonly used to concentrate desirable traits, but it also concentrates hidden health risks.",
      "Look for repeated names across the Sire and Dam sides of the chart. The closer the repeated ancestor is to the subject dog, the stronger the influence on the litter. Our Mating Simulator can highlight these overlaps automatically.",
    ],
  },
];

function sectionsFor(topic: string, intro: string): ResourceSection[] {
  return [
    {
      id: "overview",
      label: "Overview",
      heading: `${topic}: an overview`,
      paragraphs: [
        intro,
        "This guide walks you through the essentials step by step, with practical tips from our registration specialists and experienced breeders in the Bully community.",
      ],
    },
    {
      id: "getting-started",
      label: "Getting Started",
      heading: "Getting started",
      paragraphs: [
        "Before you begin, gather your dog's basic details: registered name, date of birth, color, and the registration numbers of the Sire and Dam if they are known.",
        "Clear, well-lit photos help our team verify your information quickly. Take photos outdoors in natural light, with the dog standing and the full body in frame.",
      ],
    },
    {
      id: "best-practices",
      label: "Best Practices",
      heading: "Best practices",
      paragraphs: [
        "Keep records up to date. Changes of ownership, new titles and health test results should be added to the dog's profile as soon as they are available.",
        "When in doubt, reach out to our support team. We would rather answer a question early than correct paperwork after it has been printed and shipped.",
      ],
    },
    {
      id: "next-steps",
      label: "Next Steps",
      heading: "Next steps",
      paragraphs: [
        "Ready to put this into practice? Register your dog with Bully Pedex to receive official paperwork and free online pedigree access for 12 months.",
      ],
    },
  ];
}

export const RESOURCES: Resource[] = [
  {
    id: "how-to-read-a-bully-pedigree",
    title: "How to Read a Bully Pedigree",
    excerpt:
      "A step-by-step walkthrough of the 3-generation chart, abbreviations, and what to look for.",
    category: "Pedigree",
    image: "/figma/site/resource-pedigree-dog.webp",
    publishedAt: "2026-11-28",
    readMinutes: 8,
    featured: true,
    sections: PEDIGREE_SECTIONS,
  },
  {
    id: "understanding-bloodlines",
    title: "Understanding Bloodlines",
    excerpt:
      "A comprehensive guide to interpreting complex pedigree structures and identifying key ancestors.",
    category: "Pedigree",
    image: "/doggo-1.jpg",
    publishedAt: "2026-11-20",
    readMinutes: 6,
    featured: true,
    sections: sectionsFor(
      "Understanding bloodlines",
      "Bloodlines describe the families of dogs that share well-known ancestors. Recognising them helps you understand where your dog's look and temperament come from.",
    ),
  },
  {
    id: "registering-your-first-dog",
    title: "Registering Your First Dog",
    excerpt:
      "Everything you need to prepare before submitting your first Bully Pedex registration.",
    category: "Registration",
    image: "/doge-1.webp",
    publishedAt: "2026-11-14",
    readMinutes: 5,
    featured: true,
    sections: sectionsFor(
      "Registering your first dog",
      "Registering with Bully Pedex creates a permanent record for your dog and gets you professionally prepared paperwork mailed to your door.",
    ),
  },
  {
    id: "litter-registration-checklist",
    title: "Litter Registration Checklist",
    excerpt:
      "The documents, photos and details you need to register an entire litter in one application.",
    category: "Registration",
    image: "/doggo-2.jpg",
    publishedAt: "2026-11-02",
    readMinutes: 4,
    sections: sectionsFor(
      "Litter registration",
      "A litter registration lets you record every puppy from the same Sire and Dam on one application, saving time and keeping records consistent.",
    ),
  },
  {
    id: "daily-care-for-bully-breeds",
    title: "Daily Care for Bully Breeds",
    excerpt:
      "Feeding, exercise and grooming routines that keep muscular Bully breeds healthy and happy.",
    category: "Care",
    image: "/doge-2.webp",
    publishedAt: "2026-10-24",
    readMinutes: 7,
    sections: sectionsFor(
      "Daily care",
      "Bully breeds are compact, powerful dogs with specific needs around diet, joint health and temperature control.",
    ),
  },
  {
    id: "puppy-first-90-days",
    title: "Your Puppy's First 90 Days",
    excerpt:
      "Socialization, vaccinations and training milestones for a confident, well-adjusted puppy.",
    category: "Care",
    image: "/doggo-3.jpg",
    publishedAt: "2026-10-10",
    readMinutes: 6,
    sections: sectionsFor(
      "Your puppy's first 90 days",
      "The first three months set the foundation for your puppy's health and behaviour for life.",
    ),
  },
  {
    id: "health-testing-before-breeding",
    title: "Health Testing Before Breeding",
    excerpt:
      "Which health screenings matter most for Bully breeds and how to read the results.",
    category: "Health",
    image: "/doge-3.webp",
    publishedAt: "2026-09-29",
    readMinutes: 9,
    sections: sectionsFor(
      "Health testing",
      "Responsible breeding starts with knowing the health of both parents. Screening helps reduce the risk of passing on inherited conditions.",
    ),
  },
  {
    id: "recognising-heat-stress",
    title: "Recognising Heat Stress",
    excerpt:
      "Short-muzzled breeds are prone to overheating. Learn the warning signs and what to do.",
    category: "Health",
    image: "/header.webp",
    publishedAt: "2026-09-12",
    readMinutes: 4,
    sections: sectionsFor(
      "Heat stress",
      "Brachycephalic dogs cool down less efficiently than other breeds, so hot days call for extra care and planning.",
    ),
  },
  {
    id: "planning-a-responsible-pairing",
    title: "Planning a Responsible Pairing",
    excerpt:
      "How to evaluate a potential Sire and Dam using pedigree data and the Mating Simulator.",
    category: "Breeding",
    image: "/doggo.webp",
    publishedAt: "2026-08-30",
    readMinutes: 8,
    sections: sectionsFor(
      "Planning a pairing",
      "A good pairing balances structure, temperament and health. Pedigree data helps you see beyond the two dogs in front of you.",
    ),
  },
  {
    id: "transfer-of-ownership",
    title: "Transfer of Ownership Explained",
    excerpt:
      "What happens to registration paperwork when a dog changes hands, and how to update records.",
    category: "Registration",
    image: "/cert2.webp",
    publishedAt: "2026-08-18",
    readMinutes: 3,
    sections: sectionsFor(
      "Transfer of ownership",
      "When a registered dog is sold or gifted, the registration record should be updated so the new owner receives future paperwork.",
    ),
  },
  {
    id: "colors-and-patterns",
    title: "Coat Colors and Patterns",
    excerpt:
      "From lilac tri to merle: how coat colors are recorded on Bully Pedex paperwork.",
    category: "Breeding",
    image: "/doggo-1.jpg",
    publishedAt: "2026-08-02",
    readMinutes: 5,
    sections: sectionsFor(
      "Coat colors and patterns",
      "Coat color is one of the most visible traits in a pedigree, and accurate color records help breeders plan future litters.",
    ),
  },
  {
    id: "nutrition-for-working-bullies",
    title: "Nutrition for Active Bullies",
    excerpt:
      "Protein, portion sizes and supplements for muscular, high-energy dogs.",
    category: "Care",
    image: "/doge-1.webp",
    publishedAt: "2026-07-21",
    readMinutes: 6,
    sections: sectionsFor(
      "Nutrition",
      "A balanced diet supports joint health, coat condition and steady energy, especially for active and growing dogs.",
    ),
  },
];

export const findResource = (id: string) => RESOURCES.find((r) => r.id === id);

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type Faq = { id: string; question: string; answer: string };

export const FAQS: Faq[] = [
  {
    id: "how-does-it-work",
    question: "How does it work?",
    answer:
      "Choose a registration package, complete your dog's information and upload photos. Our team reviews the application, then prepares and ships your official paperwork within 5 business days of approval.",
  },
  {
    id: "mating-simulator",
    question: "What is the Mating Simulator?",
    answer:
      "The Mating Simulator helps breeders preview potential pairings using verified Bully Pedex pedigree data.",
  },
  {
    id: "both-registered",
    question: "Do both dogs need to be registered?",
    answer:
      "Yes. Both dogs need a verified Bully Pedex registration so the simulator can use their pedigree data.",
  },
  {
    id: "open-full-pedigree",
    question: "Can I open a full pedigree from here?",
    answer:
      "Yes. Select any dog in the database or simulator to open its full 3-generation pedigree.",
  },
  {
    id: "which-package",
    question: "Which package fits my dog?",
    answer:
      "The three options are Single, Permanent and Litter registration. Review the package descriptions before choosing; pricing and eligibility require final confirmation.",
  },
  {
    id: "what-do-i-receive",
    question: "What do I receive after approval?",
    answer:
      "You receive official registration paperwork and online pedigree access. Exact fulfillment dates and access terms require confirmation.",
  },
  {
    id: "membership-fees",
    question: "Are there any membership fees?",
    answer:
      "No. You only pay for the registration package you choose. Registering at least one dog each year also gives you FREE online pedigree access.",
  },
  {
    id: "shipping-time",
    question: "How long does shipping take?",
    answer:
      "Paperwork ships within 5 business days after your application is approved. You will receive a tracking number by email as soon as it leaves our office.",
  },
  {
    id: "unknown-lineage",
    question: "Can I register a dog without known lineage?",
    answer:
      "Yes. The Single Registration package is designed for pets and dogs without available lineage information.",
  },
  {
    id: "correct-mistake",
    question: "What if there is a mistake on my application?",
    answer:
      "If our team spots missing or incorrect details, your application is marked as Correction Required and you can update it from your account before it is approved.",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export type SiteTestimonial = {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  /** Only verified, consented feedback is shown; the sample entries below are not. */
  approved: boolean;
};

export const TESTIMONIALS: SiteTestimonial[] = [
  {
    quote:
      "The paperwork arrived in four days and looks incredible. Having the full pedigree online for free is a game changer for my kennel.",
    name: "Marcus Hill",
    role: "Breeder, Royal Kennels",
    avatar: "/doggo-1.jpg",
    rating: 5,
    approved: false,
  },
  {
    quote:
      "I registered a whole litter in one application. The team caught a typo in the Dam's name before printing, which saved me a headache.",
    name: "Alicia Gomez",
    role: "Breeder, Lilac Line Bullies",
    avatar: "/doggo-2.jpg",
    rating: 5,
    approved: false,
  },
  {
    quote:
      "Our rescue had no lineage information, and the Single Registration still gave us beautiful official papers. Highly recommended.",
    name: "Jordan Lee",
    role: "Dog owner",
    avatar: "/doggo-3.jpg",
    rating: 5,
    approved: false,
  },
  {
    quote:
      "The Mating Simulator helped me spot linebreeding I would have missed. It's now part of how I plan every pairing.",
    name: "Devon Carter",
    role: "Breeder, Iron Bloodline",
    avatar: "/doge-1.webp",
    rating: 4,
    approved: false,
  },
  {
    quote:
      "Clear status updates at every step. I always knew where my application was and when it would ship.",
    name: "Priya Shah",
    role: "Dog owner",
    avatar: "/doge-3.webp",
    rating: 5,
    approved: false,
  },
];

/* ------------------------------------------------------------------ */
/* Legal                                                               */
/* ------------------------------------------------------------------ */

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};
export type LegalDocument = {
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
};

export const TERMS: LegalDocument = {
  title: "Terms and Conditions",
  updatedAt: "2026-11-01",
  intro:
    "These Terms and Conditions govern your use of the Bully Pedex website, mobile app and registration services. By creating an account or submitting a registration you agree to these terms.",
  sections: [
    {
      id: "accounts",
      heading: "1. Your account",
      paragraphs: [
        "You must provide accurate contact details and keep them up to date. You are responsible for all activity that happens under your account.",
        "We sign you in with a one-time verification code sent to your email. Do not share codes with anyone, including people claiming to be from Bully Pedex.",
      ],
    },
    {
      id: "registrations",
      heading: "2. Registrations and pedigrees",
      paragraphs: [
        "You confirm that the information you submit about a dog, including its parentage, is true to the best of your knowledge. Bully Pedex may request additional evidence before approving an application.",
        "We may decline or revoke a registration if information is found to be false or misleading. Registration fees for declined applications are refunded minus processing costs.",
      ],
    },
    {
      id: "payments",
      heading: "3. Payments and shipping",
      paragraphs: [
        "Prices are shown in US dollars and exclude shipping unless stated otherwise. Paperwork ships within 5 business days after approval.",
        "Full Access subscriptions renew automatically each year until cancelled from your account settings.",
      ],
    },
    {
      id: "marketplace",
      heading: "4. Marketplace and events",
      paragraphs: [
        "Listings and event promotions must comply with our community guidelines. Bully Pedex is not a party to transactions between buyers and sellers.",
      ],
    },
    {
      id: "liability",
      heading: "5. Limitation of liability",
      paragraphs: [
        "Bully Pedex provides pedigree records as submitted and verified by our team. We are not liable for breeding outcomes or decisions made based on pedigree data.",
      ],
    },
    {
      id: "changes",
      heading: "6. Changes to these terms",
      paragraphs: [
        "We may update these terms from time to time. We will notify you by email or in the app before significant changes take effect.",
      ],
    },
  ],
};

export const PRIVACY: LegalDocument = {
  title: "Privacy Policy",
  updatedAt: "2026-11-01",
  intro:
    "This Privacy Policy explains what information Bully Pedex collects, how we use it, and the choices you have. We only collect what we need to run the registry and support our community.",
  sections: [
    {
      id: "information-we-collect",
      heading: "1. Information we collect",
      paragraphs: [
        "Account details such as your name, email address and phone number; dog records including names, photos, pedigrees and registration numbers; and payment and shipping details for orders.",
        "We also collect basic usage data, such as pages visited and device type, to keep the service secure and improve it.",
      ],
    },
    {
      id: "how-we-use",
      heading: "2. How we use your information",
      paragraphs: [
        "To process registrations, prepare and ship paperwork, provide pedigree access, respond to support requests and send service notifications.",
        "With your permission, we may also send news about events and features. You can unsubscribe at any time.",
      ],
    },
    {
      id: "public-records",
      heading: "3. Public pedigree records",
      paragraphs: [
        "Dog names, registration numbers, colors and lineage are part of the public pedigree database. Owner contact details are never shown publicly.",
      ],
    },
    {
      id: "sharing",
      heading: "4. Sharing",
      paragraphs: [
        "We share information only with service providers that help us operate (for example payment processing and shipping carriers), or when required by law. We never sell your personal data.",
      ],
    },
    {
      id: "your-rights",
      heading: "5. Your rights",
      paragraphs: [
        "You can access, correct or delete your personal information from your account settings, or by contacting support@bullypedex.com.",
      ],
    },
    {
      id: "contact",
      heading: "6. Contact",
      paragraphs: [
        "Questions about this policy? Email support@bullypedex.com and our team will respond within 1 business day.",
      ],
    },
  ],
};

export const formatSiteDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

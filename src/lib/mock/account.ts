/**
 * Mock data for the signed-in account pages (/account/*).
 * Replace with API calls during integration.
 */

export const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Mexico",
  "Australia",
  "Germany",
  "France",
  "Brazil",
  "Japan",
] as const;

/** Extra profile fields not stored in the session user. */
export const ACCOUNT_PROFILE = {
  firstName: "James",
  lastName: "Butler",
  phone: "+1 (555) 000-0000",
  country: "United States",
  city: "Austin",
  street: "123 Main Street",
  location: "Austin, TX",
  cover: "/doggo.webp",
};

export type Receipt = {
  id: string;
  title: string;
  dogName: string;
  reference: string;
  amount: number;
  date: string;
};

export const RECEIPTS: Receipt[] = [
  {
    id: "rcp_847",
    title: "Dog Registration Fee",
    dogName: "Sunny",
    reference: "GR-2025-0847",
    amount: 25,
    date: "18 Apr 2025",
  },
  {
    id: "rcp_721",
    title: "Processing Fee",
    dogName: "Luna",
    reference: "SH-2025-0721",
    amount: 10,
    date: "14 Apr 2025",
  },
  {
    id: "rcp_610",
    title: "Dog Registration Fee",
    dogName: "Max",
    reference: "BG-2025-0610",
    amount: 25,
    date: "15 Feb 2025",
  },
];

export const SUPPORT_CONTACTS = [
  {
    id: "email",
    title: "Email Support",
    lines: ["support@bullypedex.com", "Response within 24 hours"],
    href: "mailto:support@bullypedex.com",
  },
  {
    id: "phone",
    title: "Registry Phone Desk",
    lines: ["+1 (800) 555-BULLY", "Mon – Fri, 9:00 AM – 6:00 PM EST"],
    href: "tel:+18005552855",
  },
] as const;

export type AccountNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  /** optional call to action */
  action?: { label: string; href: string };
};

export const NOTIFICATIONS: AccountNotification[] = [
  {
    id: "n1",
    title: "Action required for Kingston's application",
    body: "Bully Pedex staff found an issue with your submitted paperwork. Please upload the missing signed transfer bill of sale to continue validation.",
    time: "5 hours ago",
    action: { label: "View Details", href: "/registry/applications/app_1002" },
  },
  {
    id: "n2",
    title: "Correction received",
    body: "Your updated paperwork for Kingston has been successfully submitted and logged. A senior registrar is evaluating the amendments.",
    time: "5 hours ago",
  },
  {
    id: "n3",
    title: "Your paperwork is on the way",
    body: "Kingston's physical archival packet shipped via UPS Secure Courier.",
    time: "5 hours ago",
  },
  {
    id: "n4",
    title: "Your paperwork is on the way",
    body: "Bruno Von Hause's physical archival packet shipped via UPS Secure Courier.",
    time: "1 day ago",
  },
  {
    id: "n5",
    title: "Your paperwork is on the way",
    body: "Bella's physical archival packet shipped via UPS Secure Courier.",
    time: "3 days ago",
  },
];

export type NotificationPreference = {
  id: string;
  label: string;
  channels: string;
  enabled: boolean;
};

export const NOTIFICATION_PREFERENCES: NotificationPreference[] = [
  {
    id: "registration",
    label: "Registration updates",
    channels: "Email, Push, SMS",
    enabled: true,
  },
  {
    id: "marketplace",
    label: "Marketplace updates",
    channels: "Email, Push",
    enabled: true,
  },
  {
    id: "events",
    label: "Event promotion updates",
    channels: "Email",
    enabled: false,
  },
];

export const LEGAL_DOCS = [
  {
    id: "terms",
    title: "Terms and Conditions",
    heading: "Terms condition",
    description: "Read our terms and conditions for using the app.",
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    heading: "Privacy policy",
    description: "Learn how we collect, use and protect your data.",
  },
] as const;

export type LegalDocId = (typeof LEGAL_DOCS)[number]["id"];

/** Placeholder legal copy (the design uses lorem ipsum). */
export const LEGAL_PARAGRAPHS: Record<LegalDocId, string[]> = {
  terms: [
    "By creating a Bully Pedex account you agree to provide accurate information about yourself and the dogs you register. Registration records, pedigrees and certificates are issued based on the details you submit and may be corrected or revoked if the information is found to be inaccurate.",
    "Fees paid for registration packages, database access and marketplace plans are charged at checkout. Unless required by law, fees are non-refundable once an application has entered review or a certificate has been issued.",
    "Marketplace listings and event promotions must follow our community guidelines. Bully Pedex may remove listings or promotions that are misleading, unsafe or hosted by other registries, and may suspend accounts that repeatedly violate these terms.",
    "Bully Pedex promotes independent events but does not organize them. Organizers are solely responsible for registration, tickets, fees, venue safety and event operations.",
    "We may update these terms from time to time. Continued use of the service after an update means you accept the revised terms.",
  ],
  privacy: [
    "We collect the information you provide when creating an account, registering a dog, purchasing a package or contacting support, including your name, email address, phone number, location and dog details.",
    "We use this information to operate the registry, verify pedigrees, process payments, send account notifications and improve our services. Public pedigree pages show dog information only — never your contact details unless you choose to share them in a marketplace listing.",
    "Payment details are processed by our payment provider and are never stored on Bully Pedex servers.",
    "You can update your personal information at any time from your account, and you may request deletion of your account and associated data from the Sign Out and Delete Account page.",
    "If you have questions about this policy, contact support@bullypedex.com.",
  ],
};

export const DOG_OWNERSHIP_OPTIONS = [
  "I am the owner",
  "Someone else owns this dog",
] as const;
export const COUNTRY_STANDING_OPTIONS = [
  "Good Standing",
  "Pending Review",
  "Not Applicable",
] as const;

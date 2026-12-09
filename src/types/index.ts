export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface Objective {
  title: string;
  text: string;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  group: "steering";
  organisation?: string;
  bio?: string;
  expertise?: string[];
  initials: string;
  image?: string;
}

export interface ForumEvent {
  slug: string;
  image: string;
  title: string;
  format: "Forum" | "Workshop" | "Symposium" | "Summit" | "Dialogue" | "Visit" | "Competition";
  date: string;
  endDate?: string;
  time: string;
  venue: string;
  address: string;
  summary: string;
  overview: string[];
  audience: string;
  status: "past" | "upcoming";
  gallery?: string[];
  registrationEmailSubject?: string;
}

export type ResourceCategory =
  | "Legislation"
  | "Regulation"
  | "Compliance"
  | "Policy"
  | "Cybersecurity"
  | "Research";

export interface Resource {
  id: string;
  title: string;
  category: ResourceCategory;
  publisher: string;
  type: string;
  year: string;
  description: string;
  url: string;
  external: boolean;
}

export type NewsCategory = "News Updates" | "Events" | "Advocacy" | "Institutional";

export interface NewsPost {
  slug: string;
  title: string;
  category: NewsCategory;
  dateLabel: string;
  isoDate: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  body: string[];
  link?: { label: string; href: string };
}

export interface MembershipTier {
  id: "individual" | "corporate";
  name: string;
  fee: string;
  period: string;
  audience: string;
  includes?: string;
  requirements: string[];
}

export interface BenefitRow {
  benefit: string;
  individual: string;
  corporate: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  event: "Makerere University Dialogue" | "PDPO Courtesy Visit" | "BTA Summit" | "KIU Inter-Firm Moot Competition";
  date: string;
}

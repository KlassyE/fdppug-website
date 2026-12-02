export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface FocusArea {
  image: string;
  id: string;
  title: string;
  description: string;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  group: "leadership" | "founding";
  organisation?: string;
  bio?: string;
  expertise?: string[];
  initials: string;
}

export interface ForumEvent {
  slug: string;
  image: string;
  title: string;
  format: "Forum" | "Workshop" | "Symposium";
  date: string;
  time: string;
  venue: string;
  address: string;
  summary: string;
  overview: string[];
  audience: string;
  registrationEmailSubject: string;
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

export interface NewsPost {
  slug: string;
  title: string;
  category: "Membership" | "Events" | "Knowledge" | "Institutional";
  dateLabel: string;
  excerpt: string;
  body: string[];
  link?: { label: string; href: string };
}

export interface MembershipCategory {
  id: string;
  title: string;
  description: string;
  suitedTo: string;
}

export interface Faq {
  question: string;
  answer: string;
}
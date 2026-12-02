import type { NavItem } from "@/types";

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "The Forum",
    href: "/about",
    children: [
      { label: "About FDPPUG", href: "/about", description: "Purpose, mandate, values and governance." },
      { label: "Our people", href: "/people", description: "Founding members and the convening team." },
      { label: "Community", href: "/community", description: "Networks, mentorship and practitioner groups." },
    ],
  },
  { label: "Membership", href: "/membership" },
  { label: "Events", href: "/events" },
  {
    label: "Knowledge",
    href: "/knowledge",
    children: [
      { label: "Knowledge hub", href: "/knowledge", description: "Legislation, guidance and reference material." },
      { label: "News & notices", href: "/news", description: "Announcements from the Forum and the sector." },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    heading: "The Forum",
    links: [
      { label: "About FDPPUG", href: "/about" },
      { label: "Our people", href: "/people" },
      { label: "Community", href: "/community" },
      { label: "Membership", href: "/membership" },
    ],
  },
  {
    heading: "Programme",
    links: [
      { label: "Events & training", href: "/events" },
      { label: "Knowledge hub", href: "/knowledge" },
      { label: "News & notices", href: "/news" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Contact the Secretariat", href: "/contact" },
      { label: "Apply to join", href: "/membership#apply" },
      { label: "Privacy notice", href: "/privacy" },
    ],
  },
];
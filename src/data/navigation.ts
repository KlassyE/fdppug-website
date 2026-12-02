import type { NavItem } from "@/types";

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "About FDPPUG", href: "/about", description: "Who we are, our mission and our standards." },
      { label: "Our People", href: "/people", description: "The Steering Committee." },
      { label: "Community", href: "/community", description: "Networks, mentorship and practitioner groups." },
    ],
  },
  { label: "Membership", href: "/membership" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "News Updates", href: "/news", description: "What the Forum has been doing." },
      { label: "Events", href: "/events", description: "Dialogues, summits and convenings." },
      { label: "Publications", href: "/publications", description: "Guidance notes and research." },
      { label: "Gallery", href: "/gallery", description: "Photographs from our events." },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const footerNav = [
  {
    heading: "The Forum",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our People", href: "/people" },
      { label: "Community", href: "/community" },
      { label: "Membership", href: "/membership" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "News Updates", href: "/news" },
      { label: "Events", href: "/events" },
      { label: "Publications", href: "/publications" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    heading: "Useful links",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "Apply to Join", href: "/membership#apply" },
      { label: "Reference Library", href: "/knowledge" },
      { label: "Privacy Notice", href: "/privacy" },
      { label: "Cookie Notice", href: "/cookies" },
    ],
  },
];

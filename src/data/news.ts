import type { NewsPost } from "@/types";

export const news: NewsPost[] = [
  {
    slug: "membership-applications-open",
    title: "Membership applications open to data protection practitioners",
    category: "Membership",
    dateLabel: "Ongoing",
    excerpt:
      "The Forum is receiving applications from legal, technical, compliance and academic practitioners working in data protection and privacy.",
    body: [
      "FDPPUG is open to practitioners who share a commitment to ethical data governance and the development of a strong privacy profession in Uganda.",
      "The Forum welcomes individual professionals, legal counsel, corporate representatives and academics or students. Applications are reviewed on a rolling basis against professional background, relevant expertise and commitment to the Forum's standards.",
      "To apply, use the application form on the membership page. It prepares an email in your own email application; no personal data is stored on this website.",
    ],
    link: { label: "Membership and applications", href: "/membership" },
  },
  {
    slug: "three-convenings-2026",
    title: "Three flagship convenings scheduled for 6 May 2026",
    category: "Events",
    dateLabel: "6 May 2026",
    excerpt:
      "A forum on emerging technologies, a training workshop for data protection officers and a compliance symposium will convene in Kampala.",
    body: [
      "The Forum has announced three convenings for 6 May 2026 in Kampala: the Data Privacy and Emerging Technologies Forum at Sheraton Kampala Hotel Gardens, the Data Protection Officers Training Workshop at Hotel Africana, and the Data Protection Compliance Symposium at Kampala Serena Hotel Conference Center.",
      "Each convening is designed for a distinct practitioner audience, from technologists and privacy lawyers to data protection officers and senior compliance leaders.",
      "The full programme for each convening is shared with registered participants. Practitioners who wish to attend or contribute should contact the Secretariat.",
    ],
    link: { label: "Events and training", href: "/events" },
  },
  {
    slug: "public-resource-library",
    title: "Public resource library in development",
    category: "Knowledge",
    dateLabel: "Notice",
    excerpt:
      "The Forum is compiling a public library of Ugandan data protection legislation, regulatory guidance and practice material.",
    body: [
      "A central part of the Forum's purpose is to make reliable reference material easier to find. The Knowledge Hub currently links to primary sources published by Uganda's legislature, regulator and national ICT authorities.",
      "The Secretariat is compiling additional practice notes, briefings and training material. Practitioners with material they are authorised to share are invited to write to the Secretariat.",
      "External resources are published by their respective institutions. The Forum links to them for reference and does not control their content.",
    ],
    link: { label: "Visit the Knowledge Hub", href: "/knowledge" },
  },
  {
    slug: "founding-practitioners",
    title: "A practitioner-led Forum for Uganda",
    category: "Institutional",
    dateLabel: "About the Forum",
    excerpt:
      "FDPPUG was formed by a collective of Ugandan legal professionals and digital rights advocates committed to a robust data protection landscape.",
    body: [
      "The Forum's founding members are a dedicated collective of legal professionals and digital rights advocates, committed to championing a robust and equitable data protection landscape in Uganda through community engagement and policy excellence.",
      "The Forum is convened by an administrative team of practitioners drawn from private practice, technology law, digital rights advocacy and compliance leadership.",
      "FDPPUG is a professional forum, not a regulator. It works alongside, and not in place of, the Personal Data Protection Office and the wider institutions of Uganda's data protection regime.",
    ],
    link: { label: "Meet our people", href: "/people" },
  },
];
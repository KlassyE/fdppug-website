import type { FocusArea, MembershipCategory, Faq } from "@/types";

export const site = {
  name: "Forum for Data Protection Practitioners Uganda",
  shortName: "FDPPUG",
  url: "https://fdppug.org",
  tagline: "Safeguarding Privacy. Strengthening Trust.",
  strapline: "Uganda's Data Protection Professionals",
  description:
    "FDPPUG is the national forum for privacy professionals, legal experts and advocates advancing ethical data governance and digital rights in Uganda.",
  email: "info@fdppug.org",
  location: "Kampala, Uganda",
  copyrightStart: 2025,
} as const;

export const mission =
  "To strengthen data protection practice in Uganda by connecting practitioners, raising professional standards, and contributing informed, ethical perspectives to policy and public debate.";

export const vision =
  "A Uganda where privacy is understood, respected and upheld in the design and use of every technology.";

export const values = [
  {
    title: "Professional integrity",
    description: "We hold ourselves and our members to a shared standard of ethical, competent practice.",
  },
  {
    title: "Public interest",
    description: "We put the dignity and rights of data subjects at the centre of our work.",
  },
  {
    title: "Rigour",
    description: "We favour evidence, careful legal reasoning and practical experience over slogan.",
  },
  {
    title: "Collaboration",
    description: "We work across law, technology, academia, civil society and the private sector.",
  },
  {
    title: "Accountability",
    description: "We are transparent about what the Forum is, what it does and how it is governed.",
  },
  {
    title: "Digital dignity",
    description: "We believe privacy is a condition of free and equal participation in a digital society.",
  },
] as const;

export const focusAreas: FocusArea[] = [
  {
    id: "01",
    image: "/assets/general/2da1f86f418246e89d919307b1f2618a.jpg",
    title: "Regulatory advice",
    description:
      "Practical guidance for practitioners navigating the Data Protection and Privacy Act and the work of Uganda's Personal Data Protection Office.",
  },
  {
    id: "02",
    image: "/assets/general/7a8ff4502fe14789bfe6361f2e15644e.jpg",
    title: "Expert insight",
    description:
      "A platform for analysis, commentary and shared experience from senior privacy lawyers, compliance leaders and technologists.",
  },
  {
    id: "03",
    image: "/assets/general/a6221f4168844f7faebe877ad34ce463.jpg",
    title: "Skill development",
    description:
      "Training and professional development for data protection officers, legal teams and compliance functions.",
  },
  {
    id: "04",
    image: "/assets/general/9c835a6aa31b4c8b9719d2b2c82cfab3.jpg",
    title: "Adherence protocol",
    description:
      "Promoting consistent professional standards and a shared code of ethics across the Forum's membership.",
  },
  {
    id: "05",
    image: "/assets/general/759faf4073af4194b22090ecbc3a8763.jpg",
    title: "Justice outreach",
    description:
      "Supporting public understanding of digital rights and access to justice in privacy and data protection matters.",
  },
  {
    id: "06",
    image: "/assets/general/cd6d11e01b8c484386a7d82454181d93.jpg",
    title: "Member assets",
    description:
      "Curated briefings, templates and reference material to support members' day-to-day practice.",
  },
];

export const membershipCategories: MembershipCategory[] = [
  {
    id: "individual",
    title: "Individual professional",
    description: "For practitioners working in data protection, privacy or a closely related field.",
    suitedTo: "Data protection officers, compliance managers, consultants and independent practitioners.",
  },
  {
    id: "legal",
    title: "Legal counsel",
    description: "For advocates, in-house counsel and legal consultants practising in technology, privacy or regulatory law.",
    suitedTo: "Lawyers and legal consultants with a demonstrated interest in privacy and data protection.",
  },
  {
    id: "corporate",
    title: "Corporate representative",
    description: "For an organisation that wishes to be represented in the Forum by a nominated professional.",
    suitedTo: "Companies, public bodies and civil society organisations with a data protection function.",
  },
  {
    id: "academic",
    title: "Academic or student",
    description: "For researchers, lecturers and students contributing to the study of privacy and data governance.",
    suitedTo: "Academics, researchers and students in law, technology, policy and related disciplines.",
  },
];

export const faqs: Faq[] = [
  {
    question: "Who can join FDPPUG?",
    answer:
      "The Forum welcomes legal practitioners, data protection officers, compliance professionals, technologists, academics and students with a genuine interest in privacy and data governance in Uganda. Applications are reviewed against professional background, relevant expertise and commitment to the Forum's standards.",
  },
  {
    question: "Is FDPPUG a regulator?",
    answer:
      "No. FDPPUG is a professional forum, not a statutory regulator. Regulatory functions in Uganda are exercised by the Personal Data Protection Office. The Forum exists to connect practitioners, support professional development and contribute to informed public debate.",
  },
  {
    question: "Do I need to be a lawyer to join?",
    answer:
      "No. The Forum deliberately brings together legal, technical, compliance and academic practitioners. Applicants should be able to show relevant professional experience, a commitment to ethical practice and an active interest in data protection.",
  },
  {
    question: "How much does membership cost?",
    answer:
      "A public fee schedule has not been published. Any subscription or contribution is confirmed by the Secretariat before an application is completed, so please state your interest and the Secretariat will advise you directly.",
  },
  {
    question: "How are applications submitted?",
    answer:
      "Complete the application form on this website. It prepares an email in your own email application, addressed to the Secretariat, containing the details you entered. Nothing is stored on this website. The Secretariat reviews applications on a rolling basis.",
  },
  {
    question: "How is my personal data handled?",
    answer:
      "This website does not collect or store personal data. Information you choose to send by email is handled by the Secretariat for membership administration and Forum communications, consistent with the Data Protection and Privacy Act, Cap. 97. You may ask for your information to be corrected or removed at any time.",
  },
];
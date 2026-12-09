import type { BenefitRow, Faq, MembershipTier, Objective } from "@/types";

export const site = {
  name: "Forum for Data Protection Practitioners Uganda",
  shortName: "FDPPUG",
  url: "https://fdppug.org",
  tagline: "Safeguarding Privacy. Strengthening Trust.",
  strapline: "Uganda's Data Protection Professionals",
  description:
    "FDPPUG is an association bringing together data protection and privacy practitioners in Uganda to enhance knowledge sharing, capacity building, research collaboration and awareness.",
  email: "privacy@fdppug.org",
  address: {
    line1: "7th Floor Rumee Towers",
    line2: "Plot 19 Lumumba Avenue",
    city: "Kampala",
    country: "Uganda",
  },
  hours: "Monday to Friday, 9am - 5pm",
  socials: [
    {
      label: "LinkedIn",
      icon: "linkedin" as const,
      href: "https://www.linkedin.com/company/forum-for-data-protection-practitioners-uganda/",
    },
    { label: "X", icon: "x" as const, href: "https://x.com/FDPPUG" },
  ],
  copyrightStart: 2025,
} as const;

export const mission =
  "To strengthen data protection in Uganda by connecting practitioners, raising professional standards, and contributing informed, ethical perspectives to policy and public debate.";

export const vision =
  "A Uganda where privacy is understood, respected and upheld in the design and use of every technology and system.";

export const objectives: Objective[] = [
  {
    title: "Grow the profession",
    text: "Growing a network of data protection and privacy professionals across Uganda.",
  },
  {
    title: "Build capability",
    text: "Supporting continuous learning, certification and mentorship for practitioners at every stage.",
  },
  {
    title: "Set standards",
    text: "Setting professional and ethical standards for data protection practice.",
  },
  {
    title: "Shape policy",
    text: "Shaping policy and legislation through research, advocacy and strategic litigation.",
  },
  {
    title: "Engage the regulator",
    text: "Engaging regulatory and key stakeholders constructively and transparently.",
  },
  {
    title: "Raise awareness",
    text: "Raising awareness of data protection and privacy across sectors and the public.",
  },
  {
    title: "Represent members",
    text: "Representing members' interests and creating opportunities for professional growth.",
  },
];

export const codeOfConduct = [
  {
    title: "Lawful and ethical practice",
    text: "Members shall comply with the Data Protection and Privacy Act, Cap. 97, its regulations, and all applicable laws, and shall uphold the highest ethical standards in the handling of personal data.",
  },
  {
    title: "Integrity and independence",
    text: "Members shall act with honesty, integrity and independence, and shall not allow conflicts of interest to compromise their professional judgment.",
  },
  {
    title: "Confidentiality",
    text: "Members shall protect confidential information obtained in the course of their practice and shall not disclose it without lawful authority.",
  },
  {
    title: "Competence and continuous learning",
    text: "Members shall maintain and develop their professional competence, and shall undertake continuous professional development as required by FDPPUG.",
  },
  {
    title: "Respect for data subjects",
    text: "Members shall respect the rights and dignity of data subjects, and shall place the protection of individuals at the centre of their practice.",
  },
  {
    title: "Respect for fellow members",
    text: "Members shall treat fellow members, regulators and the public with respect and courtesy, and shall not bring the Forum into disrepute.",
  },
  {
    title: "Cooperation with the regulator",
    text: "Members shall engage constructively and transparently with the Personal Data Protection Office and other regulatory authorities.",
  },
  {
    title: "Accountability",
    text: "Members shall be accountable for their professional conduct and shall cooperate fully with any disciplinary process of the Forum.",
  },
];

export const membershipTiers: MembershipTier[] = [
  {
    id: "individual",
    name: "Individual membership",
    fee: "UGX 200,000",
    period: "per year",
    audience:
      "Data protection officers, privacy and compliance professionals, lawyers, IT and information security specialists, researchers, civil society activists, among others.",
    requirements: [
      "Your CV",
      "Certificates of data protection training undertaken or accreditations, if any",
      "A motivation statement",
    ],
  },
  {
    id: "corporate",
    name: "Corporate membership",
    fee: "UGX 1,000,000",
    period: "per year",
    audience:
      "Companies, organisations or other entities at the forefront of data protection and privacy.",
    includes: "Four individual member seats",
    requirements: [
      "Company profile",
      "A board or management resolution permitting the entity to apply for membership",
      "A nominated representative, with contact details",
    ],
  },
];

export const membershipBenefits: BenefitRow[] = [
  {
    benefit: "Community access",
    individual: "Member WhatsApp group and networking events",
    corporate: "Group access for four nominated staff",
  },
  {
    benefit: "Networking",
    individual: "Member networking events",
    corporate: "Networking access for all four staff seats",
  },
  {
    benefit: "Training and CPD",
    individual: "Discounted or free access to FDPPUG trainings, workshops and webinars",
    corporate: "Priority booking plus two free training slots per year",
  },
  {
    benefit: "Knowledge resources",
    individual: "Quarterly Regulatory Digest by email; access to FDPPUG resource materials",
    corporate: "All-staff receipt of the quarterly Digest and resource materials",
  },
  {
    benefit: "Advocacy and policy",
    individual: "Voting rights at the Annual General Meeting; eligibility for subcommittees",
    corporate: "Voting rights via nominated representative; eligibility for subcommittees",
  },
  {
    benefit: "Regulator engagement",
    individual: "Invitations to open regulator briefings",
    corporate: "Priority invitations to closed-door regulator briefings",
  },
  {
    benefit: "Recognition",
    individual: "Individual membership certificate",
    corporate: "Institutional recognition on the FDPPUG website and at events; membership certificate",
  },
  {
    benefit: "Visibility",
    individual: "",
    corporate: "Logo on the partner and member wall; vacancy postings to the member group",
  },
  {
    benefit: "Speaking opportunities",
    individual: "Eligible to submit for webinars and panels",
    corporate: "Priority consideration for event speaking slots",
  },
  {
    benefit: "Mentorship",
    individual: "Access to the mentorship programme as a mentee",
    corporate: "Access as mentor and mentee; staff development pathway",
  },
];

export interface Partner {
  name: string;
  note: string;
  logo?: string;
  logoAlt?: string;
}

export const partners: Partner[] = [
  {
    name: "Personal Data Protection Office",
    note: "Regulator",
    logo: "/assets/partners/pdpo.png",
    logoAlt: "Personal Data Protection Office Uganda logo",
  },
  {
    name: "DPO Privacy Centre (East Africa)",
    note: "Privacy training and research partner",
    logo: "/assets/partners/dpo-privacy-centre.png",
    logoAlt: "DPO Privacy Centre East Africa logo",
  },
  {
    name: "DPLAN",
    note: "Data Privacy Lawyers Association of Nigeria",
    logo: "/assets/partners/dplan.png",
    logoAlt: "Data Privacy Lawyers Association of Nigeria logo",
  },
  {
    name: "Uganda Law Society",
    note: "Professional partner",
    logo: "/assets/partners/uls.png",
    logoAlt: "Uganda Law Society logo",
  },
  {
    name: "Tecnolegal Advisory Centre",
    note: "Legal advisory and data protection partner",
    logo: "/assets/partners/tecnolegal.png",
    logoAlt: "Tecnolegal Advisory Centre Uganda logo",
  },
  {
    name: "Tech Hive Advisory",
    note: "Innovation and technology partner",
    logo: "/assets/partners/tech-hive.png",
    logoAlt: "Tech Hive Advisory logo",
  },
];

export const faqs: Faq[] = [
  {
    question: "Who can join FDPPUG?",
    answer:
      "Data protection officers, privacy and compliance professionals, lawyers, IT and information security specialists, researchers, civil society activists and others working in or around data protection. The Forum deliberately brings together practitioners from different professional backgrounds and sectors.",
  },
  {
    question: "How much does membership cost?",
    answer:
      "Individual membership is UGX 200,000 per year. Corporate membership is UGX 1,000,000 per year and includes four individual member seats. Membership runs for 12 months from the date of admission.",
  },
  {
    question: "Is FDPPUG a regulator?",
    answer:
      "No. FDPPUG is a professional association, not a statutory regulator. Regulatory functions in Uganda are exercised by the Personal Data Protection Office. The Forum exists to connect practitioners, support professional development and contribute to informed public debate.",
  },
  {
    question: "Do I need to be a lawyer to join?",
    answer:
      "No. The Forum brings together legal, technical, compliance, academic and civil society practitioners. Applicants should be able to show relevant professional experience, a commitment to ethical practice and an active interest in data protection.",
  },
  {
    question: "How are applications submitted?",
    answer:
      "Complete the application form on this website. It prepares a detailed email in your own email application, addressed to privacy@fdppug.org, with a checklist of the documents to attach. Nothing is stored on this website. The Membership Director reviews applications and the Secretariat responds within five business days.",
  },
  {
    question: "How is my personal data handled?",
    answer:
      "This website does not collect or store personal data. Information you choose to send by email is handled by the Secretariat for membership administration and Forum communications, consistent with the Data Protection and Privacy Act, Cap. 97 and the Privacy Notice. You may ask for your information to be corrected or removed at any time.",
  },
];



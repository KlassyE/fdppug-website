import type { ForumEvent } from "@/types";

export const events: ForumEvent[] = [
  {
    slug: "kiu-annual-inter-firm-moot-competition",
    image: "/assets/gallery/kiu-moot-group.webp",
    title: "KIU Annual Al Hajji Basajja Balaba Inter-Firm Moot Competition",
    format: "Competition",
    date: "2026-11-11",
    time: "Full day",
    venue: "Kampala International University School of Law",
    address: "Kampala",
    summary:
      "FDPPUG partnered with KIU School of Law's Clinical Legal Education Department for the annual inter-firm moot competition, with Namugera Joel Peter and Rodrick Aryamanya serving as judges.",
    overview: [
      "On 11 November 2026, the Forum for Data Protection Practitioners Uganda (FDPPUG) participated in the Kampala International University (KIU) Annual Al Hajji Basajja Balaba Inter-Firm Moot Competition as a partner. The event was organised by the KIU School of Law's Clinical Legal Education (CLE) Department, alongside partners including the Uganda Law Society, CEHURD, and the DPO Privacy Centre (East Africa).",
      "FDPPUG's Vice Chairperson, Namugera Joel Peter, and member Rodrick Aryamanya served as judges for a moot session focused on Technology, AI and Data Protection Law.",
      "The competition also featured sessions on Animal, Wildlife and Biodiversity Law; Global Health and Medical Law; International Trade and Investment Law; Intellectual Property and Entertainment Law; and Sports, Media and Entertainment Law.",
      "FDPPUG's participation reflects its commitment to building awareness and knowledge among future legal practitioners, and the organisation remains open to similar engagements.",
    ],
    audience: "Law students, legal practitioners and partner organisations.",
    status: "past",
    gallery: ["kiu-moot-group", "kiu-moot-judges", "kiu-moot-panel", "kiu-moot-panel-wide"],
  },
  {
    slug: "makerere-university-data-protection-dialogue",
    image: "/assets/gallery/makerere-group.webp",
    title: "Inaugural Makerere University Data Protection Dialogue",
    format: "Dialogue",
    date: "2026-10-29",
    time: "Full day",
    venue: "Makerere University School of Law",
    address: "Makerere University, Kampala",
    summary:
      "FDPPUG partnered with DPO Privacy Centre (East Africa), Pollicy, the Personal Data Protection Office, the Uganda Law Society and the Rule of Law Club for a dialogue on compliance realities and students' rights as data subjects.",
    overview: [
      "The inaugural dialogue brought students, practitioners, civil society and academia together to examine the legal and regulatory landscape for data protection in Uganda.",
      "FDPPUG Chairperson Ivan Ojakol joined the panel on compliance realities, enforcement gaps and students' rights as data subjects, alongside Joel Basoga of H&G Advocates and Annex Kemanzi of Pollicy. The session was moderated by Kityo Martin.",
      "Keynotes were delivered by Baker Birikujja, National Director of the Personal Data Protection Office, and Anthony Asiimwe, Vice President of the Uganda Law Society.",
    ],
    audience: "Students, legal practitioners, data protection professionals, civil society and academia.",
    status: "past",
    gallery: ["makerere-panel", "makerere-group"],
  },
  {
    slug: "courtesy-visit-to-pdpo",
    image: "/assets/gallery/pdpo-visit.webp",
    title: "Courtesy Visit to the Personal Data Protection Office",
    format: "Visit",
    date: "2026-09-28",
    time: "Morning",
    venue: "Personal Data Protection Office, NITA-U",
    address: "Kampala",
    summary:
      "The Forum formally introduced itself to Uganda's data protection regulator and briefed the Office on the work FDPPUG is already undertaking.",
    overview: [
      "The FDPPUG delegation was led by Chairperson Ivan Ojakol and included Namugera Joel Peter (Vice Chairperson), Frank Ssekamwa (Partnerships & Development), Lutaaya Godfrey and Opio Isaac Peter (Membership Director).",
      "The Personal Data Protection Office was represented by the National Personal Data Protection Director, Mr Baker Birikujja, together with Paul Kakeeto, Anitah Aheebwa, Arthur Nyanzi and Hannah Kabejja.",
      "The meeting marked the beginning of a working relationship between FDPPUG and the regulator, and lays the foundation for future collaboration on awareness, capacity building and policy engagement.",
    ],
    audience: "FDPPUG Steering Committee and the Personal Data Protection Office.",
    status: "past",
    gallery: ["pdpo-visit"],
  },
  {
    slug: "big-tech-accountability-summit",
    image: "/assets/gallery/bta-trio.webp",
    title: "Inaugural Big Tech Accountability Summit",
    format: "Summit",
    date: "2026-07-30",
    endDate: "2026-07-31",
    time: "Two days",
    venue: "Mestil Hotel",
    address: "Kampala",
    summary:
      "FDPPUG members spoke and moderated across several sessions as competition and data protection stakeholders from across the globe met in Kampala.",
    overview: [
      "Adlegal International convened the inaugural Big Tech Accountability Summit on 30 and 31 July 2026, bringing together competition and data protection stakeholders from across the globe.",
      "Ivan Ojakol spoke on the role of data privacy lawyers' associations in shaping legal practice and enforcement in Africa, alongside Dr Olumide Babalola of DPLAN, in a session moderated by Bigabwa Daisy.",
      "Namugera Joel Peter moderated a panel on regulatory overlaps, with speakers from the Personal Data Protection Office, the South African Department of Communications and Digital Technologies, and Stillwaters Law Firm in Nigeria.",
      "Raymond Amumpaire joined a panel on advocacy as an enforcement trigger, alongside speakers from DPLAN and CIPESA.",
    ],
    audience: "Competition and data protection practitioners, regulators, civil society and industry.",
    status: "past",
    gallery: ["bta-stage", "bta-panel", "bta-speaker", "bta-trio"],
  },
];

export const eventFormats = ["All", "Dialogue", "Visit", "Summit", "Competition"] as const;

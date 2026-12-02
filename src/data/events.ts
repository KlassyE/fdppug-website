import type { ForumEvent } from "@/types";

export const events: ForumEvent[] = [
  {
    slug: "data-privacy-and-emerging-technologies-forum",
    image: "/assets/events/forum.jpg",
    title: "Data Privacy and Emerging Technologies Forum",
    format: "Forum",
    date: "2026-05-06",
    time: "9:00 EAT",
    venue: "Sheraton Kampala Hotel Gardens",
    address: "8HFG+9HV, 23 Lumumba Avenue, Kampala, Uganda",
    summary:
      "An interactive session on data privacy in emerging technologies, bringing practitioners together to network and examine new trends.",
    overview: [
      "The Forum convenes privacy lawyers, data protection officers, technologists and policy practitioners for a working session on how emerging technologies are reshaping data protection practice in Uganda.",
      "The programme is designed for discussion rather than presentation alone: participants are expected to bring live problems from their own practice for structured exchange with peers.",
    ],
    audience: "Privacy lawyers, data protection officers, compliance leaders and technology practitioners.",
    registrationEmailSubject: "Interest: Data Privacy and Emerging Technologies Forum",
  },
  {
    slug: "data-protection-officers-training-workshop",
    image: "/assets/events/dpo-training.jpg",
    title: "Data Protection Officers Training Workshop",
    format: "Workshop",
    date: "2026-05-06",
    time: "9:00 EAT",
    venue: "Hotel Africana Conference Room",
    address: "1 Kimathi Avenue, Kampala, Uganda",
    summary:
      "A practitioner-led workshop for data protection officers working through the operational demands of compliance.",
    overview: [
      "This workshop is aimed at professionals carrying the day-to-day responsibility for data protection within an organisation, from records of processing and impact assessments to handling data subject requests.",
      "Sessions are led by practitioners and grounded in the requirements of Uganda's Data Protection and Privacy Act and the expectations of the Personal Data Protection Office.",
    ],
    audience: "Data protection officers, compliance managers and privacy programme leads.",
    registrationEmailSubject: "Interest: Data Protection Officers Training Workshop",
  },
  {
    slug: "data-protection-compliance-symposium",
    image: "/assets/events/symposium.jpg",
    title: "Data Protection Compliance Symposium",
    format: "Symposium",
    date: "2026-05-06",
    time: "9:00 EAT",
    venue: "Kampala Serena Hotel Conference Center",
    address: "77 Kampala Road, Kampala, Uganda",
    summary:
      "A symposium on the state of data protection compliance in Uganda, connecting legal, regulatory and enterprise perspectives.",
    overview: [
      "The symposium brings together legal, regulatory and enterprise perspectives on compliance, with a focus on what is working, where practice is lagging and what practitioners can do about it.",
      "It is intended for senior practitioners who shape compliance strategy inside their organisations, as well as those advising them.",
    ],
    audience: "General counsel, senior compliance officers, regulators and policy professionals.",
    registrationEmailSubject: "Interest: Data Protection Compliance Symposium",
  },
];

export const eventFormats = ["All", "Forum", "Workshop", "Symposium"] as const;
import type { Resource, ResourceCategory } from "@/types";

export const resourceCategories: Array<"All" | ResourceCategory> = [
  "All",
  "Legislation",
  "Regulation",
  "Compliance",
  "Policy",
  "Cybersecurity",
  "Research",
];

export const resources: Resource[] = [
  {
    id: "dppa-2019",
    title: "Data Protection and Privacy Act, 2019",
    category: "Legislation",
    publisher: "Uganda Legal Information Institute (ULII)",
    type: "Act of Parliament",
    year: "2019",
    description:
      "The principal statute governing the protection of personal data in Uganda, including the rights of data subjects and the obligations of data collectors, controllers and processors.",
    url: "https://ulii.org/en/akn/ug/act/2019/9/eng@2019-02-25",
    external: true,
  },
  {
    id: "pdpo",
    title: "Personal Data Protection Office",
    category: "Regulation",
    publisher: "Personal Data Protection Office, Uganda",
    type: "Official regulator",
    year: "Current",
    description:
      "The official website of Uganda's data protection regulator, including guidance, public notices and information on the Office's mandate under the Act.",
    url: "https://pdpo.go.ug/",
    external: true,
  },
  {
    id: "pdpo-register",
    title: "Register of data collectors, controllers and processors",
    category: "Compliance",
    publisher: "Personal Data Protection Office, Uganda",
    type: "Public register",
    year: "Current",
    description:
      "The PDPO's public register, which practitioners can use to check registration status and support due diligence on data processing arrangements.",
    url: "https://pdpo.go.ug/services/registry",
    external: true,
  },
  {
    id: "pdpo-about",
    title: "About the Personal Data Protection Office",
    category: "Regulation",
    publisher: "Personal Data Protection Office, Uganda",
    type: "Institutional guidance",
    year: "Current",
    description:
      "An overview of the Office's establishment, mandate and functions, useful context for compliance programmes and client advice.",
    url: "https://pdpo.go.ug/about-us",
    external: true,
  },
  {
    id: "moict",
    title: "Ministry of ICT and National Guidance",
    category: "Policy",
    publisher: "Government of Uganda",
    type: "Ministry",
    year: "Current",
    description:
      "The ministry responsible for Uganda's ICT policy environment, including the policy framework within which data protection and digital government operate.",
    url: "https://ict.go.ug/",
    external: true,
  },
  {
    id: "nita-u",
    title: "National Information Technology Authority – Uganda",
    category: "Cybersecurity",
    publisher: "NITA-U",
    type: "Statutory authority",
    year: "Current",
    description:
      "Guidance and standards from Uganda's national IT authority on information security, data protection in public systems and secure digital service delivery.",
    url: "https://www.nita.go.ug/",
    external: true,
  },
  {
    id: "unctad-dp",
    title: "Data protection and privacy legislation worldwide",
    category: "Research",
    publisher: "UNCTAD",
    type: "Comparative research",
    year: "Current",
    description:
      "A global tracker of data protection legislation, useful for comparative research and for placing Uganda's regime in an international context.",
    url: "https://unctad.org/page/data-protection-and-privacy-legislation-worldwide",
    external: true,
  },
];
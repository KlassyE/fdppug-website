import type { Person } from "@/types";

export const leadership: Person[] = [
  {
    id: "mugalula-patrick",
    name: "Mugalula Patrick",
    role: "Convenor",
    group: "leadership",
    organisation: "K & S Advocates",
    initials: "MP",
    bio: "A senior associate at K & S Advocates, Patrick practises in employment, technology and privacy law, and also handles aviation and constitutional disputes. He serves as the Forum's primary convenor.",
    expertise: ["Privacy law", "Employment law", "Constitutional disputes", "Aviation law"],
  },
  {
    id: "ivan-ojakol",
    name: "Ivan Ojakol",
    role: "Administrator",
    group: "leadership",
    organisation: "Origo Advocates",
    initials: "IO",
    bio: "A technology lawyer and counsel at Origo Advocates, Ivan founded the Centre for Digital Trade–Africa. He is pursuing an LLM at Lund University and consults on artificial intelligence and blockchain, while writing for the Monitor.",
    expertise: ["Technology law", "AI & blockchain", "Digital trade", "Legal writing"],
  },
  {
    id: "morgan-muhindo",
    name: "Morgan Muhindo",
    role: "Administrator",
    group: "leadership",
    organisation: "Enset Law",
    initials: "MM",
    bio: "Principal at Enset Law, Morgan specialises in regulatory technology, cyber law and privacy, with a decade of expertise. He is a frequent contributor to major national newspapers, including The Observer. Also known as Chikumu Cha' Apollo Muhindo.",
    expertise: ["Regtech", "Cyber law", "Privacy", "Public commentary"],
  },
  {
    id: "amumpaire-raymond",
    name: "Amumpaire Raymond",
    role: "Administrator",
    group: "leadership",
    organisation: "CAIEGA",
    initials: "AR",
    bio: "An advocate for digital rights and team lead at CAIEGA, Raymond holds an LLM from Makerere University. A columnist, he was a key legal figure in the landmark Google v Uganda privacy litigation that shaped data protection law in Uganda.",
    expertise: ["Digital rights", "Privacy litigation", "Policy advocacy", "Legal writing"],
  },
  {
    id: "bigabwa-daisy",
    name: "Bigabwa Daisy",
    role: "Administrator",
    group: "leadership",
    organisation: "Tandika Technologies Uganda Limited",
    initials: "BD",
    bio: "An advocate of the High Court of Uganda and chief executive officer of Tandika Technologies, Daisy co-heads the Data Protection, Privacy and Cybersecurity Desk at DPO Privacy Center (East Africa). She led the implementation of an ISO/IEC 27001 information security management system and built a regulatory compliance framework aligned with Bank of Uganda requirements. She holds an LLB (Hons) from Uganda Christian University and a Postgraduate Diploma in Legal Practice from the Law Development Centre, and is a certified ISO/IEC 27001 Lead Implementer.",
    expertise: ["Data governance", "Cybersecurity", "ISO/IEC 27001", "Fintech & AI compliance"],
  },
];

export const foundingMembers: Person[] = [
  { id: "namugera-joel-peter", name: "Namugera Joel Peter", role: "Founding member", group: "founding", initials: "NJ" },
  { id: "rodrick", name: "Rodrick", role: "Founding member", group: "founding", initials: "R" },
  { id: "godfrey-lutaaya-ucu", name: "Godfrey Lutaaya Ucu", role: "Founding member", group: "founding", initials: "GL" },
  { id: "opio-isaac-peter", name: "Opio Isaac Peter", role: "Founding member", group: "founding", initials: "OI" },
];

export const people = [...leadership, ...foundingMembers];
import type { GalleryPhoto } from "@/types";

export const gallery: GalleryPhoto[] = [
  {
    id: "makerere-panel",
    src: "/assets/gallery/makerere-panel.webp",
    alt: "Four panellists seated at a table in front of PDPO, Pollicy and FDPPUG banners at Makerere University School of Law.",
    caption:
      "Panellists discuss compliance realities, enforcement gaps and students' rights as data subjects at the inaugural Makerere University Data Protection Dialogue.",
    event: "Makerere University Dialogue",
    date: "29 October 2026",
  },
  {
    id: "makerere-group",
    src: "/assets/gallery/makerere-group.webp",
    alt: "Five participants standing together in front of FDPPUG, Pollicy and DPO Privacy Center banners at Makerere University.",
    caption: "Partners and participants at the inaugural Makerere University Data Protection Dialogue.",
    event: "Makerere University Dialogue",
    date: "29 October 2026",
  },
  {
    id: "pdpo-visit",
    src: "/assets/gallery/pdpo-visit.webp",
    alt: "The FDPPUG delegation and Personal Data Protection Office staff standing in front of the blue PDPO wall.",
    caption: "The FDPPUG delegation with the Personal Data Protection Office during the Forum's courtesy visit.",
    event: "PDPO Courtesy Visit",
    date: "28 September 2026",
  },
  {
    id: "bta-stage",
    src: "/assets/gallery/bta-stage.webp",
    alt: "Two speakers seated on stage at the Big Tech Accountability Summit, in front of a screen reading 30-31 July 2026.",
    caption:
      "Davis Othieno of the Personal Data Protection Office and FDPPUG Vice Chairperson Namugera Joel Peter at the Big Tech Accountability Summit.",
    event: "BTA Summit",
    date: "30-31 July 2026",
  },
  {
    id: "bta-panel",
    src: "/assets/gallery/bta-panel.webp",
    alt: "A speaker in a red polo shirt addressing a panel at the Big Tech Accountability Summit, with two other panellists seated behind him.",
    caption: "FDPPUG member Raymond Amumpaire speaks on a panel at the Big Tech Accountability Summit.",
    event: "BTA Summit",
    date: "30-31 July 2026",
  },
  {
    id: "bta-panel-wide",
    src: "/assets/gallery/bta-panel-wide.webp",
    alt: "A wide view of a panel session at the Big Tech Accountability Summit, with speakers seated in cream chairs and BTA Summit branding behind them.",
    caption: "A panel session on advocacy and accountability at the Big Tech Accountability Summit.",
    event: "BTA Summit",
    date: "30-31 July 2026",
  },
  {
    id: "bta-speaker",
    src: "/assets/gallery/bta-speaker.webp",
    alt: "Ivan Ojakol speaking into a microphone during a panel at the Big Tech Accountability Summit.",
    caption: "FDPPUG Chairperson Ivan Ojakol speaking at the Big Tech Accountability Summit.",
    event: "BTA Summit",
    date: "30-31 July 2026",
  },
  {
    id: "bta-trio",
    src: "/assets/gallery/bta-trio.webp",
    alt: "Three speakers standing on stage in front of the BTA Summit screen: Ivan Ojakol, Bigabwa Daisy and Dr Olumide Babalola.",
    caption: "Ivan Ojakol, Bigabwa Daisy and Dr Olumide Babalola at the Big Tech Accountability Summit.",
    event: "BTA Summit",
    date: "30-31 July 2026",
  },
];

export const galleryEvents = [
  "All",
  "Makerere University Dialogue",
  "PDPO Courtesy Visit",
  "BTA Summit",
] as const;

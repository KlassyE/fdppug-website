import { Seo, OrganisationJsonLd } from "@/components/seo/Seo";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { FocusAreas } from "@/components/home/FocusAreas";
import { EventsPreview } from "@/components/home/EventsPreview";
import { NewsPreview } from "@/components/home/NewsPreview";
import { MembershipBand } from "@/components/home/MembershipBand";
import { KnowledgePreview } from "@/components/home/KnowledgePreview";
import { PeoplePreview } from "@/components/home/PeoplePreview";
import { Correspondence } from "@/components/home/Correspondence";
import { site } from "@/data/site";

export function Home() {
  return (
    <>
      <Seo
        title="Forum for Data Protection Practitioners Uganda (FDPPUG)"
        description={site.description}
        path="/"
      />
      <OrganisationJsonLd />
      <Hero />
      <Intro />
      <FocusAreas />
      <EventsPreview />
      <NewsPreview />
      <MembershipBand />
      <KnowledgePreview />
      <PeoplePreview />
      <Correspondence />
    </>
  );
}
import { Seo, OrganisationJsonLd } from "@/components/seo/Seo";
import { HeroSlider } from "@/components/home/HeroSlider";
import { MissionStrip } from "@/components/home/MissionStrip";
import { PartnerStrip } from "@/components/home/PartnerStrip";
import { NewsTeasers } from "@/components/home/NewsTeasers";
import { PhotoStrip } from "@/components/home/PhotoStrip";
import { MembershipCards } from "@/components/home/MembershipCards";
import { CommitteeStrip } from "@/components/home/CommitteeStrip";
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
      <HeroSlider />
      <MissionStrip />
      <PartnerStrip />
      <NewsTeasers />
      <PhotoStrip />
      <MembershipCards />
      <CommitteeStrip />
    </>
  );
}

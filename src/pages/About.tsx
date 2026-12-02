import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { mission, vision, objectives, codeOfConduct } from "@/data/site";
import { steeringCommittee } from "@/data/team";

export function About() {
  return (
    <>
      <Seo
        title="About Us - FDPPUG"
        description="Who FDPPUG is: our purpose, mission, vision, seven objectives, professional standards and governance."
        path="/about"
      />
      <PageHero
        eyebrow="About Us"
        title="Who we are"
        intro="A professional association bringing together data protection and privacy practitioners from different backgrounds and sectors in Uganda."
        trail="About Us"
        image="/assets/hero/community.webp"
        imageAlt="Participants at the inaugural Makerere University Data Protection Dialogue."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="The Forum" title="Why FDPPUG exists." />
          </Reveal>
          <Reveal delay={0.05}>
            <div className="prose-editorial max-w-3xl text-[16.5px]">
              <p>
                Forum for Data Protection Practitioners Uganda (FDPPUG) is an association that brings together data
                protection and privacy practitioners from the different professional backgrounds and sectors such as
                legal, IT &amp; Security, Academia, public service, civil society, among others to share knowledge,
                opportunity, engage in research and influence better data protection frameworks in Uganda as well as
                privacy practices through awareness.
              </p>
              <p>
                The space is still growing and yet very fast which makes FDPPUG a very necessary community considering
                the complicated regulatory landscape and expectation, institutional pressure and technological change
                which can all be navigated together.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand py-16 text-white md:py-20">
        <div className="container-page grid gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <div className="border-t border-white/30 pt-7">
              <p className="eyebrow-light">Our Mission</p>
              <p className="mt-5 font-display text-[24px] leading-[1.4] text-white sm:text-[28px]">{mission}</p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="border-t border-white/30 pt-7">
              <p className="eyebrow-light">Our Vision</p>
              <p className="mt-5 font-display text-[24px] leading-[1.4] text-white sm:text-[28px]">{vision}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="objectives" className="scroll-mt-24 bg-white py-16 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Our objectives"
              title="What we set out to do."
              intro="FDPPUG is committed to seven objectives that guide its programme and its contribution to the profession."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-0 border-t border-line md:grid-cols-2">
            {objectives.map((objective, i) => (
              <Reveal key={objective.title} delay={0.03 * i}>
                <div className="flex gap-4 border-b border-line py-6">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-[19px] leading-snug text-ink">{objective.title}</h3>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{objective.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="code" className="scroll-mt-24 border-y border-line bg-mist py-16 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Code of Conduct & Professional Standards"
              title="A mark of professional standing."
              intro="Membership of the Forum is a mark of professional standing. Every member, individual and corporate, commits to the following standards."
            />
          </Reveal>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
            {codeOfConduct.map((item, i) => (
              <Reveal key={item.title} delay={0.03 * i} className="h-full">
                <div className="h-full bg-white p-6 sm:p-7">
                  <p className="text-[12.5px] font-medium text-accent-deep">{item.title}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[12.5px] leading-relaxed text-muted">
            Breach of this Code may result in disciplinary action, including suspension or termination of membership
            in accordance with the FDPPUG Constitution and Disciplinary Procedures.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Governance" title="The Steering Committee." />
          </Reveal>
          <Reveal delay={0.05}>
            <div>
              <p className="text-[16px] leading-[1.8] text-muted">
                The Steering Committee serves as the governing body responsible for setting FDPPUG&apos;s strategic
                direction, overseeing its operations and ensuring alignment with the mission, vision and objectives.
              </p>
              <ul className="mt-7 grid gap-x-8 gap-y-3 border-t border-line pt-6 sm:grid-cols-2">
                {steeringCommittee.map((person) => (
                  <li key={person.id} className="text-[14px] text-ink">
                    {person.name}
                    <span className="block text-[12.5px] text-muted">{person.role}</span>
                  </li>
                ))}
              </ul>
              <Link to="/people" className="btn-outline mt-8">
                Meet the committee
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

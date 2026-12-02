import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { steeringCommittee } from "@/data/team";
import { site } from "@/data/site";

export function People() {
  return (
    <>
      <Seo
        title="Our People - FDPPUG"
        description="Meet the Steering Committee of the Forum for Data Protection Practitioners Uganda."
        path="/people"
      />
      <PageHero
        eyebrow="Our People"
        title="The Steering Committee"
        intro="The governing body responsible for setting FDPPUG's strategic direction, overseeing its operations and ensuring alignment with the mission, vision and objectives."
        trail="Our People"
        image="/assets/hero/networking.webp"
        imageAlt="FDPPUG members at the Big Tech Accountability Summit."
        imagePosition="center top"
      />

      <section className="bg-white py-16 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Governance"
              title="Practitioners, not spectators."
              intro="The committee is drawn from private practice, technology law, compliance leadership and the wider practitioner community."
            />
          </Reveal>

          <div className="mt-12 border-t border-line">
            {steeringCommittee.map((person, i) => (
              <Reveal key={person.id} delay={0.04 * i}>
                <article id={person.id} className="scroll-mt-28 border-b border-line py-9 md:py-11">
                  <div className="grid gap-6 md:grid-cols-[220px_1fr] lg:grid-cols-[250px_1fr]">
                    <div className="flex items-start gap-4">
                      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-[26px] text-brand">
                        {person.initials}
                      </span>
                      <div className="pt-1 md:pt-4">
                        <p className="text-[13px] font-medium text-accent-deep">{person.role}</p>
                        {person.organisation ? <p className="mt-1 text-[12.5px] text-muted">{person.organisation}</p> : null}
                      </div>
                    </div>

                    <div>
                      <h2 className="font-display text-[28px] leading-tight text-ink sm:text-[32px]">{person.name}</h2>
                      {person.bio ? (
                        <p className="mt-3 max-w-3xl text-[15px] leading-[1.8] text-muted">{person.bio}</p>
                      ) : (
                        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
                          A profile for {person.name.split(" ")[0]} is being completed by the Secretariat.
                        </p>
                      )}
                      {person.expertise ? (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {person.expertise.map((item) => (
                            <li key={item} className="border border-line px-3 py-1 text-[11.5px] text-ink/75">
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 max-w-2xl text-[12.5px] leading-relaxed text-muted">
            Official headshots and full biographies will be published as they are supplied by the Secretariat. In the
            meantime, monograms are used instead of substitute photographs. Corrections may be sent to{" "}
            <a href={`mailto:${site.email}`} className="text-brand underline decoration-line underline-offset-2 hover:decoration-brand">
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-mist py-14">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-[24px] leading-tight text-ink sm:text-[30px]">
            Practitioners with a commitment to ethical, competent data protection are welcome in the Forum.
          </p>
          <Link to="/membership" className="btn-navy shrink-0">
            Membership
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

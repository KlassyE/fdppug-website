import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { leadership, foundingMembers } from "@/data/team";
import { site } from "@/data/site";

export function People() {
  return (
    <>
      <Seo
        title="Our people — FDPPUG"
        description="Meet the founding members and convening team of the Forum for Data Protection Practitioners Uganda."
        path="/people"
      />
      <PageHero
        eyebrow="Our people"
        title="The practitioners behind the Forum."
        intro="FDPPUG is convened by professionals who practise data protection every day — in law, technology, compliance and advocacy."
      />

      <section className="bg-paper py-20 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Convening team"
              title="Leadership and administration."
              intro="The Forum's administrative team coordinates membership, programmes and partnerships."
            />
          </Reveal>

          <div className="mt-14 border-t border-line">
            {leadership.map((person, i) => (
              <Reveal key={person.id} delay={0.04 * i}>
                <article id={person.id} className="scroll-mt-28 border-b border-line py-10 md:py-12">
                  <div className="grid gap-8 md:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr]">
                    <div>
                      <span className="flex h-24 w-24 items-center justify-center rounded-full bg-navy font-display text-[34px] text-accent">
                        {person.initials}
                      </span>
                      <p className="mt-4 text-[12px] text-accent-deep">{person.role}</p>
                    </div>

                    <div>
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <h3 className="font-display text-[30px] leading-tight text-ink">{person.name}</h3>
                        {person.organisation ? (
                          <p className="text-[12px] text-muted">{person.organisation}</p>
                        ) : null}
                      </div>
                      {person.bio ? (
                        <p className="mt-4 max-w-3xl text-[15px] leading-[1.75] text-muted">{person.bio}</p>
                      ) : null}
                      {person.expertise ? (
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {person.expertise.map((item) => (
                            <li key={item} className="border border-line bg-white px-3 py-1 text-[11.5px] text-ink/70">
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
        </div>
      </section>

      <section className="border-y border-line bg-white py-20 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Founding members"
              title="The collective that started the Forum."
              intro="FDPPUG's founding members are a dedicated collective of legal professionals and digital rights advocates."
            />
          </Reveal>

          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {foundingMembers.map((person, i) => (
              <Reveal key={person.id} delay={0.03 * i} className="h-full">
                <div className="h-full bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line font-display text-lg text-ink">
                    {person.initials}
                  </span>
                  <h3 className="mt-6 font-display text-[22px] leading-tight text-ink">{person.name}</h3>
                  <p className="mt-2 text-[12px] text-muted">Founding member</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 max-w-2xl text-[12.5px] leading-relaxed text-muted">
            Published biographies for founding members are still being completed by the Secretariat. Corrections or
            additional professional details may be sent to{" "}
            <a href={`mailto:${site.email}`} className="underline decoration-line underline-offset-2 hover:text-ink">
              {site.email}
            </a>
            . Official portraits are not yet available for all profiles; typographic monograms are used instead of
            substitute images.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page flex flex-col items-start justify-between gap-6 border-y border-line py-10 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-[26px] leading-tight text-ink sm:text-[32px]">
            Practitioners who share these standards are welcome in the Forum.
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
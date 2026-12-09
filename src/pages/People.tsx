import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { steeringCommittee } from "@/data/team";
import { site } from "@/data/site";
import type { Person } from "@/types";

function PersonCard({ person }: { person: Person }) {
  const [expanded, setExpanded] = useState(false);
  const bioId = `${person.id}-bio`;
  const hasLongBio = (person.bio?.length ?? 0) > 320;

  return (
    <article
      id={person.id}
      className="group flex h-full scroll-mt-28 flex-col overflow-hidden border border-line bg-white"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-mist">
        {person.image ? (
          <img
            src={person.image}
            alt={`Portrait of ${person.name}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-accent-soft px-6 text-center">
            <span className="flex h-24 w-24 items-center justify-center rounded-full border border-brand/15 bg-white/70 font-display text-[34px] leading-none text-brand">
              {person.initials}
            </span>
            <span className="text-[10.5px] font-medium uppercase tracking-label text-accent-deep">
              Profile in progress
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 bg-white/95 px-3 py-1 text-[10.5px] font-medium uppercase tracking-label text-accent-deep shadow-sm">
          {person.role}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-display text-[24px] leading-tight text-ink">{person.name}</h2>
        {person.organisation ? <p className="mt-1.5 text-[12.5px] text-muted">{person.organisation}</p> : null}

        {person.bio ? (
          <p
            id={bioId}
            className={`mt-4 text-[13.5px] leading-[1.75] text-muted ${hasLongBio && !expanded ? "line-clamp-6" : ""}`}
          >
            {person.bio}
          </p>
        ) : (
          <p className="mt-4 text-[13px] leading-relaxed text-muted">
            The full biography for {person.name} is being finalised by the Secretariat. In the meantime, enquiries can
            be sent to{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-brand underline decoration-line underline-offset-2 hover:decoration-brand"
            >
              {site.email}
            </a>
            .
          </p>
        )}

        {person.expertise ? (
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {person.expertise.map((item) => (
              <li key={item} className="border border-line px-2.5 py-1 text-[10.5px] text-ink/75">
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        {hasLongBio ? (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls={bioId}
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-[12px] font-medium text-brand transition-colors hover:text-accent-deep"
          >
            {expanded ? "Show less" : "Read full profile"}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        ) : null}
      </div>
    </article>
  );
}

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

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {steeringCommittee.map((person, i) => {
              const isPending = !person.image && !person.bio;
              return (
                <Reveal
                  key={person.id}
                  delay={0.04 * i}
                  className={`h-full ${
                    isPending
                      ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-1 lg:col-start-2 lg:max-w-none"
                      : ""
                  }`}
                >
                  <PersonCard person={person} />
                </Reveal>
              );
            })}
          </div>

          <p className="mt-10 max-w-2xl text-[12.5px] leading-relaxed text-muted">
            Full biographies are supplied by members of the Steering Committee. Corrections and updated portraits may
            be sent to{" "}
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



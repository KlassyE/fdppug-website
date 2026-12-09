import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { steeringCommittee } from "@/data/team";

export function CommitteeStrip() {
  return (
    <section className="border-y border-line bg-mist py-16 md:py-20">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Our people</p>
            <h2 className="mt-3 font-display text-[26px] leading-tight text-ink sm:text-[30px]">
              The Steering Committee.
            </h2>
          </div>
          <Link to="/people" className="link-underline text-[13px] font-medium">
            Meet the committee
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {steeringCommittee.map((person, i) => (
            <Reveal key={person.id} delay={0.03 * i} className="h-full">
              <div className="flex h-full items-center gap-4 bg-white p-5">
                {person.image ? (
                  <img
                    src={person.image}
                    alt=""
                    width="48"
                    height="48"
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-full object-cover object-top"
                  />
                ) : (
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft font-display text-[15px] text-brand">
                    {person.initials}
                  </span>
                )}
                <div>
                  <p className="font-display text-[17px] leading-snug text-ink">{person.name}</p>
                  <p className="mt-0.5 text-[12.5px] text-muted">{person.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

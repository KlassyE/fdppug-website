import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { leadership } from "@/data/team";
import { Reveal } from "@/components/ui/Reveal";

export function PeoplePreview() {
  return (
    <section className="border-t border-line bg-mist py-20 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <span className="eyebrow">Our people</span>
            </div>
            <h2 className="display-sm mt-5">Practitioner-led, by design.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <Link to="/people" className="link-underline shrink-0 text-[13px] font-medium">
              Meet the Forum
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {leadership.map((person, i) => (
            <Reveal key={person.id} delay={0.03 * i} className="h-full">
              <Link to={`/people#${person.id}`} className="group flex h-full flex-col justify-between bg-white p-6 transition hover:bg-paper">
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-lg text-accent">
                    {person.initials}
                  </span>
                  <h3 className="mt-6 font-display text-[20px] leading-tight text-ink transition group-hover:text-brand">
                    {person.name}
                  </h3>
                  <p className="mt-1.5 text-[12px] text-muted">{person.role}</p>
                </div>
                <p className="mt-5 text-[12.5px] leading-relaxed text-muted">{person.organisation ?? "Independent practitioner"}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
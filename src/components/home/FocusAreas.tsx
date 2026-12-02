import { focusAreas } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FocusAreas() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Areas of work"
            title="Six ways the Forum serves the profession."
            intro="Our work is organised around the practical needs of practitioners and the public interest in trustworthy data governance."
          />
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-0 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, i) => (
            <Reveal key={area.id} delay={0.03 * i}>
              <article className="group relative border-b border-line py-8 pr-4">
                <img src={area.image} alt={area.title + " at FDPPUG"} loading="lazy" width="600" height="400" className="mb-6 aspect-[3/2] w-full object-cover" />
                <div>
                  <h3 className="font-display text-[24px] leading-tight text-ink">{area.title}</h3>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{area.description}</p>
                <span
                  className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 ease-editorial group-hover:w-full"
                  aria-hidden="true"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
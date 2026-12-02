import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { mission, vision, values, focusAreas } from "@/data/site";

const objectives = [
  "Advance professional standards and ethical practice among data protection practitioners.",
  "Build the practical competence of data protection officers, legal teams and compliance functions.",
  "Connect practitioners across law, technology, compliance, academia and civil society.",
  "Contribute evidence-based, practitioner-informed perspectives to policy and public debate.",
  "Broaden public understanding of privacy and digital rights in Uganda.",
  "Develop shared resources that make good practice easier to achieve.",
];

export function About() {
  return (
    <>
      <Seo
        title="About FDPPUG — Forum for Data Protection Practitioners Uganda"
        description="Who FDPPUG is: its purpose, mandate, values, objectives and governance as a practitioner-led forum for data protection in Uganda."
        path="/about"
      />
      <PageHero
        eyebrow="About FDPPUG"
        title="A professional forum for Uganda's data protection practitioners."
        intro="We bring together the people who carry data protection forward in Uganda — in courtrooms, boardrooms, compliance teams, classrooms and public debate."
      />

      <section className="bg-paper">
        <div className="container-page py-16 md:py-20">
          <Reveal>
            <figure className="relative">
              <img
                src="/assets/brand/fdppug-banner.jpg"
                alt="FDPPUG brand banner: a padlock over a network map of Uganda, with the words 'Safeguarding Privacy. Strengthening Trust.'"
                className="w-full border border-line"
                width="1600"
                height="640"
                loading="lazy"
              />
              <figcaption className="mt-3 flex flex-col justify-between gap-2 text-[12px] text-muted sm:flex-row">
                <span>Safeguarding privacy. Strengthening trust.</span>
                <span>Uganda&apos;s data protection professionals</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Overview" title="Why the Forum exists." />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="prose-editorial max-w-2xl text-[16.5px]">
              <p>
                FDPPUG was formed by a collective of Ugandan legal professionals and digital rights advocates who
                recognised that data protection needed a professional home: a place where practitioners could share
                standards, sharpen their practice and speak with a considered voice on questions affecting the public.
              </p>
              <p>
                The Forum&apos;s founding members are drawn from private practice, technology law, digital rights
                advocacy, compliance leadership and academia. What connects them is not a single employer or a single
                method, but a commitment to a robust and equitable data protection landscape in Uganda.
              </p>
              <p>
                Data protection in Uganda is still a young and fast-moving field. Practitioners work across a
                complicated landscape of statute, regulatory expectation, organisational pressure and rapid technological
                change. A professional forum cannot remove that complexity. It can make it easier to navigate well.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy py-20 text-white md:py-24">
        <div className="container-page grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div className="border-t border-accent/60 pt-8">
              <p className="eyebrow-light">Mission</p>
              <p className="mt-5 font-display text-[26px] leading-[1.3] text-white sm:text-[30px]">{mission}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="border-t border-white/20 pt-8">
              <p className="eyebrow-light">Vision</p>
              <p className="mt-5 font-display text-[26px] leading-[1.3] text-white sm:text-[30px]">{vision}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Strategic objectives"
              title="What we set out to achieve."
              intro="Six objectives guide the Forum's programme and its contribution to the profession."
            />
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-0 border-t border-line md:grid-cols-2">
            {objectives.map((objective, i) => (
              <Reveal key={objective} delay={0.03 * i}>
                <div className="flex gap-5 border-b border-line py-6">
                  <p className="text-[15.5px] leading-relaxed text-ink/80">{objective}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Values" title="The standards we hold ourselves to." />
          </Reveal>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={0.03 * i} className="h-full">
                <div className="h-full bg-white p-7">
                  <h3 className="mt-4 font-display text-[23px] text-ink">{value.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Mandate & governance" title="Clear about what we are." />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="space-y-8">
              <div className="border-l-2 border-accent pl-6">
                <h3 className="font-display text-[22px] text-ink">A professional forum</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  FDPPUG is a practitioner-led professional association. It exists to connect members, support
                  professional development and contribute to informed public debate. It is not a regulator and holds no
                  statutory power. It does not issue licences, adjudicate complaints or replace the Personal Data
                  Protection Office.
                </p>
              </div>
              <div className="border-l-2 border-line pl-6">
                <h3 className="font-display text-[22px] text-ink">How the Forum is convened</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  The Forum is convened by an administrative team of founding practitioners, including a primary
                  convenor. That team coordinates membership, programmes and partnerships. Governance arrangements are
                  being formalised as the Forum grows, and this website will publish them as they are adopted.
                </p>
              </div>
              <div className="border-l-2 border-line pl-6">
                <h3 className="font-display text-[22px] text-ink">Areas of focus</h3>
                <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {focusAreas.map((area) => (
                    <li key={area.id} className="flex items-center gap-3 text-[14px] text-ink/75">
                      <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                      {area.title}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-page flex flex-col items-start justify-between gap-6 border-y border-line py-10 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-[26px] leading-tight text-ink sm:text-[32px]">
            Read the profiles of the practitioners who convene the Forum.
          </p>
          <Link to="/people" className="btn-navy shrink-0">
            Our people
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
import { Link } from "react-router-dom";
import { ArrowRight, Users, GraduationCap, Scale, Building2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { site } from "@/data/site";

const networks = [
  {
    icon: Scale,
    title: "Legal practitioners",
    text: "Advocates, in-house counsel and consultants working on privacy, technology and regulatory matters.",
  },
  {
    icon: Users,
    title: "Data protection officers",
    text: "The professionals carrying compliance inside organisations, from public bodies to financial services.",
  },
  {
    icon: GraduationCap,
    title: "Academics and researchers",
    text: "Scholars and students contributing evidence, critique and teaching to the field.",
  },
  {
    icon: Building2,
    title: "Corporate compliance",
    text: "Risk, governance and information security leaders responsible for data protection programmes.",
  },
];

export function Community() {
  return (
    <>
      <Seo
        title="Community - FDPPUG"
        description="How the FDPPUG professional community works: practitioner networks, mentorship and convenings, without a member-only portal."
        path="/community"
      />
      <PageHero
        eyebrow="Community"
        title="A professional community, built on practice."
        intro="FDPPUG connects practitioners through convenings, correspondence and shared professional standards. The Forum does not pretend to offer private forums, accounts or messaging that do not exist."
      />

      <section className="bg-paper py-20 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="How it works" title="Professional connection without the noise." />
          </Reveal>
          <Reveal delay={0.06}>
            <div className="prose-editorial max-w-2xl text-[16px]">
              <p>
                Many professional communities promise a platform. What practitioners actually need is a reliable
                network: people they can call on, standards they can trust and occasions where serious questions are
                discussed properly.
              </p>
              <p>
                The Forum therefore concentrates on convening and correspondence. Members meet at forums, workshops and
                symposia. Questions, introductions and mentorship are arranged through the Secretariat. This website
                does not pretend to offer private discussions, persistent messaging or member-only content that does
                not exist.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Practitioner networks"
              title="Different disciplines, one profession."
              intro="The Forum's strength is that it brings legal, technical, academic and enterprise perspectives into the same room."
            />
          </Reveal>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {networks.map((network, i) => {
              const Icon = network.icon;
              return (
                <Reveal key={network.title} delay={0.04 * i} className="h-full">
                  <div className="h-full bg-white p-7">
                    <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
                    <h3 className="mt-5 font-display text-[22px] text-ink">{network.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{network.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <SectionHeading eyebrow="Mentorship" title="Making room for the next practitioner." />
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                Data protection is a young profession in Uganda. Senior practitioners have a responsibility to make
                entry into it less accidental and more deliberate.
              </p>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
                The Forum arranges mentorship through the Secretariat, matching members who want guidance with
                practitioners willing to give it. There is no automated matching system - a person reads your note and
                responds.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="border border-line bg-white p-7 sm:p-8">
              <p className="eyebrow">Take part</p>
              <ol className="mt-5 divide-y divide-line">
                {[
                  ["Join", "Apply for membership in the category that fits your practice."],
                  ["Attend", "Come to a forum, workshop or symposium and meet the network."],
                  ["Contribute", "Offer a briefing, mentor a newer practitioner or propose a session."],
                ].map(([title, text]) => (
                  <li key={title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <div>
                      <p className="font-display text-[20px] text-ink">{title}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Community and mentorship")}`}
                className="btn-outline mt-6 w-full"
              >
                Write to the Secretariat
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-page flex flex-col items-start justify-between gap-6 border-y border-line py-10 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-[26px] leading-tight text-ink sm:text-[32px]">
            The community meets next at a Forum convening.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/events" className="btn-navy">
              Events
            </Link>
            <Link to="/membership" className="btn-outline">
              Membership
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

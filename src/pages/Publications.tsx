import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, BookOpen, Check, FileText, Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { site } from "@/data/site";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Enter a valid email address."),
});

type FormValues = z.infer<typeof schema>;

export function Publications() {
  const [prepared, setPrepared] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (values: FormValues) => {
    const subject = `Guidance Note request - ${values.name}`;
    const body = [
      "Please send me the FDPPUG Guidance Note: Processing of Personal Data at Events & Public Gatherings in Uganda.",
      "",
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      "",
      "Requested through the FDPPUG publications page.",
    ].join("\n");
    setPrepared(true);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "mt-1.5 w-full border border-line bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none transition placeholder:text-muted/50 focus:border-brand focus:ring-2 focus:ring-accent";

  return (
    <>
      <Seo
        title="Publications - FDPPUG"
        description="FDPPUG guidance notes, policy submissions and research for data protection practitioners in Uganda."
        path="/publications"
        image="/assets/gallery/makerere-panel.webp"
      />
      <PageHero
        eyebrow="Publications"
        title="Guidance for practice."
        intro="Practical material from the Forum, written to close the distance between the law and the work practitioners do every day."
        trail="Publications"
        image="/assets/gallery/makerere-panel.webp"
        imageAlt="A panel session at the Makerere University Data Protection Dialogue."
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <Reveal>
            <article className="border border-line">
              <div className="border-b border-line bg-mist px-6 py-7 sm:px-8">
                <p className="inline-flex items-center gap-2 text-[12.5px] font-medium text-accent-deep">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Guidance Note
                </p>
                <h2 className="mt-3 font-display text-[30px] leading-tight text-ink sm:text-[36px]">
                  Processing of Personal Data at Events &amp; Public Gatherings in Uganda
                </h2>
              </div>
              <div className="px-6 py-7 sm:px-8">
                <p className="text-[15.5px] leading-[1.8] text-muted">
                  FDPPUG has published a guidance note to help bridge the data protection and privacy knowledge gap in
                  the events and public gatherings space. It is written for organisers, venue operators, photographers,
                  sponsors and the practitioners advising them.
                </p>
                <p className="mt-4 text-[15.5px] leading-[1.8] text-muted">
                  The note covers the practical questions that arise before, during and after an event: what counts as
                  personal data, when consent is the right basis, how to handle photography and recordings, and what to
                  do with attendee lists afterwards.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-line pt-5 text-[12.5px] text-muted">
                  <span className="inline-flex items-center gap-2">
                    <FileText className="h-4 w-4 text-brand" aria-hidden="true" />
                    PDF guidance note
                  </span>
                  <span>Published by FDPPUG</span>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="border border-line bg-mist p-6 sm:p-7">
              <p className="eyebrow">Request the guidance note</p>
              <h2 className="mt-3 font-display text-[24px] leading-tight text-ink">Tell us where to send it.</h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                Enter your name and email. The form prepares an email to the Secretariat, who will send you the
                guidance note. Nothing is stored on this website.
              </p>

              {prepared ? (
                <div className="mt-5 border border-line bg-white p-4">
                  <p className="inline-flex items-center gap-2 text-[13.5px] font-medium text-ink">
                    <Check className="h-4 w-4 text-brand" aria-hidden="true" />
                    Your request is ready to send.
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    Your email application should have opened, addressed to {site.email}. Press send and the
                    Secretariat will reply with the guidance note.
                  </p>
                  <a href={`mailto:${site.email}?subject=${encodeURIComponent("Guidance Note request")}`} className="btn-outline mt-4 w-full">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Open email again
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5">
                  <label htmlFor="p-name" className="block text-[12.5px] font-medium text-ink">
                    Full name
                  </label>
                  <input id="p-name" autoComplete="name" className={field} {...register("name")} aria-invalid={!!errors.name} />
                  {errors.name ? <p className="mt-1.5 text-[12px] text-red-700">{errors.name.message}</p> : null}

                  <label htmlFor="p-email" className="mt-4 block text-[12.5px] font-medium text-ink">
                    Email address
                  </label>
                  <input id="p-email" type="email" autoComplete="email" className={field} {...register("email")} aria-invalid={!!errors.email} />
                  {errors.email ? <p className="mt-1.5 text-[12px] text-red-700">{errors.email.message}</p> : null}

                  <button type="submit" className="btn-navy mt-5 w-full">
                    Request the guidance note
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
                    By requesting the note you agree that the Secretariat may email it to you. See the{" "}
                    <Link to="/privacy" className="text-brand underline decoration-line underline-offset-2 hover:decoration-brand">
                      Privacy Notice
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-mist py-14 md:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="Policy and research" title="More will follow." />
          </Reveal>
          <Reveal delay={0.05}>
            <div>
              <p className="text-[15px] leading-[1.8] text-muted">
                Policy submissions, research notes and further guidance will be published here as they are released.
                Members receive the quarterly Regulatory Digest by email.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/knowledge" className="btn-outline">
                  Reference library
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/membership" className="btn-navy">
                  Join the Forum
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Copy, Mail, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";


const interestOptions = [
  "Compliance",
  "Litigation",
  "Policy",
  "Cybersecurity",
  "Health data",
  "Financial services",
  "Artificial intelligence",
  "Training",
];

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().optional(),
  organisation: z.string().min(2, "Please enter your organisation or employer."),
  role: z.string().min(2, "Please enter your job title or role."),
  category: z.enum(["Individual professional", "Legal counsel", "Corporate representative", "Academic or student"], {
    errorMap: () => ({ message: "Select the category that best fits you." }),
  }),
  interests: z.array(z.string()).optional(),
  motivation: z.string().min(20, "Please write at least a couple of sentences."),
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm your consent to continue." }) }),
});

type FormValues = z.infer<typeof schema>;

function buildBody(values: FormValues): string {
  return [
    `Full name: ${values.fullName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "Not provided"}`,
    `Organisation / employer: ${values.organisation}`,
    `Job title / role: ${values.role}`,
    `Membership category: ${values.category}`,
    `Areas of interest: ${values.interests?.length ? values.interests.join(", ") : "Not specified"}`,
    "",
    "Interest in joining:",
    values.motivation,
    "",
    "---",
    "Submitted through the FDPPUG membership page.",
    "The applicant consents to FDPPUG processing these details for membership administration and Forum communications in accordance with the Data Protection and Privacy Act, Cap. 97.",
  ].join("\n");
}

export function MembershipForm() {
  const [prepared, setPrepared] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prepared) statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [prepared]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { interests: [] },
  });

  const onSubmit = (values: FormValues) => {
    const subject = `Membership application - ${values.fullName}`;
    const body = buildBody(values);
    setPrepared({ subject, body });
    setCopied(false);
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  const copy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(`To: ${site.email}\nSubject: ${prepared.subject}\n\n${prepared.body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (prepared) {
    return (
      <div ref={statusRef} className="scroll-mt-28 border border-line bg-white p-7 sm:p-9">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-navy">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-3xl text-ink">Your application email is ready.</h3>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Your email application should have opened, addressed to <strong className="font-semibold text-ink">{site.email}</strong>.
          Please review it and press send. This website does not store your information; the email is sent from your
          own email account.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(prepared.subject)}&body=${encodeURIComponent(prepared.body)}`}
            className="btn-navy"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open the email again
          </a>
          <button type="button" onClick={copy} className="btn-outline">
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Copied" : "Copy the application"}
          </button>
        </div>
        <p className="mt-6 text-[12px] leading-relaxed text-muted">
          If your email application did not open, copy the application and send it to{" "}
          <a href={`mailto:${site.email}`} className="underline decoration-line underline-offset-2 hover:text-ink">
            {site.email}
          </a>
          . The Secretariat reviews applications on a rolling basis.
        </p>
      </div>
    );
  }

  const fieldClass =
    "mt-2 w-full border border-line bg-white px-4 py-3 text-[14.5px] text-ink outline-none transition placeholder:text-muted/50 focus:border-ink/40 focus:ring-2 focus:ring-accent/30";
  const labelClass = "block text-[12px] text-muted";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="border border-line bg-white p-6 sm:p-9">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className={labelClass}>
            Full name <span className="text-accent-deep">*</span>
          </label>
          <input id="fullName" autoComplete="name" className={fieldClass} {...register("fullName")} aria-invalid={!!errors.fullName} />
          {errors.fullName ? <p className="mt-1.5 text-[12px] text-red-700">{errors.fullName.message}</p> : null}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email address <span className="text-accent-deep">*</span>
          </label>
          <input id="email" type="email" autoComplete="email" className={fieldClass} {...register("email")} aria-invalid={!!errors.email} />
          {errors.email ? <p className="mt-1.5 text-[12px] text-red-700">{errors.email.message}</p> : null}
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input id="phone" type="tel" autoComplete="tel" className={fieldClass} {...register("phone")} />
        </div>

        <div>
          <label htmlFor="organisation" className={labelClass}>
            Organisation / employer <span className="text-accent-deep">*</span>
          </label>
          <input id="organisation" autoComplete="organization" className={fieldClass} {...register("organisation")} aria-invalid={!!errors.organisation} />
          {errors.organisation ? <p className="mt-1.5 text-[12px] text-red-700">{errors.organisation.message}</p> : null}
        </div>

        <div>
          <label htmlFor="role" className={labelClass}>
            Job title / role <span className="text-accent-deep">*</span>
          </label>
          <input id="role" autoComplete="organization-title" className={fieldClass} {...register("role")} aria-invalid={!!errors.role} />
          {errors.role ? <p className="mt-1.5 text-[12px] text-red-700">{errors.role.message}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="category" className={labelClass}>
            Membership category <span className="text-accent-deep">*</span>
          </label>
          <select id="category" className={fieldClass} {...register("category")} aria-invalid={!!errors.category}>
            <option value="">Select a category</option>
            <option>Individual professional</option>
            <option>Legal counsel</option>
            <option>Corporate representative</option>
            <option>Academic or student</option>
          </select>
          {errors.category ? <p className="mt-1.5 text-[12px] text-red-700">{errors.category.message}</p> : null}
        </div>
      </div>

      <fieldset className="mt-7">
        <legend className={labelClass}>Areas of interest</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {interestOptions.map((interest) => (
            <label key={interest} className="flex cursor-pointer items-center gap-2 border border-line px-3 py-2 text-[12.5px] text-ink/75 transition hover:border-ink/30">
              <input type="checkbox" value={interest} className="h-3.5 w-3.5 accent-[#0A1F44]" {...register("interests")} />
              {interest}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-7">
        <label htmlFor="motivation" className={labelClass}>
          Interest in joining <span className="text-accent-deep">*</span>
        </label>
        <textarea
          id="motivation"
          rows={5}
          className={fieldClass}
          placeholder="Tell us briefly about your professional background and what you hope to contribute to, and gain from, the Forum."
          {...register("motivation")}
          aria-invalid={!!errors.motivation}
        />
        {errors.motivation ? <p className="mt-1.5 text-[12px] text-red-700">{errors.motivation.message}</p> : null}
      </div>

      <div className="mt-7 border-t border-line pt-6">
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3 text-[12.5px] leading-relaxed text-muted">
          <input id="consent" type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#0A1F44]" {...register("consent")} aria-invalid={!!errors.consent} />
          <span>
            I consent to FDPPUG processing the details I provide for membership administration and Forum
            communications, in accordance with the Data Protection and Privacy Act, Cap. 97 and the Forum&apos;s{" "}
            <Link to="/privacy" className="underline decoration-line underline-offset-2 hover:text-ink">
              privacy notice
            </Link>
            . <span className="text-accent-deep">*</span>
          </span>
        </label>
        {errors.consent ? <p className="mt-2 text-[12px] text-red-700">{errors.consent.message}</p> : null}
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[11.5px] leading-relaxed text-muted">
          No account is created and nothing is stored on this website. Submitting prepares an email in your own email
          application.
        </p>
        <button type="submit" className="btn-navy shrink-0" disabled={isSubmitting}>
          Prepare application
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
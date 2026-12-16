import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { site } from "@/data/site";
import { buildMailto } from "@/utils/format";

const sectors = [
  "Legal",
  "IT & Security",
  "Academia",
  "Public Service",
  "Civil Society",
  "Financial Services",
  "Health",
  "Telecoms",
  "Other",
];

const experienceOptions = ["Under 2 years", "2-5 years", "5-10 years", "10+ years"];

const wordCount = (value: string) => value.trim().split(/\s+/).filter(Boolean).length;

const emailIntro =
  "Hello FDPPUG Secretariat,\n\nPlease find my membership application below. I have attached the required documents.\n\n";

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (!navigator.clipboard?.writeText) return false;
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

const schema = z
  .object({
    tier: z.enum(["individual", "corporate"], { errorMap: () => ({ message: "Choose a membership tier." }) }),
    name: z.string().min(2, "Please enter the applicant or organisation name."),
    email: z.string().email("Enter a valid email address."),
    phone: z.string().min(7, "Please enter a phone number."),
    address: z.string().optional(),
    heard: z.string().min(1, "Please tell us how you heard about FDPPUG."),
    jobTitle: z.string().optional(),
    employer: z.string().optional(),
    individualSector: z.string().optional(),
    experience: z.string().optional(),
    motivation: z.string().optional(),
    companyProfile: z.string().optional(),
    repName: z.string().optional(),
    repTitle: z.string().optional(),
    repEmail: z.string().optional(),
    repPhone: z.string().optional(),
    staffSeats: z.string().optional(),
    corporateSector: z.string().optional(),
    confirmAccurate: z.literal(true, { errorMap: () => ({ message: "Please confirm the information is accurate." }) }),
    confirmCode: z.literal(true, { errorMap: () => ({ message: "Please confirm you agree to the Code of Conduct." }) }),
    consentPrivacy: z.literal(true, { errorMap: () => ({ message: "Please consent to the processing described in the Privacy Notice." }) }),
    consentComms: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.tier === "individual") {
      if (!data.jobTitle?.trim()) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["jobTitle"], message: "Please enter your job title." });
      if (!data.employer?.trim()) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["employer"], message: "Please enter your employer, or 'Independent'." });
      if (!data.individualSector) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["individualSector"], message: "Please choose your sector." });
      if (!data.experience) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["experience"], message: "Please choose your experience." });
      if (wordCount(data.motivation ?? "") < 150) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["motivation"], message: "Please write at least 150 words." });
      }
    }
    if (data.tier === "corporate") {
      if (!data.companyProfile?.trim()) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["companyProfile"], message: "Please give a short company profile." });
      if (!data.repName?.trim()) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["repName"], message: "Please name the nominated representative." });
      if (!data.repTitle?.trim()) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["repTitle"], message: "Please give the representative's job title." });
      if (!data.repEmail || !/^\S+@\S+\.\S+$/.test(data.repEmail)) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["repEmail"], message: "Enter a valid email for the representative." });
      }
      if (!data.repPhone?.trim()) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["repPhone"], message: "Please give the representative's phone number." });
      if (!data.staffSeats?.trim()) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["staffSeats"], message: "Please list the four staff members and their work emails." });
      if (!data.corporateSector) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["corporateSector"], message: "Please choose your sector." });
    }
  });

type FormValues = z.infer<typeof schema>;

function buildBody(values: FormValues): string {
  const tierName = values.tier === "individual" ? "Individual (UGX 200,000 per year)" : "Corporate (UGX 1,000,000 per year, four staff seats)";
  const lines = [
    "FDPPUG MEMBERSHIP APPLICATION",
    "",
    `Membership tier: ${tierName}`,
    "",
    "SECTION A - APPLICANT DETAILS",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Physical address: ${values.address || "Not provided"}`,
    `How they heard about FDPPUG: ${values.heard}`,
    "",
  ];

  if (values.tier === "individual") {
    lines.push(
      "SECTION B - INDIVIDUAL APPLICANT",
      `Job title: ${values.jobTitle}`,
      `Employer / organisation: ${values.employer}`,
      `Sector: ${values.individualSector}`,
      `Years of experience: ${values.experience}`,
      "",
      "Motivation statement:",
      values.motivation ?? "",
      "",
    );
  } else {
    lines.push(
      "SECTION C - CORPORATE APPLICANT",
      `Company profile: ${values.companyProfile}`,
      `Sector: ${values.corporateSector}`,
      `Nominated representative: ${values.repName}`,
      `Representative job title: ${values.repTitle}`,
      `Representative email: ${values.repEmail}`,
      `Representative phone: ${values.repPhone}`,
      "",
      "Staff seats:",
      values.staffSeats ?? "",
      "",
    );
  }

  lines.push(
    "DOCUMENTS TO ATTACH",
    values.tier === "individual"
      ? "- CV (PDF or Word)\n- Certificates of data protection training or accreditations, if any"
      : "- Company profile\n- Board or management resolution permitting the application",
    "",
    "DECLARATIONS",
    "- I confirm the information provided is accurate.",
    "- I have read and agree to the FDPPUG Code of Conduct.",
    "- I consent to FDPPUG processing my personal data as described in the Privacy Notice.",
    `- Communications consent: ${values.consentComms ? "Yes, send events, training and the quarterly Regulatory Digest" : "No"}`,
    "",
    "Submitted through the FDPPUG membership page. The applicant understands that this website does not store the application; it is sent from their own email account.",
  );

  return lines.join("\n");
}

interface MembershipFormProps {
  defaultTier?: "individual" | "corporate";
}

export function MembershipForm({ defaultTier = "individual" }: MembershipFormProps) {
  const [prepared, setPrepared] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { tier: defaultTier, consentComms: true },
  });

  const tier = watch("tier");
  const motivation = watch("motivation") ?? "";

  useEffect(() => {
    if (prepared) statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [prepared]);

  const onSubmit = (values: FormValues) => {
    const subject = `Membership application - ${values.tier === "individual" ? "Individual" : "Corporate"} - ${values.name}`;
    const body = buildBody(values);
    setPrepared({ subject, body });
    setCopied(false);
    setCopyFailed(false);
    void writeClipboard(body).then((ok) => {
      setCopied(ok);
      setCopyFailed(!ok);
    });
    window.location.href = buildMailto({ to: site.email, subject, body: emailIntro });
  };

  const copy = async () => {
    if (!prepared) return;
    const ok = await writeClipboard(prepared.body);
    setCopied(ok);
    setCopyFailed(!ok);
  };

  const field =
    "mt-1.5 w-full border border-line bg-white px-3.5 py-2.5 text-[14px] text-ink outline-none transition placeholder:text-muted/50 focus:border-brand focus:ring-2 focus:ring-accent";
  const label = "block text-[12.5px] font-medium text-ink";
  const error = "mt-1.5 text-[12px] text-red-700";
  const groupTitle = "text-[16px] font-medium text-ink";

  if (prepared) {
    return (
      <div ref={statusRef} className="scroll-mt-28 border border-line bg-white p-6 sm:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft text-brand">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-[26px] text-ink">Your application is ready to send.</h3>
        <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-muted">
          A short email to <strong className="font-semibold text-ink">{site.email}</strong> has been prepared. Paste
          your application into the message body, attach the documents listed in the application, review the email and
          press send. Nothing is stored on this website.
        </p>
        {copyFailed ? (
          <p className="mt-3 text-[13px] leading-relaxed text-red-700">
            Your browser did not allow automatic copying. Open the application text below and copy it manually.
          </p>
        ) : (
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            {copied
              ? "The full application has been copied to your clipboard."
              : "Copying the full application to your clipboard..."}
          </p>
        )}
        <div className="mt-5 rounded-sm bg-mist p-4 text-[13px] leading-relaxed text-muted">
          <p className="font-medium text-ink">Next steps</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5">
            <li>Paste the application into the email and attach your documents.</li>
            <li>Send the email. The Membership Director reviews applications within five business days.</li>
            <li>Once approved, you receive payment instructions for the annual fee.</li>
            <li>On receipt of payment, your membership certificate is issued and you are added to the member channel.</li>
          </ol>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={buildMailto({ to: site.email, subject: prepared.subject, body: emailIntro })}
            className="btn-navy"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open the email again
          </a>
          <button type="button" onClick={copy} className="btn-outline">
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Application copied" : "Copy the application"}
          </button>
        </div>
        <details className="mt-5 border border-line bg-white p-4">
          <summary className="cursor-pointer text-[13px] font-medium text-ink">View the application text</summary>
          <textarea
            readOnly
            value={prepared.body}
            rows={10}
            aria-label="Membership application text"
            className="mt-3 w-full resize-y border border-line bg-mist p-3 text-[12.5px] leading-relaxed text-ink"
            onFocus={(event) => event.currentTarget.select()}
          />
        </details>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="border border-line bg-white p-5 sm:p-8">
      <fieldset>
        <legend className={groupTitle}>Membership tier</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            { id: "individual", title: "Individual", fee: "UGX 200,000 per year" },
            { id: "corporate", title: "Corporate", fee: "UGX 1,000,000 per year, four staff seats" },
          ].map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-start gap-3 border border-line p-4 transition hover:border-brand/50 has-[:checked]:border-brand has-[:checked]:bg-accent-soft"
            >
              <input type="radio" value={option.id} className="mt-0.5 h-4 w-4 accent-[#0f609f]" {...register("tier")} />
              <span>
                <span className="block text-[14px] font-medium text-ink">{option.title}</span>
                <span className="mt-0.5 block text-[12px] leading-relaxed text-muted">{option.fee}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 border-t border-line pt-6">
        <h3 className={groupTitle}>Applicant details</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="m-name" className={label}>
              {tier === "individual" ? "Full name" : "Organisation name"} <span className="text-brand">*</span>
            </label>
            <input id="m-name" autoComplete="name" className={field} {...register("name")} aria-invalid={!!errors.name} />
            {errors.name ? <p className={error}>{errors.name.message}</p> : null}
          </div>
          <div>
            <label htmlFor="m-email" className={label}>Email address <span className="text-brand">*</span></label>
            <input id="m-email" type="email" autoComplete="email" className={field} {...register("email")} aria-invalid={!!errors.email} />
            {errors.email ? <p className={error}>{errors.email.message}</p> : null}
          </div>
          <div>
            <label htmlFor="m-phone" className={label}>Phone number <span className="text-brand">*</span></label>
            <input id="m-phone" type="tel" autoComplete="tel" className={field} {...register("phone")} aria-invalid={!!errors.phone} />
            {errors.phone ? <p className={error}>{errors.phone.message}</p> : null}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="m-address" className={label}>Physical address</label>
            <input id="m-address" autoComplete="street-address" className={field} {...register("address")} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="m-heard" className={label}>How did you hear about FDPPUG? <span className="text-brand">*</span></label>
            <select id="m-heard" className={field} {...register("heard")} aria-invalid={!!errors.heard} defaultValue="">
              <option value="" disabled>Select one</option>
              <option>LinkedIn</option>
              <option>X</option>
              <option>Colleague</option>
              <option>Event</option>
              <option>Regulator</option>
              <option>Other</option>
            </select>
            {errors.heard ? <p className={error}>{errors.heard.message}</p> : null}
          </div>
        </div>
      </div>

      {tier === "individual" ? (
        <div className="mt-8 border-t border-line pt-6">
          <h3 className={groupTitle}>Individual applicants</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="m-job" className={label}>Job title <span className="text-brand">*</span></label>
              <input id="m-job" autoComplete="organization-title" className={field} {...register("jobTitle")} aria-invalid={!!errors.jobTitle} />
              {errors.jobTitle ? <p className={error}>{errors.jobTitle.message}</p> : null}
            </div>
            <div>
              <label htmlFor="m-employer" className={label}>Employer or organisation <span className="text-brand">*</span></label>
              <input id="m-employer" autoComplete="organization" className={field} placeholder="Independent, if self-employed" {...register("employer")} aria-invalid={!!errors.employer} />
              {errors.employer ? <p className={error}>{errors.employer.message}</p> : null}
            </div>
            <div>
              <label htmlFor="m-sector" className={label}>Sector <span className="text-brand">*</span></label>
              <select id="m-sector" className={field} {...register("individualSector")} aria-invalid={!!errors.individualSector} defaultValue="">
                <option value="" disabled>Select a sector</option>
                {sectors.map((sector) => <option key={sector}>{sector}</option>)}
              </select>
              {errors.individualSector ? <p className={error}>{errors.individualSector.message}</p> : null}
            </div>
            <div>
              <label htmlFor="m-experience" className={label}>Years in data protection <span className="text-brand">*</span></label>
              <select id="m-experience" className={field} {...register("experience")} aria-invalid={!!errors.experience} defaultValue="">
                <option value="" disabled>Select experience</option>
                {experienceOptions.map((option) => <option key={option}>{option}</option>)}
              </select>
              {errors.experience ? <p className={error}>{errors.experience.message}</p> : null}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="m-motivation" className={label}>Motivation statement <span className="text-brand">*</span></label>
              <textarea
                id="m-motivation"
                rows={7}
                className={field}
                placeholder="Tell us in 150-250 words why you wish to join FDPPUG and what you hope to contribute."
                {...register("motivation")}
                aria-invalid={!!errors.motivation}
              />
              <div className="mt-1.5 flex items-center justify-between gap-4">
                {errors.motivation ? <p className="text-[12px] text-red-700">{errors.motivation.message}</p> : <span />}
                <p className="text-[11.5px] text-muted">{wordCount(motivation)} words</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-8 border-t border-line pt-6">
          <h3 className={groupTitle}>Corporate applicants</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="m-profile" className={label}>Short company profile <span className="text-brand">*</span></label>
              <textarea id="m-profile" rows={4} className={field} placeholder="What the organisation does, its sector and its data protection function." {...register("companyProfile")} aria-invalid={!!errors.companyProfile} />
              {errors.companyProfile ? <p className={error}>{errors.companyProfile.message}</p> : null}
            </div>
            <div>
              <label htmlFor="m-corporate-sector" className={label}>Sector <span className="text-brand">*</span></label>
              <select id="m-corporate-sector" className={field} {...register("corporateSector")} aria-invalid={!!errors.corporateSector} defaultValue="">
                <option value="" disabled>Select a sector</option>
                {sectors.map((sector) => <option key={sector}>{sector}</option>)}
              </select>
              {errors.corporateSector ? <p className={error}>{errors.corporateSector.message}</p> : null}
            </div>
            <div>
              <label htmlFor="m-rep-name" className={label}>Nominated representative <span className="text-brand">*</span></label>
              <input id="m-rep-name" className={field} {...register("repName")} aria-invalid={!!errors.repName} />
              {errors.repName ? <p className={error}>{errors.repName.message}</p> : null}
            </div>
            <div>
              <label htmlFor="m-rep-title" className={label}>Representative's job title <span className="text-brand">*</span></label>
              <input id="m-rep-title" className={field} {...register("repTitle")} aria-invalid={!!errors.repTitle} />
              {errors.repTitle ? <p className={error}>{errors.repTitle.message}</p> : null}
            </div>
            <div>
              <label htmlFor="m-rep-email" className={label}>Representative's email <span className="text-brand">*</span></label>
              <input id="m-rep-email" type="email" className={field} {...register("repEmail")} aria-invalid={!!errors.repEmail} />
              {errors.repEmail ? <p className={error}>{errors.repEmail.message}</p> : null}
            </div>
            <div>
              <label htmlFor="m-rep-phone" className={label}>Representative's phone <span className="text-brand">*</span></label>
              <input id="m-rep-phone" type="tel" className={field} {...register("repPhone")} aria-invalid={!!errors.repPhone} />
              {errors.repPhone ? <p className={error}>{errors.repPhone.message}</p> : null}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="m-seats" className={label}>The four staff seats <span className="text-brand">*</span></label>
              <textarea id="m-seats" rows={4} className={field} placeholder="Name and work email for each of the four staff members." {...register("staffSeats")} aria-invalid={!!errors.staffSeats} />
              {errors.staffSeats ? <p className={error}>{errors.staffSeats.message}</p> : null}
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 border-t border-line pt-6">
        <h3 className={groupTitle}>Documents</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          This website cannot receive file uploads. The email prepared below includes a checklist: attach the documents
          to that email before sending.
        </p>
        <ul className="mt-3 space-y-1.5 text-[13px] text-ink/80">
          {(tier === "individual"
            ? ["CV (PDF or Word)", "Certificates of data protection training or accreditations, if any"]
            : ["Company profile", "Board or management resolution permitting the application"]
          ).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 border-t border-line pt-6">
        <h3 className={groupTitle}>Declarations and consent</h3>
        <div className="mt-4 space-y-3">
          <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-muted">
            <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#0f609f]" {...register("confirmAccurate")} />
            <span>I confirm the information provided is accurate. <span className="text-brand">*</span></span>
          </label>
          {errors.confirmAccurate ? <p className={error}>{errors.confirmAccurate.message}</p> : null}
          <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-muted">
            <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#0f609f]" {...register("confirmCode")} />
            <span>
              I have read and agree to the FDPPUG{" "}
              <Link to="/about#code" className="text-brand underline decoration-line underline-offset-2 hover:decoration-brand">Code of Conduct</Link>. <span className="text-brand">*</span>
            </span>
          </label>
          {errors.confirmCode ? <p className={error}>{errors.confirmCode.message}</p> : null}
          <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-muted">
            <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#0f609f]" {...register("consentPrivacy")} />
            <span>
              I consent to FDPPUG processing my personal data as described in the{" "}
              <Link to="/privacy" className="text-brand underline decoration-line underline-offset-2 hover:decoration-brand">Privacy Notice</Link>. <span className="text-brand">*</span>
            </span>
          </label>
          {errors.consentPrivacy ? <p className={error}>{errors.consentPrivacy.message}</p> : null}
          <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-muted">
            <input type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-[#0f609f]" {...register("consentComms")} />
            <span>I consent to receive communications from FDPPUG about events, trainings and the quarterly Regulatory Digest.</span>
          </label>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[11.5px] leading-relaxed text-muted">
          Nothing is stored on this website. Submitting copies your application and opens a short email in your own
          email application. Paste it into the message and attach your documents.
        </p>
        <button type="submit" className="btn-navy shrink-0">
          Prepare application email
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

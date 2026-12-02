import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { site } from "@/data/site";


const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Enter a valid email address."),
  organisation: z.string().optional(),
  topic: z.enum(["General enquiry", "Membership", "Events and training", "Media", "Partnership"], {
    errorMap: () => ({ message: "Please choose a topic." }),
  }),
  message: z.string().min(20, "Please write a little more so we can route your enquiry."),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [prepared, setPrepared] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prepared) statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [prepared]);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (values: FormValues) => {
    const subject = `${values.topic} - ${values.name}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Organisation: ${values.organisation || "Not provided"}`,
      "",
      values.message,
      "",
      "---",
      "Sent through the FDPPUG contact page.",
    ].join("\n");
    setPrepared({ subject, body });
    setCopied(false);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
      <div ref={statusRef} className="scroll-mt-28 border border-line bg-white p-7 sm:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-navy">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl text-ink">Your message is ready to send.</h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
          Your email application should have opened, addressed to {site.email}. Review the message and press send.
          Nothing was stored on this website.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}?subject=${encodeURIComponent(prepared.subject)}&body=${encodeURIComponent(prepared.body)}`} className="btn-navy">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Open again
          </a>
          <button type="button" onClick={copy} className="btn-outline">
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Copied" : "Copy message"}
          </button>
        </div>
      </div>
    );
  }

  const fieldClass =
    "mt-2 w-full border border-line bg-white px-4 py-3 text-[14.5px] text-ink outline-none transition placeholder:text-muted/50 focus:border-ink/40 focus:ring-2 focus:ring-accent/30";
  const labelClass = "block text-[12px] text-muted";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={labelClass}>Name <span className="text-accent-deep">*</span></label>
          <input id="c-name" autoComplete="name" className={fieldClass} {...register("name")} aria-invalid={!!errors.name} />
          {errors.name ? <p className="mt-1.5 text-[12px] text-red-700">{errors.name.message}</p> : null}
        </div>
        <div>
          <label htmlFor="c-email" className={labelClass}>Email <span className="text-accent-deep">*</span></label>
          <input id="c-email" type="email" autoComplete="email" className={fieldClass} {...register("email")} aria-invalid={!!errors.email} />
          {errors.email ? <p className="mt-1.5 text-[12px] text-red-700">{errors.email.message}</p> : null}
        </div>
        <div>
          <label htmlFor="c-org" className={labelClass}>Organisation</label>
          <input id="c-org" autoComplete="organization" className={fieldClass} {...register("organisation")} />
        </div>
        <div>
          <label htmlFor="c-topic" className={labelClass}>Topic <span className="text-accent-deep">*</span></label>
          <select id="c-topic" className={fieldClass} {...register("topic")} aria-invalid={!!errors.topic}>
            <option value="">Select a topic</option>
            <option>General enquiry</option>
            <option>Membership</option>
            <option>Events and training</option>
            <option>Media</option>
            <option>Partnership</option>
          </select>
          {errors.topic ? <p className="mt-1.5 text-[12px] text-red-700">{errors.topic.message}</p> : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="c-message" className={labelClass}>Message <span className="text-accent-deep">*</span></label>
        <textarea id="c-message" rows={5} className={fieldClass} {...register("message")} aria-invalid={!!errors.message} />
        {errors.message ? <p className="mt-1.5 text-[12px] text-red-700">{errors.message.message}</p> : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] leading-relaxed text-muted">
          This form prepares an email in your own email application. Nothing is stored here.
        </p>
        <button type="submit" className="btn-navy shrink-0">
          Prepare message
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
export const EVENT_TIME_ZONE = "Africa/Kampala";

export function parseEventDate(date: string): Date {
  return new Date(`${date}T09:00:00+03:00`);
}

export function isPastEvent(date: string, now: Date = new Date()): boolean {
  const end = new Date(`${date}T23:59:59+03:00`);
  return end.getTime() < now.getTime();
}

export function formatDateLong(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: EVENT_TIME_ZONE,
  }).format(parseEventDate(date));
}

export function formatDateShort(date: string): { day: string; month: string; year: string } {
  const d = parseEventDate(date);
  const parts = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: EVENT_TIME_ZONE,
  }).formatToParts(d);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: get("day"), month: get("month").toUpperCase(), year: get("year") };
}

export function buildMailto(input: {
  to: string;
  subject: string;
  body?: string;
}): string {
  const params = new URLSearchParams();
  params.set("subject", input.subject);
  if (input.body) params.set("body", input.body);
  return `mailto:${input.to}?${params.toString().replace(/\+/g, "%20")}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
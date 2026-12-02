import { partners } from "@/data/site";

const sets = Array.from({ length: 4 }, () => partners).flat();

export function PartnerStrip() {
  return (
    <section className="overflow-hidden border-b border-line bg-mist py-7" aria-label="Partners and collaborators">
      <div className="container-page">
        <p className="text-[12px] font-medium uppercase tracking-label text-muted">Partners and collaborators</p>
      </div>
      <div className="relative mt-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_5%,black_95%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {sets.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="mr-4 flex h-[70px] w-[168px] shrink-0 items-center justify-center rounded-sm border border-line bg-white px-4"
              aria-hidden={i >= partners.length}
              title={partner.name}
            >
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.logoAlt ?? `${partner.name} logo`}
                  className="max-h-14 w-auto max-w-[136px] object-contain"
                />
              ) : (
                <span className="font-display text-[17px] text-ink">{partner.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}




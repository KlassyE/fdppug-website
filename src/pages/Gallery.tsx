import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Seo } from "@/components/seo/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { gallery, galleryEvents } from "@/data/gallery";
import { cn } from "@/utils/cn";
import type { GalleryPhoto } from "@/types";

type EventFilter = (typeof galleryEvents)[number];

export function Gallery() {
  const [filter, setFilter] = useState<EventFilter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const photos = useMemo(
    () => (filter === "All" ? gallery : gallery.filter((photo) => photo.event === filter)),
    [filter]
  );

  const active: GalleryPhoto | null = activeIndex === null ? null : photos[activeIndex] ?? null;

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current + 1) % photos.length));
  }, [photos.length]);
  const previous = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current - 1 + photos.length) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, next, previous]);

  return (
    <>
      <Seo
        title="Gallery - FDPPUG"
        description="Photographs from FDPPUG dialogues, the courtesy visit to the Personal Data Protection Office and the Big Tech Accountability Summit."
        path="/gallery"
        image="/assets/gallery/makerere-group.webp"
      />
      <PageHero
        eyebrow="Gallery"
        title="The work, in pictures."
        intro="Photographs from the Forum's dialogues, regulator engagement and the convenings our members have taken part in."
        trail="Gallery"
        image="/assets/gallery/pdpo-visit.webp"
        imageAlt="The FDPPUG delegation with the Personal Data Protection Office."
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photographs by event">
              {galleryEvents.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setFilter(option);
                    setActiveIndex(null);
                  }}
                  aria-pressed={filter === option}
                  className={cn(
                    "border px-3.5 py-1.5 text-[12.5px] transition",
                    filter === option
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-muted hover:border-brand/50 hover:text-ink"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="text-[12.5px] text-muted">
              {photos.length} {photos.length === 1 ? "photograph" : "photographs"}
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, index) => (
              <Reveal key={photo.id} delay={0.03 * index}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group block w-full text-left"
                  aria-label={`Open photograph: ${photo.caption}`}
                >
                  <div className="overflow-hidden bg-mist">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width="900"
                      height="600"
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition duration-700 ease-editorial group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="border-b border-line pb-4 pt-3">
                    <p className="text-[11.5px] text-accent-deep">{photo.event} | {photo.date}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink">{photo.caption}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {active ? (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          onClick={close}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white">
            <p className="text-[12.5px] text-white/70">
              {activeIndex !== null ? activeIndex + 1 : 0} / {photos.length}
            </p>
            <button
              type="button"
              onClick={close}
              className="flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-[12.5px] text-white transition hover:bg-white hover:text-ink"
              aria-label="Close photograph viewer"
            >
              Close
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={previous}
              aria-label="Previous photograph"
              className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-ink sm:left-5"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <figure className="max-h-full max-w-6xl">
              <img src={active.src} alt={active.alt} className="max-h-[70vh] w-auto object-contain" />
              <figcaption className="mx-auto mt-4 max-w-3xl text-center">
                <p className="text-[13.5px] leading-relaxed text-white/90">{active.caption}</p>
                <p className="mt-1.5 text-[12px] text-white/60">{active.event} | {active.date}</p>
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={next}
              aria-label="Next photograph"
              className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition hover:bg-white hover:text-ink sm:right-5"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

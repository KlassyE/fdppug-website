import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gallery } from "@/data/gallery";

const chosen = ["makerere-group", "pdpo-visit", "bta-trio"];

export function PhotoStrip() {
  return (
    <section className="bg-mist py-14 md:py-16">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">From our events</p>
            <h2 className="mt-3 font-display text-[26px] leading-tight text-ink sm:text-[30px]">
              The work, in pictures.
            </h2>
          </div>
          <Link to="/gallery" className="link-underline text-[13px] font-medium">
            View the gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {chosen.map((id) => {
            const photo = gallery.find((item) => item.id === id);
            if (!photo) return null;
            return (
              <Link key={id} to="/gallery" className="group relative block overflow-hidden bg-brand">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width="900"
                  height="600"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-700 ease-editorial group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-4 pb-4 pt-12 text-[12.5px] leading-snug text-white">
                  {photo.event}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

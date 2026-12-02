import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";

const slides = [
  {
    title: "A community of data protection practitioners in Uganda",
    text: "Enhancing expertise, fostering continuous professional development, knowledge and opportunity sharing, research and best practices in data privacy.",
    cta: "Join the Community",
    href: "/membership",
    image: "/assets/hero/community.webp",
    alt: "Participants standing together in front of FDPPUG and partner banners at Makerere University.",
  },
  {
    title: "Promoting awareness & advocacy",
    text: "Championing the development and enforcement of robust privacy and data protection laws and policies in Uganda while advocating for individual rights to privacy and data security.",
    cta: "See Our Advocacy Work",
    href: "/about#objectives",
    image: "/assets/hero/advocacy.webp",
    alt: "Ivan Ojakol speaking into a microphone at a data protection event in Kampala.",
  },
  {
    title: "Engaging in policy development",
    text: "Collaborating with regulators, stakeholders and policymakers to influence legislation, share policies and significantly contribute to a better data protection framework, privacy practices and a safer digital ecosystem in Uganda.",
    cta: "Read Our Policy Submissions",
    href: "/publications",
    image: "/assets/hero/policy.webp",
    alt: "Speakers on stage at the Big Tech Accountability Summit in Kampala.",
  },
  {
    title: "Facilitating networking and collaboration",
    text: "Creating a vibrant community of practitioners in Uganda dedicated to data privacy, fostering partnerships, mentorship and collective efforts to address emerging challenges in data protection.",
    cta: "Explore Membership Benefits",
    href: "/membership#benefits",
    image: "/assets/hero/networking.webp",
    alt: "Three speakers standing together at the Big Tech Accountability Summit.",
  },
];

const DURATION = 7000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const go = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), DURATION);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const active = slides[index];

  return (
    <section
      className="relative isolate overflow-hidden bg-brand text-white"
      aria-roledescription="carousel"
      aria-label="Forum for Data Protection Practitioners Uganda"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const delta = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
        if (Math.abs(delta) > 48) go(index + (delta < 0 ? 1 : -1));
        touchStart.current = null;
      }}
    >
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, i) => (
          <img
            key={slide.image}
            src={slide.image}
            alt=""
            width="2200"
            height="1468"
            loading={i === 0 ? "eager" : "lazy"}
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-editorial",
              i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            )}
          />
        ))}
        <div className="absolute inset-0 hero-gradient-mobile md:hero-gradient" />
      </div>

      <div className="container-page relative flex min-h-[640px] flex-col justify-end pb-24 pt-28 sm:min-h-[660px] md:min-h-[700px] md:justify-center md:pb-28">
        <p className="text-[13px] font-medium text-white/80">Forum for Data Protection Practitioners Uganda</p>

        <div key={index} className="max-w-3xl animate-fade-up">
          <h1
            className="mt-5 font-display font-medium text-white"
            style={{ fontSize: "clamp(2.5rem, 5.6vw, 4.6rem)", lineHeight: 1.03, letterSpacing: "-0.022em" }}
          >
            {active.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[16.5px] leading-[1.7] text-white/85 sm:text-[17.5px]">{active.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={active.href} className="btn-accent">
              {active.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-6 border-t border-white/25 pt-5 md:mt-16">
          <div className="flex items-center gap-2" role="group" aria-label="Choose a slide">
            {slides.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${slide.title}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === index ? "w-10 bg-white" : "w-4 bg-white/40 hover:bg-white/70"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


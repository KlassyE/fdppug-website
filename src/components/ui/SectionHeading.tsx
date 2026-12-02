import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const light = tone === "light";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
        <span className={cn("h-px w-8", light ? "bg-accent" : "bg-accent/70")} aria-hidden="true" />
        <span className={cn("eyebrow", !light && "text-white/60")}>{eyebrow}</span>
      </div>
      <h2
        className={cn(
          "display-sm mt-5",
          !light && "text-white",
          align === "center" && "mx-auto"
        )}
      >
        {title}
      </h2>
      {intro ? (
        <div className={cn("prose-editorial mt-5 max-w-2xl text-[16.5px]", !light && "text-white/70", align === "center" && "mx-auto")}>
          {intro}
        </div>
      ) : null}
    </div>
  );
}
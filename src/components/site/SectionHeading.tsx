import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, intro, light = false, center = false, as = "h2" }: {
  eyebrow: string; title: string; intro?: string; light?: boolean; center?: boolean; as?: "h1" | "h2";
}) {
  const H = as;
  return (
    <Reveal className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <p className={cn("eyebrow flex items-center gap-3", light ? "text-gold" : "text-primary", center && "justify-center")}>
        <span className="h-px w-8 bg-current" />{eyebrow}
      </p>
      <H className={cn("mt-5 text-3xl font-bold uppercase leading-[1.05] md:text-5xl", light ? "text-ink-foreground" : "text-foreground")}>{title}</H>
      {intro && <p className={cn("mt-5 text-base leading-relaxed md:text-lg", light ? "text-ink-muted" : "text-muted-foreground")}>{intro}</p>}
    </Reveal>
  );
}

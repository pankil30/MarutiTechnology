import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type Props = {
  label?: string;
  title: React.ReactNode;
  /** id for the heading, so a section can use aria-labelledby */
  id?: string;
  /** Part of a string title to show in the animated blue gradient */
  highlight?: string;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
};

const TITLE = "text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.15]";

export function SectionHeading({ label, title, id, highlight, description, align = "center", className, as: Tag = "h2" }: Props) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {label && (
        <Reveal y={12}>
          <p
            className={cn(
              "mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary",
              align === "center" && "justify-center",
            )}
          >
            <span className="h-px w-6 bg-primary/40" aria-hidden="true" />
            {label}
            <span className="h-px w-6 bg-primary/40" aria-hidden="true" />
          </p>
        </Reveal>
      )}
      {typeof title === "string" ? (
        <TextReveal as={Tag} id={id} text={title} highlight={highlight} className={TITLE} />
      ) : (
        <Reveal>
          <Tag id={id} className={TITLE}>
            {title}
          </Tag>
        </Reveal>
      )}
      {description && (
        <Reveal delay={0.15} y={16}>
          <p className="mt-4 text-pretty text-base leading-relaxed sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}

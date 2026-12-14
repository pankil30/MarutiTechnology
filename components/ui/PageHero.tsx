import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { TextReveal } from "@/components/motion/TextReveal";
import { Reveal } from "@/components/ui/Reveal";

type PageHeroProps = {
  label: string;
  title: string;
  /** Part of the title shown in the animated blue gradient */
  highlight?: string;
  description?: React.ReactNode;
  /** Current page name for the breadcrumb */
  breadcrumb: string;
  children?: React.ReactNode;
};

/** Light rounded banner at the top of inner pages, with breadcrumb, label, animated H1 and intro text. */
export function PageHero({ label, title, highlight, description, breadcrumb, children }: PageHeroProps) {
  return (
    <div className="px-3 pt-6 sm:px-4 sm:pt-8">
      <section className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-surface px-6 py-14 text-center sm:py-20">
        {/* drifting colour blobs and dot grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-72 w-72 animate-blob rounded-full bg-primary/10 blur-3xl" />
          <div
            className="absolute -bottom-28 -right-20 h-80 w-80 animate-blob rounded-full bg-sky-300/20 blur-3xl"
            style={{ animationDelay: "-6s" }}
          />
          <div
            className="absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
            style={{ backgroundImage: "radial-gradient(rgba(26,115,232,0.16) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
          />
        </div>

        <div className="relative">
          <Reveal y={10}>
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-1.5 text-sm">
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <ChevronRight className="h-4 w-4 text-gray-400" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-heading">
                {breadcrumb}
              </span>
            </nav>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">{label}</p>
          </Reveal>
          <TextReveal
            as="h1"
            immediate
            delay={0.15}
            text={title}
            highlight={highlight}
            className="mx-auto max-w-3xl text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[56px]"
          />
          {description && (
            <Reveal delay={0.45} y={16}>
              <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed">{description}</p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.6} y={16}>
              <div className="mt-8">{children}</div>
            </Reveal>
          )}
        </div>
      </section>
    </div>
  );
}

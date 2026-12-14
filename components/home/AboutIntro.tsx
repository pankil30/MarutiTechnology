import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { TextReveal } from "@/components/motion/TextReveal";
import { Tilt } from "@/components/motion/Tilt";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

const points = [
  "We build, own and grow every app we publish",
  "One in-house team for design, development, testing and growth",
  "Products shaped by feedback from millions of users",
];

export function AboutIntro() {
  return (
    <section className="section bg-surface" aria-labelledby="about-intro">
      <div className="container grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Who We Are</p>
          <TextReveal
            id="about-intro"
            text={`We are ${site.name}`}
            highlight={site.name}
            className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.15]"
          />
          <p className="mt-5 text-base leading-relaxed sm:text-lg">
            We are a young, product-focused company. Instead of building for clients, our in-house team designs,
            develops and grows its own mobile apps for Android and iOS: useful everyday tools that people around the
            world rely on.
          </p>
          <Link
            href="/about"
            className="group mt-7 inline-flex items-center gap-2 py-2 font-semibold text-primary transition-all hover:gap-3"
          >
            Learn more about us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Reveal delay={0.1} y={40}>
          <Tilt max={5}>
          <div className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-card sm:p-10">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-40 w-40 animate-spin-slow rounded-full border-[14px] border-dashed border-primary/10" />
            <p className="relative text-3xl font-bold text-primary">
              Since {site.officeSince.month} {site.officeSince.year}
            </p>
            <p className="mt-1">
              Our office in {site.contact.address.city}, {site.contact.address.state}
            </p>
            <Stagger as="ul" gap={0.15} className="mt-8 space-y-4 border-t border-gray-100 pt-8">
              {points.map((p) => (
                <StaggerItem as="li" key={p} className="group/pt flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary transition duration-300 group-hover/pt:scale-110 group-hover/pt:bg-primary group-hover/pt:text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-heading">{p}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}

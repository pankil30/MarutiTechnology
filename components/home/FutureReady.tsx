import { BadgeCheck, Lightbulb, Sprout } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { TextReveal } from "@/components/motion/TextReveal";
import { VisionVisual } from "@/components/home/VisionVisual";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    icon: Lightbulb,
    title: "From idea to long-term vision",
    text: "Every app starts with a real everyday problem and grows with a clear roadmap for years, not weeks.",
  },
  {
    icon: BadgeCheck,
    title: "Quality in every release",
    text: "Careful design, real-device testing and performance checks before anything reaches our users.",
  },
  {
    icon: Sprout,
    title: "Responsible growth",
    text: "We grow by earning trust: respecting privacy, keeping apps lightweight and listening to feedback.",
  },
];

export function FutureReady() {
  return (
    <section className="section" aria-labelledby="future-ready">
      <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Our Vision</p>
          <TextReveal
            id="future-ready"
            text="Future-ready, Always Evolving"
            highlight="Always Evolving"
            className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.15]"
          />
          <p className="mt-5 text-base leading-relaxed sm:text-lg">
            Technology moves fast, and so do we. We keep improving our products with every update so they stay
            useful, modern and reliable for the people who depend on them.
          </p>
          <Stagger as="ul" gap={0.15} className="mt-9 space-y-6">
            {pillars.map((p) => (
              <StaggerItem as="li" key={p.title} className="group flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_8px_20px_-6px_rgba(26,115,232,0.6)]">
                  <p.icon className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-semibold text-heading">{p.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed">{p.text}</span>
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>

        <VisionVisual />
      </div>
    </section>
  );
}

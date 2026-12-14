import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Carousel } from "@/components/ui/Carousel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export function WhatWeDo() {
  return (
    <section className="section" aria-label="What we do">
      <div className="container">
        <SectionHeading
          label="What We Do"
          title="Smart, scalable work behind every product"
          highlight="every product"
          description="Every app we publish is designed, built, tested and grown by our own in-house team."
        />
        <Reveal className="mt-12">
          <Carousel label="What we do">
            {services.map((s) => (
              <article key={s.id} className="card group relative flex w-full flex-col overflow-hidden p-7">
                <span aria-hidden="true" className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary-50 transition-transform duration-500 group-hover:scale-[2.6]" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-white shadow-[0_8px_20px_-6px_rgba(26,115,232,0.6)] transition duration-500 group-hover:-rotate-[8deg] group-hover:scale-110">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="relative mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="relative mt-3 line-clamp-2 text-[15px] leading-relaxed">{s.description}</p>
                <Link
                  href="/about#what-we-do"
                  className="relative mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary transition-all hover:gap-3"
                >
                  Explore <ArrowRight className="h-4 w-4" />
                  <span className="sr-only">{s.title}</span>
                </Link>
              </article>
            ))}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}

import { Quote } from "lucide-react";
import { Carousel } from "@/components/ui/Carousel";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { reviews } from "@/data/reviews";

export function Testimonials() {
  return (
    <section className="section bg-surface" aria-label="Testimonials">
      <div className="container">
        <SectionHeading label="Testimonials" title="What users say about our apps" highlight="our apps" />
        <Reveal className="mt-12">
          <Carousel label="Testimonials" interval={5000}>
            {reviews.map((r) => (
              <figure key={r.name} className="card group relative flex w-full flex-col overflow-hidden p-7">
                <Quote
                  aria-hidden="true"
                  className="absolute right-6 top-6 h-10 w-10 text-primary/10 transition duration-500 group-hover:-rotate-12 group-hover:scale-125 group-hover:text-primary/25"
                />
                <figcaption className="flex items-center gap-4">
                  <SafeImage
                    src={r.photo}
                    alt={r.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-transparent transition duration-300 group-hover:ring-primary/40"
                    fallbackClassName="rounded-full"
                  />
                  <span>
                    <span className="block font-semibold text-heading">{r.name}</span>
                    <span className="block text-sm">{r.location}</span>
                  </span>
                </figcaption>
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed">“{r.text}”</blockquote>
                <div className="mt-5">
                  <Stars />
                </div>
              </figure>
            ))}
          </Carousel>
        </Reveal>
      </div>
    </section>
  );
}

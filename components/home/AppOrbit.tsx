import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

const ICONS = Array.from({ length: 8 }, (_, i) => `/images/apps/icon-${i + 1}.png`);
const RADIUS = 41; // % of the container, from centre to each icon

export function AppOrbit() {
  return (
    <section className="section overflow-hidden" aria-labelledby="app-orbit">
      <div className="container">
        <SectionHeading
          label="Our Portfolio"
          id="app-orbit"
          title="30+ apps, built and grown in-house"
          highlight="30+ apps,"
          description="Utility, productivity, photo & creative tools and casual games, designed to make everyday life on a phone a little easier."
        />

        <div
          className="relative mx-auto mt-14 aspect-square w-full max-w-[520px]"
          role="img"
          aria-label={`${site.name} logo surrounded by the icons of our apps`}
        >
          <div className="absolute inset-[9%] animate-spin-slow rounded-full border border-dashed border-gray-300" />
          <div className="absolute inset-[27%] rounded-full bg-surface" />
          <div aria-hidden="true" className="absolute inset-[27%] animate-pulse-ring rounded-full bg-primary/10 [animation-duration:3s]" />
          <div className="absolute inset-[33%] flex items-center justify-center rounded-full bg-white p-[7%] shadow-card">
            <Image src={site.logo.light} alt="" width={904} height={208} sizes="160px" className="h-auto w-full" />
          </div>

          {/* the whole ring of icons turns slowly; each icon turns back so it stays upright */}
          <div className="absolute inset-0 animate-orbit">
          {ICONS.map((src, i) => {
            const angle = (i / ICONS.length) * 2 * Math.PI - Math.PI / 2;
            const left = 50 + RADIUS * Math.cos(angle);
            const top = 50 + RADIUS * Math.sin(angle);
            return (
              <div
                key={src}
                className="absolute w-[15%] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <div className="animate-orbit-reverse">
                  <Reveal delay={0.1 + i * 0.08} y={0} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }}>
                    <div className="relative aspect-square overflow-hidden rounded-[24%] bg-white shadow-card transition duration-300 hover:scale-125 hover:shadow-card-hover">
                      <SafeImage src={src} alt="" fill sizes="80px" className="object-cover" fallbackClassName="rounded-[24%]" />
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}

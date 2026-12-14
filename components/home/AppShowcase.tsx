import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ShowcaseStage } from "@/components/home/ShowcaseStage";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PHONE_ASPECT, PHONE_SCREEN as SCREEN } from "@/lib/phone";

const ICONS = Array.from({ length: 12 }, (_, i) => `/images/apps/icon-${i + 1}.png`);

export function AppShowcase() {
  return (
    <section className="section overflow-hidden bg-surface" aria-labelledby="app-showcase">
      <div className="container">
        <SectionHeading
          label="Our Products"
          id="app-showcase"
          title="Apps made for everyday life"
          highlight="everyday life"
          description="From handy utilities to creative tools, our apps help millions of people get things done on Android and iOS."
        />

        <ShowcaseStage>
          <div
            className={`relative ${PHONE_ASPECT} w-[250px] transition-transform duration-500 hover:-rotate-2 hover:scale-[1.03] sm:w-[290px]`}
            role="img"
            aria-label="A phone showing the icons of our apps"
          >
            {/* screen background */}
            <div className="absolute bg-white" style={SCREEN} />
            {/* phone frame image */}
            <SafeImage
              src="/images/phone-frame.png"
              alt=""
              fill
              sizes="290px"
              className="object-contain"
              fallbackClassName="rounded-[2.75rem]"
            />
            {/* app icons on the screen */}
            <div className="absolute px-[11%] pt-[24%]" style={SCREEN}>
              <Stagger gap={0.06} className="grid grid-cols-3 gap-x-4 gap-y-5 sm:gap-x-5 sm:gap-y-6">
                {ICONS.map((src) => (
                  <StaggerItem key={src}>
                    <div className="relative aspect-square overflow-hidden rounded-[24%] shadow-sm transition duration-300 hover:-translate-y-1 hover:scale-110 hover:shadow-card-hover">
                      <SafeImage src={src} alt="" fill sizes="64px" className="object-cover" fallbackClassName="rounded-[24%]" />
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </ShowcaseStage>
      </div>
    </section>
  );
}

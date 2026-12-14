import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Tilt } from "@/components/motion/Tilt";
import { Counter } from "@/components/ui/Counter";
import type { Stat } from "@/data/site";

export function StatsStrip({ stats }: { stats: Stat[] }) {
  return (
    <section className="relative overflow-hidden bg-surface py-12 sm:py-20" aria-label="Our numbers">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-0 h-64 w-64 animate-blob rounded-full bg-primary/10 blur-3xl" />
      <Stagger gap={0.12} className="container relative grid grid-cols-3 gap-3 sm:gap-6">
        {stats.map((s) => (
          <StaggerItem key={s.label} className="h-full">
            <Tilt>
              <div className="group card relative h-full overflow-hidden px-2 py-6 text-center sm:px-6 sm:py-10">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-sky-400 transition-transform duration-500 group-hover:scale-x-100"
                />
                <Counter value={s.value} suffix={s.suffix} className="block text-3xl font-bold tracking-tight text-primary sm:text-5xl" />
                <p className="mt-2 text-xs font-medium leading-snug sm:mt-3 sm:text-base">{s.label}</p>
              </div>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

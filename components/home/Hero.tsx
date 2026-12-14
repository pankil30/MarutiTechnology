"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Download, Globe2, Smartphone, Star } from "lucide-react";
import type { PointerEvent, ReactNode } from "react";
import { TextReveal } from "@/components/motion/TextReveal";
import type { LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";
import { PHONE_ASPECT, PHONE_SCREEN as SCREEN } from "@/lib/phone";
import { cn } from "@/lib/utils";

const icon = (n: number) => `/images/apps/icon-${n}.png`;

const FRONT_SCREEN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const BACK_SCREEN = [7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6];

/** Floating app icons around the phones: position, size and float delay. */
const FLOATING = [
  { n: 3, className: "left-[2%] top-[14%] w-14 sm:w-16", delay: "0s" },
  { n: 8, className: "right-[1%] top-[6%] w-12 sm:w-14", delay: "1.2s" },
  { n: 5, className: "bottom-[10%] right-[3%] w-14 sm:w-[72px]", delay: "2.1s" },
  { n: 10, className: "bottom-[4%] left-[12%] w-11 sm:w-12", delay: "0.6s" },
];

function Phone({ icons, className, priority }: { icons: number[]; className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative", PHONE_ASPECT, className)}>
      <div className="absolute bg-gradient-to-b from-primary-50 to-white" style={SCREEN} />
      <div className="absolute flex flex-col px-[10%] pt-[6.5%]" style={SCREEN}>
        {/* status bar, beside the Dynamic Island */}
        <div className="mb-[16%] flex items-center justify-between px-[3%] text-[8px] font-semibold text-heading sm:text-[9px]">
          <span>9:41</span>
          <span className="h-[5px] w-4 rounded-[2px] bg-heading/80" />
        </div>
        <div className="grid grid-cols-3 gap-x-[12%] gap-y-[9%]">
          {icons.map((n, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-[24%] shadow-sm">
              <SafeImage src={icon(n)} alt="" fill sizes="56px" className="object-cover" fallbackClassName="rounded-[24%]" />
            </div>
          ))}
        </div>
      </div>
      <SafeImage
        src="/images/phone-frame.png"
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 640px) 200px, 260px"
        className="object-contain drop-shadow-2xl"
        fallbackClassName="rounded-[2.75rem]"
      />
    </div>
  );
}

function StatChip({
  icon: Icon,
  value,
  label,
  className,
  tone = "primary",
  delay,
  enter = 1,
  from = 0,
}: {
  icon: LucideIcon;
  value: string;
  label: string;
  className?: string;
  tone?: "primary" | "green" | "orange";
  delay: string;
  /** seconds before the chip slides in */
  enter?: number;
  /** horizontal offset it slides in from */
  from?: number;
}) {
  const tones = {
    primary: "bg-primary-50 text-primary",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-amber-50 text-amber-500",
  };
  return (
    <motion.div
      className={cn("pointer-events-auto absolute z-20", className)}
      initial={{ opacity: 0, x: from, scale: 0.85 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 140, damping: 16, delay: enter }}
      whileHover={{ scale: 1.06 }}
    >
      <div
        className="flex animate-float-slow items-center gap-3 rounded-2xl bg-white/95 py-2.5 pl-2.5 pr-4 shadow-card ring-1 ring-black/[0.03] backdrop-blur"
        style={{ animationDelay: delay }}
      >
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", tones[tone])}>
          <Icon className="h-5 w-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-lg font-bold text-heading">{value}</span>
          <span className="block text-xs">{label}</span>
        </span>
      </div>
    </motion.div>
  );
}

type MV = MotionValue<number>;

/** Moves its children with the mouse: deeper layers move further, giving a 3D feel. */
function Layer({ mx, my, depth, className, children }: { mx: MV; my: MV; depth: number; className?: string; children: ReactNode }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div className={className} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { title, highlight, subtitle } = site.hero;
  const [apps, downloads, countries] = site.stats;
  const fmt = (s: (typeof site.stats)[number]) => `${s.value}${s.suffix}`;

  // Pointer position over the hero, -0.5 … 0.5, smoothed with a spring
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section className="px-3 pb-12 pt-4 sm:px-4 sm:pb-16 sm:pt-6" aria-labelledby="hero-title">
      <div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-gradient-to-br from-primary-50 via-white to-surface sm:rounded-[48px]"
      >
        {/* drifting glows and dot pattern (CSS only) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-32 -top-40 h-[520px] w-[520px] animate-blob rounded-full bg-primary/15 blur-3xl" />
          <div
            className="absolute -bottom-48 -left-32 h-[460px] w-[460px] animate-blob rounded-full bg-sky-300/25 blur-3xl"
            style={{ animationDelay: "-7s" }}
          />
          <div
            className="absolute left-1/3 top-1/2 h-[280px] w-[280px] animate-blob rounded-full bg-violet-300/15 blur-3xl"
            style={{ animationDelay: "-12s" }}
          />
          <Layer mx={mx} my={my} depth={-16} className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
              style={{
                backgroundImage: "radial-gradient(rgba(26,115,232,0.18) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
          </Layer>
        </div>

        <div className="container relative grid items-center gap-14 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-24 lg:pt-24">
          {/* Text */}
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-heading shadow-card"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-500" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {fmt(apps)} apps live on Android &amp; iOS
            </motion.p>

            <TextReveal
              as="h1"
              id="hero-title"
              immediate
              delay={0.25}
              text={title}
              highlight={highlight}
              className="mt-7 text-balance text-[40px] font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[64px]"
            />

            <motion.p {...fadeUp(0.75)} className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed lg:mx-0">
              {subtitle}
            </motion.p>

            <motion.div {...fadeUp(0.9)} className="mt-9 flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
              <ButtonLink href="/contact" size="lg" className="group">
                Get in Touch <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </ButtonLink>
              <ButtonLink href="/about#what-we-do" size="lg" variant="outline">
                What We Do
              </ButtonLink>
            </motion.div>

            {/* Social proof */}
            <motion.div {...fadeUp(1.05)} className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <div className="flex -space-x-3">
                {reviews.slice(0, 4).map((r, i) => (
                  <motion.div
                    key={r.photo}
                    initial={{ opacity: 0, x: -14, scale: 0.6 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 1.15 + i * 0.08 }}
                    whileHover={{ y: -4, zIndex: 10 }}
                    className="relative h-11 w-11 overflow-hidden rounded-full bg-gray-200 ring-[3px] ring-white"
                  >
                    <SafeImage src={r.photo} alt="" fill sizes="44px" className="object-cover" fallbackClassName="rounded-full" />
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 14, delay: 1.5 }}
                  className="relative flex h-11 w-11 items-center justify-center rounded-full bg-primary text-xs font-bold text-white ring-[3px] ring-white"
                >
                  {fmt(downloads)}
                </motion.div>
              </div>
              <div className="text-center sm:text-left">
                <div className="flex justify-center gap-0.5 sm:justify-start" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0, rotate: -90 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 14, delay: 1.3 + i * 0.07 }}
                    >
                      <Star className="h-4 w-4 fill-star text-star" />
                    </motion.span>
                  ))}
                </div>
                <p className="mt-1 text-sm">
                  Loved by <span className="font-semibold text-heading">{fmt(downloads)} users</span> in{" "}
                  {fmt(countries)} countries
                </p>
              </div>
            </motion.div>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="relative aspect-[1/1] w-full sm:aspect-[10/9]" role="img" aria-label="Phones showing our apps">
              {/* rings behind the phones */}
              <Layer mx={mx} my={my} depth={-10} className="absolute inset-0" >
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, ease: EASE }}
                  className="absolute inset-0"
                >
                  <div className="absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-primary/20" />
                  <div className="absolute left-1/2 top-1/2 aspect-square w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70 shadow-[0_0_80px_rgba(26,115,232,0.15)]" />
                </motion.div>
              </Layer>

              {/* back phone */}
              <Layer mx={mx} my={my} depth={18} className="absolute left-[12%] top-[10%] w-[34%] sm:left-[14%]">
                <motion.div
                  initial={{ opacity: 0, y: 120, rotate: -24 }}
                  animate={{ opacity: 0.95, y: 0, rotate: -10 }}
                  transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.35 }}
                >
                  <div className="animate-float-slow" style={{ animationDelay: "-2s" }}>
                    <Phone icons={BACK_SCREEN} />
                  </div>
                </motion.div>
              </Layer>
              {/* front phone */}
              <Layer mx={mx} my={my} depth={30} className="absolute left-[40%] top-[3%] z-10 w-[40%]">
                <motion.div
                  initial={{ opacity: 0, y: 140, rotate: 18 }}
                  animate={{ opacity: 1, y: 0, rotate: 4 }}
                  transition={{ type: "spring", stiffness: 60, damping: 14, delay: 0.2 }}
                >
                  <div className="animate-float-slow">
                    <Phone icons={FRONT_SCREEN} priority />
                  </div>
                </motion.div>
              </Layer>

              {/* floating app icons */}
              {FLOATING.map((f, i) => (
                <Layer key={f.n} mx={mx} my={my} depth={46 + i * 6} className={cn("absolute z-20", f.className)}>
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0, rotate: -30 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 220, damping: 12, delay: 0.9 + i * 0.12 }}
                    whileHover={{ scale: 1.15, rotate: 8 }}
                  >
                    <div
                      className="relative aspect-square animate-float overflow-hidden rounded-[24%] shadow-card-hover ring-4 ring-white"
                      style={{ animationDelay: f.delay }}
                    >
                      <SafeImage src={icon(f.n)} alt="" fill sizes="72px" className="object-cover" fallbackClassName="rounded-[24%]" />
                    </div>
                  </motion.div>
                </Layer>
              ))}

              {/* stat chips */}
              <Layer mx={mx} my={my} depth={24} className="pointer-events-none absolute inset-0 z-20">
                <StatChip icon={Download} value={fmt(downloads)} label="Downloads" className="-left-1 bottom-[24%] sm:-left-4" delay="0.4s" enter={1.2} from={-40} />
                <StatChip
                  icon={Globe2}
                  value={fmt(countries)}
                  label="Countries"
                  tone="green"
                  className="right-0 top-[34%] hidden sm:block sm:-right-4"
                  delay="1.6s"
                  enter={1.35}
                  from={40}
                />
                <StatChip
                  icon={Smartphone}
                  value={fmt(apps)}
                  label="Live apps"
                  tone="orange"
                  className="bottom-0 right-[18%] sm:-bottom-2"
                  delay="2.6s"
                  enter={1.5}
                  from={40}
                />
              </Layer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

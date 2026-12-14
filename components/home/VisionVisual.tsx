"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Palette, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SafeImage } from "@/components/ui/SafeImage";
import { PHONE_ASPECT, PHONE_SCREEN as SCREEN } from "@/lib/phone";
import { cn } from "@/lib/utils";

const STEPS = [
  { title: "Idea & research", text: "A real everyday problem" },
  { title: "Design & build", text: "Crafted in-house" },
  { title: "Test on real devices", text: "Android & iOS" },
  { title: "Launch & improve", text: "Listen, then update" },
];

const CHANGES = [
  { icon: Zap, label: "Faster start-up", tone: "bg-amber-100 text-amber-600" },
  { icon: Palette, label: "Fresh new look", tone: "bg-violet-100 text-violet-600" },
  { icon: ShieldCheck, label: "Privacy upgrades", tone: "bg-emerald-100 text-emerald-600" },
  { icon: Sparkles, label: "Smoother animations", tone: "bg-sky-100 text-sky-600" },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const icon = (n: number) => `/images/apps/icon-${n}.png`;

function Pop({ delay, className, children, x = 0, y = 28 }: { delay: number; className?: string; children: React.ReactNode; x?: number; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * "Future-ready" banner, drawn with real page elements so it stays sharp at every size.
 * Sizes are in container units (cqw), so the scene scales as one piece.
 */
export function VisionVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-60px" });
  const reduce = useReducedMotion();

  // Release loop: roadmap step 0..3, then the phone installs the update.
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduce || !inView) return;
    const t = setInterval(() => setTick((v) => (v + 1) % 7), 1400);
    return () => clearInterval(t);
  }, [reduce, inView]);

  const active = reduce ? STEPS.length : Math.min(tick, STEPS.length); // 4 = all done
  const updating = !reduce && tick === 4;
  const updated = reduce || tick >= 5;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A phone showing a new app version beside our release process: idea, design, testing and launch"
      className="relative mx-auto aspect-square w-full max-w-xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-white ring-1 ring-primary/10 [container-type:inline-size] lg:max-w-none"
    >
      {/* ---- background ---- */}
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute -left-[15%] top-[10%] h-[70%] w-[70%] animate-blob rounded-full bg-primary/20 blur-[70px]" />
        <div
          className="absolute -bottom-[20%] -right-[10%] h-[60%] w-[60%] animate-blob rounded-full bg-sky-300/30 blur-[70px]"
          style={{ animationDelay: "-9s" }}
        />
        {[86, 64, 42].map((w) => (
          <div
            key={w}
            className="absolute left-[28%] top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>

      {/* ---- phone: "What's new" screen ---- */}
      <Pop delay={0.1} y={70} className="absolute left-[6%] top-[6%] w-[44%]">
        <div className="animate-float-slow">
          <div className={cn("relative drop-shadow-[0_30px_40px_rgba(26,115,232,0.25)]", PHONE_ASPECT)}>
            <div className="absolute bg-white" style={SCREEN} />
            <div className="absolute flex flex-col px-[8%] pb-[10%] pt-[7%]" style={SCREEN}>
              <div className="flex items-center justify-between px-[4%] text-[1.7cqw] font-semibold text-heading">
                <span>9:41</span>
                <span className="h-[0.9cqw] w-[3cqw] rounded-[0.3cqw] bg-heading/80" />
              </div>

              <div className="mt-[5cqw] flex items-center gap-[2cqw]">
                <span className="relative h-[9cqw] w-[9cqw] shrink-0 overflow-hidden rounded-[24%] shadow-md">
                  <SafeImage src={icon(5)} alt="" fill sizes="80px" className="object-cover" fallbackClassName="rounded-[24%]" />
                </span>
                <span>
                  <span className="block text-[2.9cqw] font-bold leading-tight text-heading">What&apos;s new</span>
                  <span className="block text-[2cqw] text-body">Version 3.0 · Today</span>
                </span>
              </div>

              <ul className="mt-[4cqw] space-y-[2.4cqw] border-t border-gray-100 pt-[3.4cqw]">
                {CHANGES.map((c, i) => (
                  <motion.li
                    key={c.label}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.15, duration: 0.6, ease: EASE }}
                    className="flex items-center gap-[1.8cqw]"
                  >
                    <span className={cn("flex h-[5cqw] w-[5cqw] shrink-0 items-center justify-center rounded-[1.4cqw]", c.tone)}>
                      <c.icon className="h-[2.6cqw] w-[2.6cqw]" />
                    </span>
                    <span className="text-[2.2cqw] font-medium text-heading">{c.label}</span>
                  </motion.li>
                ))}
              </ul>

              {/* update button: fills, then confirms */}
              <div className="relative mt-auto h-[6.2cqw] overflow-hidden rounded-full bg-primary-50">
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-primary"
                  animate={{ width: updating || updated ? "100%" : "0%" }}
                  transition={{ duration: updating ? 1.3 : 0.4, ease: "easeInOut" }}
                />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={updated ? "done" : updating ? "busy" : "idle"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "relative flex h-full items-center justify-center gap-[1cqw] text-[2.2cqw] font-semibold",
                      updating || updated ? "text-white" : "text-primary",
                    )}
                  >
                    {updated ? (
                      <>
                        <Check className="h-[2.4cqw] w-[2.4cqw]" strokeWidth={3} /> Up to date
                      </>
                    ) : updating ? (
                      "Updating…"
                    ) : (
                      "Update"
                    )}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
            <SafeImage
              src="/images/phone-frame.png"
              alt=""
              fill
              sizes="(max-width: 1024px) 45vw, 260px"
              className="object-contain"
              fallbackClassName="rounded-[2.75rem]"
            />
          </div>
        </div>
      </Pop>

      {/* ---- release process card ---- */}
      <Pop delay={0.3} x={40} y={0} className="absolute right-[5%] top-[9%] w-[43%]">
        <div className="rounded-[3cqw] bg-white/90 p-[3.6cqw] shadow-[0_24px_60px_-24px_rgba(17,24,39,0.25)] ring-1 ring-white backdrop-blur-xl">
          <p className="text-[1.9cqw] font-semibold uppercase tracking-wider text-primary">Every release</p>
          <p className="mt-[0.6cqw] text-[3.1cqw] font-bold leading-tight text-heading">From idea to update</p>

          <ol className="relative mt-[3.4cqw] space-y-[3cqw]">
            <span aria-hidden="true" className="absolute bottom-[2cqw] left-[1.7cqw] top-[2cqw] w-[0.35cqw] rounded-full bg-gray-100" />
            <motion.span
              aria-hidden="true"
              className="absolute left-[1.7cqw] top-[2cqw] w-[0.35cqw] origin-top rounded-full bg-primary"
              style={{ bottom: "2cqw" }}
              animate={{ scaleY: Math.min(active, STEPS.length - 1) / (STEPS.length - 1) }}
              transition={{ duration: 0.6, ease: EASE }}
            />
            {STEPS.map((s, i) => {
              const done = i < active;
              const now = i === active;
              return (
                <li key={s.title} className="relative flex items-center gap-[2cqw]">
                  <span
                    className={cn(
                      "relative flex h-[3.8cqw] w-[3.8cqw] shrink-0 items-center justify-center rounded-full border-[0.4cqw] transition-colors duration-500",
                      done && "border-primary bg-primary text-white",
                      now && "border-primary bg-white",
                      !done && !now && "border-gray-200 bg-white",
                    )}
                  >
                    {done && <Check className="h-[2.2cqw] w-[2.2cqw]" strokeWidth={3} />}
                    {now && (
                      <>
                        <span className="h-[1.4cqw] w-[1.4cqw] rounded-full bg-primary" />
                        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/40" />
                      </>
                    )}
                  </span>
                  <span>
                    <span
                      className={cn(
                        "block text-[2.35cqw] font-semibold leading-tight transition-colors duration-500",
                        done || now ? "text-heading" : "text-gray-400",
                      )}
                    >
                      {s.title}
                    </span>
                    <span className="block text-[1.85cqw] text-body">{s.text}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </Pop>

      {/* ---- "new version live" chip ---- */}
      <Pop delay={0.5} y={30} className="absolute bottom-[13%] right-[5%] w-[43%]">
        <div className="flex items-center gap-[2cqw] rounded-[2.6cqw] bg-white/90 p-[2.6cqw] shadow-[0_20px_50px_-24px_rgba(17,24,39,0.3)] ring-1 ring-white backdrop-blur-xl">
          <div className="flex -space-x-[1.6cqw]">
            {[2, 12].map((n) => (
              <span key={n} className="relative h-[6cqw] w-[6cqw] overflow-hidden rounded-[24%] ring-[0.5cqw] ring-white">
                <SafeImage src={icon(n)} alt="" fill sizes="48px" className="object-cover" fallbackClassName="rounded-[24%]" />
              </span>
            ))}
          </div>
          <span className="min-w-0">
            <span className="flex items-center gap-[1cqw] whitespace-nowrap text-[2.35cqw] font-bold text-heading">
              <span className="relative flex h-[1.5cqw] w-[1.5cqw]">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-emerald-500" />
                <span className="relative h-full w-full rounded-full bg-emerald-500" />
              </span>
              New versions live
            </span>
            <span className="block text-[1.85cqw] text-body">Better with every update</span>
          </span>
        </div>
      </Pop>
    </div>
  );
}

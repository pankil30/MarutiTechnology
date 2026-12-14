"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type CarouselProps = {
  children: ReactNode;
  /** Accessible name, e.g. "Testimonials" */
  label: string;
  /** Width classes for each slide (controls how many are visible). */
  slideClassName?: string;
  /** Autoplay interval in ms; 0 disables autoplay. */
  interval?: number;
};

/**
 * Scroll-snap carousel with dots and gentle autoplay.
 * Autoplay pauses on hover/focus, when off-screen, and for users who prefer reduced motion.
 */
export function Carousel({
  children,
  label,
  slideClassName = "w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]",
  interval = 4500,
}: CarouselProps) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  const slideEls = () => Array.from(track.current?.children ?? []) as HTMLElement[];

  // Number of distinct start positions the track can scroll to.
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const els = slideEls();
    const max = el.scrollWidth - el.clientWidth;
    const first = els[0]?.offsetLeft ?? 0;
    const reachable = els.filter((s) => s.offsetLeft - first <= max + 4).length;
    setPages(max <= 4 ? 1 : Math.max(1, reachable));
  }, []);

  const goTo = useCallback((index: number) => {
    const el = track.current;
    const els = slideEls();
    if (!el || !els[index]) return;
    el.scrollTo({ left: els[index].offsetLeft - els[0].offsetLeft, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const onScroll = () => {
      const els = slideEls();
      const first = els[0]?.offsetLeft ?? 0;
      let best = 0;
      let min = Infinity;
      els.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft - first - el.scrollLeft);
        if (d < min) {
          min = d;
          best = i;
        }
      });
      // At the far end, the last reachable page is active.
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 4) best = Math.max(best, pages - 1);
      setActive(best);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("scroll", onScroll);
    };
  }, [measure, pages]);

  useEffect(() => {
    if (!interval || paused || !visible || pages < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => goTo(active + 1 >= pages ? 0 : active + 1), interval);
    return () => window.clearTimeout(id);
  }, [active, pages, paused, visible, interval, goTo]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={track}
        className="no-scrollbar relative -mx-3 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-3 px-3 pb-6 pt-3"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className={cn("flex shrink-0 snap-start", slideClassName)}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
          >
            {slide}
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-2 flex justify-center">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={active === i ? "true" : undefined}
              className="group/dot flex h-8 items-center px-1"
            >
              <span
                className={cn(
                  "block h-2.5 rounded-full transition-all duration-300",
                  active === i ? "w-7 bg-primary" : "w-2.5 bg-gray-300 group-hover/dot:bg-gray-400",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

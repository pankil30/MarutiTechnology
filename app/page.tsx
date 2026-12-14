import type { Metadata } from "next";
import { AboutIntro } from "@/components/home/AboutIntro";
import { AppOrbit } from "@/components/home/AppOrbit";
import { AppShowcase } from "@/components/home/AppShowcase";
import { FutureReady } from "@/components/home/FutureReady";
import { Hero } from "@/components/home/Hero";
import { LatestBlog } from "@/components/home/LatestBlog";
import { StatsStrip } from "@/components/home/StatsStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <FutureReady />
      <StatsStrip stats={site.stats} />
      <AppOrbit />
      <AppShowcase />
      <WhatWeDo />
      <Testimonials />
      <LatestBlog />
    </>
  );
}

/**
 * "What We Do" — the in-house capabilities behind our own products.
 * Shown in the home-page carousel, the header dropdown and the About page (#what-we-do).
 * `id` is used as the anchor on /about, e.g. /about#app-development.
 */
import { Code2, Palette, ShieldCheck, Smartphone, TrendingUp, type LucideIcon } from "lucide-react";

export type Service = {
  id: string;
  title: string;
  description: string;
  /** Bullet points shown on the About page */
  details: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "app-development",
    title: "App Development",
    description: "Native Android & iOS engineering that keeps our apps fast, stable and light on every device.",
    details: ["Kotlin & Jetpack Compose for Android", "Swift & SwiftUI for iOS", "Flutter for cross-platform products", "Firebase, analytics & crash monitoring"],
    icon: Smartphone,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description: "Simple, intuitive interfaces designed around how people actually use their phones every day.",
    details: ["User research & flow mapping", "Clean UI systems in Figma", "Accessible, thumb-friendly layouts", "Store screenshots & visual assets"],
    icon: Palette,
  },
  {
    id: "qa-testing",
    title: "QA Testing",
    description: "Real-device testing on every release, so updates reach millions of users smoothly and safely.",
    details: ["Manual testing on real devices", "Regression checks before every release", "Performance, battery & size checks", "Crash-free rate monitoring"],
    icon: ShieldCheck,
  },
  {
    id: "web-development",
    title: "Web Development",
    description: "Websites, dashboards and internal tools that support our products and the people who use them.",
    details: ["Company & support websites", "Internal dashboards & tools", "APIs and back-end services", "Next.js & Node.js"],
    icon: Code2,
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing / ASO",
    description: "App Store Optimization, analytics and campaigns that help our apps reach users in 50+ countries.",
    details: ["App Store Optimization (ASO)", "Keyword & market research", "A/B tests for store listings", "Analytics-driven growth"],
    icon: TrendingUp,
  },
];

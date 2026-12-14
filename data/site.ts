/**
 * Central site configuration — change company details, links and stats here.
 */
import { services } from "@/data/services";

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type NavItem = NavLink & {
  /** Dropdown links (desktop: hover menu, mobile: accordion) */
  children?: NavLink[];
};

export const site = {
  name: "Maruti Technology",
  tagline: "We Build Apps That People Love to Use",
  description:
    "Maruti Technology is a product company from Surat, India. Our in-house team builds and grows its own Android & iOS apps, used by 3M+ people in 50+ countries.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.marutitechnology.com",
  /** When our Surat office opened */
  officeSince: { month: "May", year: 2026, iso: "2026-05" },

  logo: {
    light: "/images/logo.png", // navy logo, for light backgrounds
    dark: "/images/logo-white.png", // white logo, for dark backgrounds
  },
  ogImage: "/images/og-image.png",

  contact: {
    email: "hr.marutitechnology@gmail.com",
    careersEmail: "hr.marutitechnology@gmail.com",
    phone: "+91 92134 62165",
    /** WhatsApp number in international format, digits only (e.g. "919876543210"). While empty, the chat button opens /contact. */
    whatsapp: "",
    whatsappMessage: "Hi Maruti Technology, I have a question.",
    address: {
      line1: "427, Opera Business Hub",
      line2: "Lajamni Chowk, Mota Varachha",
      city: "Surat",
      state: "Gujarat",
      postalCode: "394101",
      country: "India",
    },
    officeHours: "Mon to Sat, 10:00 AM to 7:00 PM (IST)",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Opera+Business+Hub,+Lajamni+Chowk,+Mota+Varachha,+Surat,+Gujarat+394101&output=embed",
  },

  social: {
    instagram: "https://www.instagram.com/maruti_technology",
  },

  hero: {
    title: "We Build Apps That People Love to Use",
    /** Part of the title shown in the blue gradient */
    highlight: "People Love",
    subtitle:
      "We create innovative Android & iOS products that solve everyday problems and reach users across the globe.",
  },

  stats: [
    { value: 30, suffix: "+", label: "Fully launched apps" },
    { value: 3, suffix: "M+", label: "Downloads worldwide" },
    { value: 50, suffix: "+", label: "Countries reached" },
  ] satisfies Stat[],

  nav: [
    { label: "Home", href: "/" },
    {
      label: "What We Do",
      href: "/about#what-we-do",
      children: services.map((s) => ({ label: s.title, href: `/about#${s.id}` })),
    },
    {
      label: "About Us",
      href: "/about",
      children: [
        { label: "About", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Blog", href: "/blog" },
      ],
    },
    { label: "Contact Us", href: "/contact" },
  ] as NavItem[],

  footerLinks: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies NavLink[],
};

/** Link used by the floating chat button. */
export function chatLink() {
  const { whatsapp, whatsappMessage } = site.contact;
  if (!whatsapp) return { href: "/contact", external: false };
  return {
    href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,
    external: true,
  };
}

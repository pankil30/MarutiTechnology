import { Heart, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { formatAddress } from "@/lib/utils";

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="rounded-t-[40px] bg-navy text-gray-300 sm:rounded-t-[56px]">
      <div className="container pb-24 pt-16 sm:pb-28 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:gap-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <Logo variant="dark" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-gray-400">
              {site.name} is a product company from {site.contact.address.city}, India. Our in-house team designs,
              builds and grows its own Android &amp; iOS apps, used by millions of people around the world.
            </p>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h2>
            <ul className="mt-4 space-y-1 text-sm">
              {site.footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">What We Do</h2>
            <ul className="mt-4 space-y-1 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/about#${s.id}`} className="inline-block py-1.5 transition-colors hover:text-white">
                    {s.title.replace(" / ASO", "")}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Get in Touch</h2>
          <div className="mt-6 grid items-center gap-8 md:grid-cols-3">
            <div className="flex items-start gap-3 text-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                <MapPin className="h-[18px] w-[18px]" />
              </span>
              <address className="not-italic leading-relaxed">{formatAddress(site.contact.address)}</address>
            </div>

            <ul className="flex gap-3 md:justify-center">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${label}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-primary"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-1 text-sm md:justify-self-end">
              <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 py-2 transition-colors hover:text-white [overflow-wrap:anywhere]">
                <Mail className="h-4 w-4 shrink-0 text-primary-100" /> {site.contact.email}
              </a>
              <a
                href={`tel:${site.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 py-2 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-primary-100" /> {site.contact.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row">
          <p className="text-gray-400">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-medium text-gray-200">
            Built with <Heart className="h-3.5 w-3.5 text-red-500" fill="currentColor" aria-label="love" /> by {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

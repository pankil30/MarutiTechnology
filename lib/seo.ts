import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMeta = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

/** Builds consistent metadata (title, description, Open Graph, Twitter) for any page. */
export function buildMetadata({ title, description, path = "/", image, noIndex }: PageMeta = {}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  const desc = description ?? site.description;
  const ogImage = image ?? site.ogImage;

  return {
    // Inner pages pass a plain title; the root layout's template adds " | Maruti Technology".
    title: title ?? { absolute: fullTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description: desc,
      images: [{ url: ogImage, width: 1200, height: 630, alt: site.name }],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

/** Organization structured data, rendered once in the root layout. */
export function organizationJsonLd() {
  const a = site.contact.address;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}${site.logo.light}`,
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phone,
    foundingDate: site.officeSince.iso,
    address: {
      "@type": "PostalAddress",
      streetAddress: [a.line1, a.line2].filter(Boolean).join(", "),
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.postalCode,
      addressCountry: "IN",
    },
    sameAs: Object.values(site.social),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.contact.email,
      availableLanguage: ["English", "Hindi", "Gujarati"],
    },
  };
}

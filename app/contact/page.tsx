import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { chatLink, site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import { formatAddress } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description: `Get in touch with ${site.name} for app support, partnerships, careers or general questions.`,
  path: "/contact",
});

type ContactCard = {
  icon: LucideIcon;
  title: string;
  value: string;
  href?: string;
  external?: boolean;
};

export default function ContactPage() {
  const { contact } = site;
  const chat = chatLink();

  const cards: ContactCard[] = [
    { icon: Mail, title: "Email us", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, title: "Call us", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    ...(chat.external
      ? [{ icon: MessageCircle, title: "WhatsApp", value: "Chat with us", href: chat.href, external: true }]
      : []),
    { icon: MapPin, title: "Visit us", value: formatAddress(contact.address) },
    { icon: Clock, title: "Office hours", value: contact.officeHours },
  ];

  return (
    <>
      <PageHero
        breadcrumb="Contact Us"
        label="Contact Us"
        title="We'd love to hear from you"
        highlight="hear from you"
        description="Questions about our apps, partnership ideas or careers? Send us a message and our team will get back to you."
      />

      <section className="section" aria-label="Contact details and form">
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 [&>*]:min-w-0">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Get in touch</h2>
            <p className="mt-3 leading-relaxed">
              Reach us directly using any of the details below. We usually reply within one working day.
            </p>
            <ul className="mt-8 space-y-4">
              {cards.map((c) => {
                const inner = (
                  <>
                    <span className="icon-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                      <c.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm">{c.title}</span>
                      <span className="mt-0.5 block font-semibold text-heading [overflow-wrap:anywhere]">
                        {/* let long email addresses wrap before the @ rather than mid-word */}
                        {c.value.includes("@") ? (
                          <>
                            {c.value.split("@")[0]}
                            <wbr />@{c.value.split("@")[1]}
                          </>
                        ) : (
                          c.value
                        )}
                      </span>
                    </span>
                  </>
                );
                return (
                  <li key={c.title}>
                    {c.href ? (
                      <a
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="card flex items-center gap-4 p-4 sm:p-5"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-card sm:p-5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-gray-100 sm:p-10">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Send us a message</h2>
              <p className="mb-8 mt-3 leading-relaxed">
                Fill in the form and choose a subject so your message reaches the right person.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24" aria-label="Map">
        <div className="container">
          <Reveal className="overflow-hidden rounded-3xl bg-gray-200 shadow-card">
            <iframe
              src={contact.mapEmbedUrl}
              title={`Map showing ${site.name} in ${contact.address.city}`}
              className="block h-[380px] w-full border-0 sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}

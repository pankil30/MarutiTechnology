import { ArrowRight, BadgeCheck, Check, Eye, Lightbulb, Target, Users, Zap } from "lucide-react";
import type { Metadata } from "next";
import { StatsStrip } from "@/components/home/StatsStrip";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description: `${site.name} is a product company from ${site.contact.address.city}, India. Our in-house team designs, builds and grows its own Android & iOS apps used in 50+ countries.`,
  path: "/about",
});

const values = [
  {
    icon: BadgeCheck,
    title: "Quality",
    text: "We sweat the details, from app size to crash-free sessions, so every release feels solid.",
  },
  {
    icon: Users,
    title: "User-First",
    text: "Every decision starts with the people using our apps and the feedback they share with us.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    text: "We keep exploring new technology, like on-device AI, wherever it truly makes life easier.",
  },
  {
    icon: Zap,
    title: "Speed",
    text: "Small, focused teams let us ship improvements quickly and learn from real usage.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        label="About Us"
        title="Building apps that make everyday life easier"
        highlight="everyday life easier"
        description={`${site.name} is a young, product-focused company. We create, own and grow our own Android & iOS apps, used by millions of people around the world.`}
      />

      {/* Our story */}
      <section className="section" aria-labelledby="our-story">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Our Story</p>
            <h2 id="our-story" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              From a small idea in {site.contact.address.city} to users in 50+ countries
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-base leading-relaxed sm:text-lg">
            <p>
              {site.name} is built on a simple belief: everyday tasks on a phone should be quick, simple and
              pleasant. Instead of building software for clients, we build our own products and take full
              responsibility for them. In {site.officeSince.month} {site.officeSince.year} we opened our office in
              Mota Varachha, {site.contact.address.city}, as the home of our growing team.
            </p>
            <p>
              Today our in-house team of designers, developers, testers and growth specialists has launched more
              than 30 apps across utility, productivity, photo &amp; creative tools and casual games, downloaded
              over 3 million times.
            </p>
            <p>
              We are still a product company at heart. We listen to our users, improve our apps with every update
              and grow responsibly, one useful product at a time.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-surface" aria-label="Mission and vision">
        <div className="container grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To build simple, reliable and delightful apps that solve real everyday problems for people everywhere, on every device.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To become a globally trusted product company from India, known for apps that people love to use and recommend.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={0.08 * i}>
              <div className="card h-full p-8 sm:p-10">
                <span className="icon-pop flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-white">
                  <item.icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-2xl font-bold">{item.title}</h2>
                <p className="mt-3 text-base leading-relaxed sm:text-lg">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core values */}
      <section className="section" aria-label="Our values">
        <div className="container">
          <SectionHeading
            label="Our Values"
            title="What guides our work"
            description="Four simple values shape how we design, build and grow every product."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={0.06 * i}>
                <div className="card h-full p-7">
                  <span className="icon-pop flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary">
                    <v.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsStrip stats={site.stats} />

      {/* What we do */}
      <section id="what-we-do" className="section" aria-labelledby="what-we-do-title">
        <div className="container">
          <SectionHeading
            label="What We Do"
            id="what-we-do-title"
            title="Smart, scalable work behind every product"
            highlight="every product"
            description="Everything our apps need is done in-house, by one team that owns the result."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={0.05 * i}>
                <article id={s.id} className="card h-full p-7">
                  <span className="icon-pop flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-white">
                    <s.icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed">{s.description}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-gray-100 pt-5">
                    {s.details.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span className="text-heading">{d}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our team (careers call-to-action) */}
      <section className="section pt-0" aria-labelledby="our-team">
        <div className="container">
          <Reveal className="rounded-3xl bg-surface px-6 py-14 text-center sm:px-12 sm:py-16">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">Our Team</p>
            <h2 id="our-team" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              The people behind our products
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg">
              Designers, developers, testers and growth specialists, all working together in{" "}
              {site.contact.address.city}. Want to build apps used by millions?
            </p>
            <ButtonLink href="/careers" size="lg" className="mt-9">
              Join Our Team <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}

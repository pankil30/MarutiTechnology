import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Clock,
  Coffee,
  FileText,
  Gift,
  Handshake,
  Laptop,
  MapPin,
  MessageSquare,
  PartyPopper,
  Rocket,
  Send,
  Smartphone,
} from "lucide-react";
import type { Metadata } from "next";
import { buttonClasses } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobs, type Job } from "@/data/jobs";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description: `Join ${site.name} in ${site.contact.address.city} and build Android & iOS products used by millions of people in 50+ countries.`,
  path: "/careers",
});

const perks = [
  {
    icon: Rocket,
    title: "Real product ownership",
    text: "Own features end-to-end in apps used by millions. Your work ships to real users, fast.",
  },
  {
    icon: BookOpen,
    title: "Learning & growth",
    text: "Mentorship, a learning budget and time to explore new tools, from SwiftUI to on-device AI.",
  },
  {
    icon: Coffee,
    title: "Flexible culture",
    text: "Flexible working hours, a friendly team and no unnecessary meetings or bureaucracy.",
  },
  {
    icon: Laptop,
    title: "Modern setup",
    text: "Latest machines, test devices and the tools you need to do your best work.",
  },
  {
    icon: Gift,
    title: "Rewards that matter",
    text: "Competitive pay, performance bonuses and recognition when our products grow.",
  },
  {
    icon: PartyPopper,
    title: "Team celebrations",
    text: "Launch parties, festivals, outings and Friday fun with people who enjoy what they do.",
  },
];

const steps = [
  { icon: Send, title: "Apply", text: "Email your CV and portfolio or GitHub for the role you like." },
  { icon: MessageSquare, title: "Intro call", text: "A short, friendly chat about you, your work and the role." },
  { icon: FileText, title: "Skills round", text: "A practical task or technical discussion, close to real work." },
  { icon: Handshake, title: "Offer", text: "Meet the team, get your offer and start building with us." },
];

function applyLink(job: Job) {
  const subject = `Application: ${job.title}`;
  const body = `Hi ${site.name} team,\n\nI'd like to apply for the ${job.title} role.\n\nName:\nPhone:\nPortfolio / GitHub / LinkedIn:\n\n(Please attach your CV.)`;
  return `mailto:${site.contact.careersEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function CareersPage() {
  const openJobs = jobs.filter((j) => j.active);

  return (
    <>
      <PageHero
        breadcrumb="Careers"
        label="Careers"
        title="Build products used by millions"
        highlight="used by millions"
        description="Join a product team that designs, builds and grows its own apps. Work on real products, learn fast and see your impact every day."
      >
        <a href="#open-positions" className={buttonClasses("primary", "lg")}>
          View Open Positions <ArrowRight className="h-4 w-4" />
        </a>
      </PageHero>

      {/* Perks */}
      <section className="section" aria-label="Why work with us">
        <div className="container">
          <SectionHeading
            label="Why Work With Us"
            title="A great place to grow your career"
            description="We are a product company, so you work on our own apps, not on short client projects."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={0.05 * i}>
                <div className="card h-full p-7">
                  <span className="icon-pop flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary">
                    <p.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section id="open-positions" className="section bg-surface" aria-labelledby="open-positions-title">
        <div className="container">
          <SectionHeading
            label="Open Positions"
            id="open-positions-title"
            title="Find your role"
            highlight="your role"
            description={`${openJobs.length} open ${openJobs.length === 1 ? "position" : "positions"} in ${site.contact.address.city}.`}
          />
          <div className="mx-auto mt-12 max-w-4xl space-y-5">
            {openJobs.map((job, i) => (
              <Reveal key={job.slug} delay={0.04 * i}>
                <article className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-primary">{job.department}</p>
                      <h3 className="mt-1 text-xl font-semibold">{job.title}</h3>
                      <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                        <li className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1">
                          <Briefcase className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> {job.type}
                        </li>
                        <li className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1">
                          <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> {job.experience}
                        </li>
                        <li className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1">
                          <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" /> {job.location}
                        </li>
                      </ul>
                    </div>
                    <a href={applyLink(job)} className={buttonClasses("primary", "md", "shrink-0")}>
                      Apply Now <Send className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed">{job.description}</p>

                  <details className="group mt-5 border-t border-gray-100 pt-4">
                    <summary className="flex cursor-pointer list-none items-center gap-2 py-2 text-sm font-semibold text-primary [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">View details</span>
                      <span className="hidden group-open:inline">Hide details</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-open:rotate-90" aria-hidden="true" />
                    </summary>
                    <div className="mt-5 grid gap-6 sm:grid-cols-2">
                      <div>
                        <h4 className="font-semibold">What you&apos;ll do</h4>
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] marker:text-primary">
                          {job.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold">What we&apos;re looking for</h4>
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] marker:text-primary">
                          {job.requirements.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </details>
                </article>
              </Reveal>
            ))}

            {openJobs.length === 0 && (
              <p className="rounded-2xl bg-white p-8 text-center shadow-card">
                There are no open positions right now, but we&apos;re always happy to hear from talented people.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Hiring process */}
      <section className="section" aria-label="Hiring process">
        <div className="container">
          <SectionHeading
            label="Hiring Process"
            title="Simple, quick and transparent"
            description="Most candidates hear back within a week of applying."
          />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={0.06 * i}>
                <div className="card h-full p-7">
                  <div className="flex items-center justify-between">
                    <span className="icon-pop flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
                      <s.icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="text-3xl font-bold text-gray-200" aria-hidden="true">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-16 flex flex-col items-center gap-6 rounded-3xl bg-primary px-6 py-12 text-center sm:px-12">
            <span className="flex h-14 w-14 animate-float items-center justify-center rounded-2xl bg-white/15 text-white">
              <Smartphone className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-balance text-2xl font-bold text-white sm:text-3xl">Don&apos;t see the right role?</h2>
              <p className="mx-auto mt-3 max-w-xl text-primary-100">
                Send us your CV anyway. We&apos;re always looking for curious people who love building mobile products.
              </p>
            </div>
            <a
              href={`mailto:${site.contact.careersEmail}?subject=${encodeURIComponent("General application")}`}
              className={buttonClasses("white", "lg")}
            >
              Email {site.contact.careersEmail}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

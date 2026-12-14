import { ArrowRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/BlogCard";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { getLatestPosts } from "@/data/blog";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog",
  description: `Insights from the ${site.name} team on mobile apps, UI design, AI and building products for millions of users.`,
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = getLatestPosts();
  const categories = Array.from(new Set(getLatestPosts().map((p) => p.category)));

  return (
    <>
      <PageHero
        breadcrumb="Blog"
        label="Our Blog"
        title="Ideas from the team building your everyday apps"
        highlight="everyday apps"
        description="Stories, lessons and ideas on mobile apps, design and AI, straight from our product team in Surat."
      >
        <ul className="flex flex-wrap justify-center gap-2" aria-label="Topics">
          {categories.map((c) => (
            <li key={c} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-heading shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-0.5 hover:text-primary hover:ring-primary/30">
              {c}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="section pb-12 sm:pb-16" aria-label="Blog posts">
        <div className="container">
          {featured && (
            <Reveal>
              <BlogCard post={featured} headingLevel="h2" featured />
            </Reveal>
          )}

          {rest.length > 0 && (
            <>
              <div className="mb-8 mt-16 flex items-end justify-between gap-4 sm:mt-20">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">More articles</h2>
                <p className="text-sm">{rest.length + 1} articles in total</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
                {rest.map((post, i) => (
                  <Reveal key={post.slug} delay={0.06 * i} className="flex">
                    <BlogCard post={post} headingLevel="h3" />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Call to action */}
      <section className="pb-20 sm:pb-24" aria-labelledby="blog-cta">
        <div className="container">
          <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-700 px-6 py-12 text-center sm:px-12 sm:py-14">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-sky-300/20 blur-2xl" />
            <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 id="blog-cta" className="relative mt-5 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Have a topic you&apos;d like us to write about?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-pretty text-primary-100">
              Send us your questions about mobile apps, design or AI, and our team may answer them in a future post.
            </p>
            <ButtonLink href="/contact" variant="white" size="lg" className="relative mt-8">
              Get in Touch <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}

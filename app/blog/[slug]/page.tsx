import { ArrowLeft, ArrowRight, CalendarDays, ChevronRight, Clock, Facebook, MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog/BlogCard";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatPostDate, getLatestPosts, getPostBySlug, posts } from "@/data/blog";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/** Only the posts in data/blog.ts exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const base = buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const more = getLatestPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const url = `${site.url}/blog/${post.slug}`;
  const share = [
    { label: "Share on Facebook", icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { label: "Share on WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}` },
  ];
  const [lead, ...restOfFirst] = post.content[0]?.paragraphs ?? [];

  return (
    <>
      <article>
        {/* Header banner */}
        <div className="px-3 pt-6 sm:px-4 sm:pt-8">
          <header className="mx-auto max-w-6xl rounded-3xl bg-surface px-6 pb-40 pt-12 text-center sm:pb-56 sm:pt-16">
            <Reveal>
              <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-sm">
                <Link href="/" className="transition-colors hover:text-primary">Home</Link>
                <ChevronRight className="h-4 w-4 text-gray-400" aria-hidden="true" />
                <Link href="/blog" className="transition-colors hover:text-primary">Blog</Link>
              </nav>
              <p className="mt-6 inline-flex rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary ring-1 ring-primary/10">
                {post.category}
              </p>
              <h1 className="mx-auto mt-5 max-w-3xl text-balance text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[50px]">
                {post.title}
              </h1>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
                <span className="flex items-center gap-2.5 font-medium text-heading">
                  <span className="relative h-9 w-9 overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-gray-100">
                    <SafeImage src="/images/logo-mark.png" alt="" fill sizes="36px" className="object-contain p-1.5" fallbackClassName="rounded-full" />
                  </span>
                  {post.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" /> {post.readingTime}
                </span>
              </div>
            </Reveal>
          </header>
        </div>

        {/* Cover image, overlapping the banner */}
        <div className="container -mt-32 max-w-5xl sm:-mt-48">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-card-hover ring-1 ring-black/5">
            <SafeImage
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 95vw, 1000px"
              className="object-cover"
              fallbackClassName="rounded-3xl"
            />
          </div>
        </div>

        {/* Body */}
        <div className="container mt-12 max-w-5xl sm:mt-16">
          <div className="lg:grid lg:grid-cols-[64px_1fr] lg:gap-12">
            {/* Share (sticky on desktop) */}
            <aside aria-label="Share this post" className="mb-10 lg:mb-0">
              <div className="flex items-center gap-3 lg:sticky lg:top-32 lg:flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-heading lg:mb-1">Share</span>
                {share.map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-heading ring-1 ring-gray-100 transition hover:bg-primary hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </aside>

            <div className="max-w-3xl">
              <div className="space-y-12 text-[17px] leading-[1.85]">
                {post.content.map((section, i) => (
                  <section key={i}>
                    {section.heading && (
                      <h2 className="mb-5 flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-[28px]">
                        <span className="h-7 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        {section.heading}
                      </h2>
                    )}
                    <div className="space-y-5">
                      {i === 0 ? (
                        <>
                          {lead && <p className="text-lg font-medium leading-relaxed text-heading sm:text-xl">{lead}</p>}
                          {restOfFirst.map((p, j) => (
                            <p key={j}>{p}</p>
                          ))}
                        </>
                      ) : (
                        section.paragraphs.map((p, j) => <p key={j}>{p}</p>)
                      )}
                    </div>
                  </section>
                ))}
              </div>

              {/* Author / contact box */}
              <div className="mt-16 flex flex-col gap-6 rounded-3xl bg-surface p-7 sm:flex-row sm:items-center sm:p-8">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
                  <SafeImage src="/images/logo-mark.png" alt="" fill sizes="64px" className="object-contain p-2.5" fallbackClassName="rounded-2xl" />
                </span>
                <div className="flex-1">
                  <p className="text-lg font-bold text-heading">Written by the {site.name} team</p>
                  <p className="mt-1 text-[15px] leading-relaxed">
                    We design, build and grow our own Android &amp; iOS apps in {site.contact.address.city}. Have a question
                    about this post?
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-600 sm:self-center"
                >
                  Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <Link
                href="/blog"
                className="mt-8 inline-flex items-center gap-2 py-2 text-sm font-semibold text-primary transition-all hover:gap-3"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all articles
              </Link>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="section mt-16 border-t border-gray-100" aria-labelledby="more-posts">
          <div className="container">
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">Keep reading</p>
                <h2 id="more-posts" className="text-3xl font-bold tracking-tight sm:text-4xl">
                  More from our blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3 sm:inline-flex"
              >
                View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
              {more.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

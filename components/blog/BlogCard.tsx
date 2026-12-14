import { ArrowRight, ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import Link from "next/link";
import { SafeImage } from "@/components/ui/SafeImage";
import { formatPostDate, type BlogPost } from "@/data/blog";
import { cn } from "@/lib/utils";

type BlogCardProps = {
  post: BlogPost;
  headingLevel?: "h2" | "h3";
  /** Large horizontal layout for the newest post on the blog page */
  featured?: boolean;
};

export function BlogCard({ post, headingLevel = "h3", featured = false }: BlogCardProps) {
  const Heading = headingLevel;
  const href = `/blog/${post.slug}`;

  return (
    <article
      className={cn(
        "group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-card-hover",
        featured && "lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-center",
      )}
    >
      {/* Image */}
      <div className={cn("relative overflow-hidden", featured ? "aspect-[16/9] lg:self-center" : "aspect-[16/10]")}>
        <SafeImage
          src={post.image}
          alt=""
          fill
          priority={featured}
          sizes={featured ? "(max-width: 1024px) 95vw, 640px" : "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          fallbackClassName="rounded-none"
        />
      </div>

      {/* Text */}
      <div className={cn("flex flex-1 flex-col", featured ? "p-7 sm:p-10 lg:justify-center" : "p-6")}>
        {featured && (
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-primary">Latest article</p>
        )}
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <li className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">{post.category}</li>
          <li className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </li>
          <li className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
            {post.readingTime}
          </li>
        </ul>

        <Heading
          className={cn(
            "mt-3 font-bold leading-snug tracking-tight text-heading transition-colors group-hover:text-primary",
            featured ? "text-2xl sm:text-3xl lg:text-[32px] lg:leading-tight" : "line-clamp-2 text-lg",
          )}
        >
          {/* stretched link: the whole card is clickable */}
          <Link href={href} className="after:absolute after:inset-0 after:z-10 after:content-['']">
            {post.title}
          </Link>
        </Heading>

        <p className={cn("mt-3 leading-relaxed", featured ? "text-base sm:text-lg" : "line-clamp-2 text-[15px]")}>
          {post.excerpt}
        </p>

        <div className={cn("mt-auto flex items-center justify-between pt-6", !featured && "border-t border-gray-100 mt-5 pt-5")}>
          {featured ? (
            <span className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition group-hover:bg-primary-600">
              Read Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          ) : (
            <>
              <span className="text-sm font-semibold text-primary">Read More</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary transition group-hover:bg-primary group-hover:text-white">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

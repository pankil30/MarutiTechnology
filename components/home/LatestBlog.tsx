import { BlogCard } from "@/components/blog/BlogCard";
import { ButtonLink } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLatestPosts } from "@/data/blog";

export function LatestBlog() {
  return (
    <section className="section" aria-label="Latest blog posts">
      <div className="container">
        <SectionHeading label="Latest Blog" title="Our Blog Posts" highlight="Blog Posts" />
        <Reveal className="mt-12">
          <Carousel label="Latest blog posts" interval={5500}>
            {getLatestPosts(3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </Carousel>
        </Reveal>
        <div className="mt-8 text-center">
          <ButtonLink href="/blog" variant="outline">
            View All Posts
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

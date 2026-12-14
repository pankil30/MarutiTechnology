/**
 * Blog posts. Images live in /public/images/blog/.
 * `date` is ISO format (YYYY-MM-DD). `content` is a list of sections for the post page.
 */

export type BlogSection = {
  heading?: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  readingTime: string;
  /** Short topic label shown on cards and the post page */
  category: string;
  content: BlogSection[];
};

export const posts: BlogPost[] = [
  {
    slug: "building-mobile-apps-for-millions",
    title: "What We Learned Building Mobile Apps for Millions of Users",
    excerpt:
      "Lessons from launching 30+ Android & iOS apps: why small, focused products win and how we keep them fast at scale.",
    date: "2026-11-18",
    author: "Maruti Technology Team",
    image: "/images/blog/blog-1.jpg",
    readingTime: "6 min read",
    category: "Mobile Apps",
    content: [
      {
        paragraphs: [
          "When we launched our first app, we never imagined that our products would one day be used by more than three million people across 50+ countries. Along the way we learned that building for millions is less about big features and more about doing a few things exceptionally well.",
        ],
      },
      {
        heading: "Solve one problem, completely",
        paragraphs: [
          "Our most successful apps do one job and do it brilliantly. Whether it's scanning a document or freeing up storage, people want the shortest possible path from opening the app to getting the result.",
          "Every new feature has to earn its place. If it slows down the main task, it doesn't ship.",
        ],
      },
      {
        heading: "Performance is a feature",
        paragraphs: [
          "Many of our users are on mid-range or older devices with limited storage and patchy connections. We track app size, cold-start time and crash-free sessions on every release, and we treat a regression in any of them as a bug.",
        ],
      },
      {
        heading: "Listen to reviews",
        paragraphs: [
          "Store reviews are the most honest product feedback there is. Our team reads them every week, tags recurring themes and feeds them straight into the roadmap. Many of our best improvements started as a one-star review.",
        ],
      },
    ],
  },
  {
    slug: "ui-design-principles-for-everyday-apps",
    title: "5 UI Design Principles Behind Our Everyday Apps",
    excerpt:
      "Clarity over cleverness. Here are the design rules our in-house team follows to make apps that anyone can use in seconds.",
    date: "2026-10-27",
    author: "Design Team",
    image: "/images/blog/blog-2.jpg",
    readingTime: "5 min read",
    category: "UI/UX Design",
    content: [
      {
        paragraphs: [
          "Our apps are used by students, parents, professionals and grandparents. That range forces us to design for clarity first. These five principles guide every screen we ship.",
        ],
      },
      {
        heading: "1. One primary action per screen",
        paragraphs: ["Each screen has a single, obvious next step. Secondary options are available but never compete for attention."],
      },
      {
        heading: "2. Thumb-friendly layouts",
        paragraphs: ["Important controls live in the lower half of the screen, where they're easy to reach one-handed on large phones."],
      },
      {
        heading: "3. Familiar patterns",
        paragraphs: [
          "We follow Material Design on Android and Apple's Human Interface Guidelines on iOS, so our apps feel native and require no learning curve.",
        ],
      },
      {
        heading: "4. Accessible by default",
        paragraphs: ["Readable contrast, scalable text and screen-reader labels are part of our definition of done, not an afterthought."],
      },
      {
        heading: "5. Delight in the details",
        paragraphs: ["Small touches, like a smooth transition or a helpful empty state, turn a useful app into one people love to use."],
      },
    ],
  },
  {
    slug: "how-ai-is-changing-mobile-apps",
    title: "How AI Is Changing the Mobile Apps We Use Every Day",
    excerpt:
      "From smarter photo tools to instant text recognition, on-device AI is making apps faster, more private and more helpful.",
    date: "2026-09-30",
    author: "Engineering Team",
    image: "/images/blog/blog-3.jpg",
    readingTime: "7 min read",
    category: "AI",
    content: [
      {
        paragraphs: [
          "Artificial intelligence is no longer limited to big cloud platforms. Modern phones can run powerful models directly on the device, and that is quietly transforming everyday utility and creative apps.",
        ],
      },
      {
        heading: "On-device means private and fast",
        paragraphs: [
          "Running models on the phone keeps personal data on the device and removes the round trip to a server. Features like text recognition or background removal can happen in milliseconds, even offline.",
        ],
      },
      {
        heading: "Helpful, not flashy",
        paragraphs: [
          "The best AI features are the ones users barely notice: automatically straightening a scanned page, suggesting which duplicate photo to keep or improving a low-light picture with one tap.",
        ],
      },
      {
        heading: "Our approach",
        paragraphs: [
          "We add AI only where it clearly saves people time, we prefer on-device processing whenever possible, and we are transparent about how data is used. Responsible growth matters as much as new features.",
        ],
      },
    ],
  },
];

/** Posts sorted newest first. */
export function getLatestPosts(limit?: number) {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return limit ? sorted.slice(0, limit) : sorted;
}

export function getPostBySlug(slug: string) {
  return posts.find((p) => p.slug === slug);
}

/** Formats an ISO date as e.g. "November 18, 2026" (UTC, so server and browser agree). */
export function formatPostDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

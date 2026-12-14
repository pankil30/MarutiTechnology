/**
 * Open positions shown on the Careers page.
 * Add or remove roles here. Set `active: false` to hide a role without deleting it.
 */

export type Job = {
  slug: string;
  title: string;
  department: "Engineering" | "Design" | "Growth" | "Quality";
  type: "Full-time" | "Part-time" | "Internship";
  experience: string;
  location: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  active: boolean;
};

export const jobs: Job[] = [
  {
    slug: "senior-android-developer",
    title: "Senior Android Developer",
    department: "Engineering",
    type: "Full-time",
    experience: "3–5 years",
    location: "Surat (On-site)",
    description:
      "Own features end-to-end in apps used by millions. You'll build with Kotlin and Jetpack Compose and help shape our Android architecture.",
    responsibilities: [
      "Build and ship new features in Kotlin & Jetpack Compose",
      "Improve performance, crash-free rate and app size",
      "Integrate AdMob, Firebase and in-app billing",
      "Review code and mentor junior developers",
    ],
    requirements: [
      "3+ years of Android development",
      "Strong Kotlin, Coroutines and MVVM knowledge",
      "At least one live app on Google Play",
    ],
    active: true,
  },
  {
    slug: "ios-developer",
    title: "iOS Developer (SwiftUI)",
    department: "Engineering",
    type: "Full-time",
    experience: "2–4 years",
    location: "Surat (On-site)",
    description:
      "Craft beautiful native iPhone and iPad experiences with SwiftUI and ship them to a global audience on the App Store.",
    responsibilities: [
      "Develop features in Swift and SwiftUI",
      "Implement StoreKit subscriptions and analytics",
      "Collaborate closely with designers on polish and motion",
    ],
    requirements: [
      "2+ years of iOS development",
      "Solid SwiftUI and Combine/async-await experience",
      "Understanding of App Store review guidelines",
    ],
    active: true,
  },
  {
    slug: "flutter-developer",
    title: "Flutter Developer",
    department: "Engineering",
    type: "Full-time",
    experience: "1–3 years",
    location: "Surat (On-site)",
    description:
      "Build cross-platform games and utility apps with Flutter, from prototype to launch.",
    responsibilities: [
      "Build cross-platform apps with Flutter & Dart",
      "Integrate Firebase, ads and analytics SDKs",
      "Write clean, testable code",
    ],
    requirements: [
      "1+ year of Flutter experience",
      "Good understanding of state management (Bloc/Riverpod)",
    ],
    active: true,
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    type: "Full-time",
    experience: "1–3 years",
    location: "Surat (On-site)",
    description:
      "Design simple, delightful mobile experiences and store creatives that convert.",
    responsibilities: [
      "Design app flows, UI and micro-interactions in Figma",
      "Create store screenshots and promo graphics",
      "Run quick user tests and iterate",
    ],
    requirements: ["Strong mobile UI portfolio", "Proficiency in Figma"],
    active: true,
  },
  {
    slug: "aso-executive",
    title: "ASO & Growth Executive",
    department: "Growth",
    type: "Full-time",
    experience: "1–2 years",
    location: "Surat (On-site)",
    description:
      "Grow our apps' visibility and downloads across 50+ countries through ASO, experiments and data.",
    responsibilities: [
      "Keyword research and store listing optimization",
      "A/B test icons, screenshots and descriptions",
      "Track installs, retention and ratings",
    ],
    requirements: ["Hands-on ASO experience", "Comfortable with analytics tools"],
    active: true,
  },
  {
    slug: "android-intern",
    title: "Android Developer Intern",
    department: "Engineering",
    type: "Internship",
    experience: "Freshers",
    location: "Surat (On-site)",
    description:
      "A 6-month paid internship where you'll learn by shipping real features to real users.",
    responsibilities: ["Build small features and fix bugs", "Learn our release and QA process"],
    requirements: ["Basic Kotlin or Java knowledge", "Eagerness to learn"],
    active: true,
  },
];

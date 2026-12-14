/**
 * Testimonials from people who use our apps.
 * Replace these samples with genuine reviews (and photos in /public/images/reviews/).
 * Describe what the user did, but never name a specific app.
 */

export type Review = {
  name: string;
  location: string;
  photo: string;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Daniel Roberts",
    location: "United States",
    photo: "/images/reviews/user-1.jpg",
    text: "I cleaned up gigabytes of duplicate photos in a couple of minutes. Simple, fast and it shows everything before deleting.",
  },
  {
    name: "Ananya Kapoor",
    location: "India",
    photo: "/images/reviews/user-2.jpg",
    text: "I scan all my college notes and receipts on my phone now. The documents come out sharp and are easy to share.",
  },
  {
    name: "Lucas Martins",
    location: "Brazil",
    photo: "/images/reviews/user-3.jpg",
    text: "My daily puzzle break! Clean design, no clutter and it works perfectly offline on my commute.",
  },
  {
    name: "Sophie Turner",
    location: "United Kingdom",
    photo: "/images/reviews/user-4.jpg",
    text: "Editing my photos takes seconds now. The tools are powerful but still really easy to understand.",
  },
  {
    name: "Ahmed Saleh",
    location: "Egypt",
    photo: "/images/reviews/user-5.jpg",
    text: "Scanning QR codes at shops and restaurants is instant. Lightweight, reliable and it never gets in my way.",
  },
  {
    name: "Emily Watson",
    location: "Australia",
    photo: "/images/reviews/user-6.jpg",
    text: "Keeping my files organized on both my iPhone and iPad is finally easy. Regular updates keep making it better.",
  },
];

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { chatLink } from "@/data/site";

/** Floating round chat button: opens WhatsApp when a number is set in site.ts, otherwise the contact page. */
export function ChatButton() {
  const { href, external } = chatLink();
  const className =
    "group fixed bottom-5 right-5 z-40 flex h-14 w-14 animate-bounce-in items-center justify-center rounded-full bg-primary [animation-delay:1.2s] text-white shadow-[0_10px_30px_-6px_rgba(26,115,232,0.6)] transition hover:-translate-y-0.5 hover:bg-primary-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:bottom-6 sm:right-6";
  const icon = (
    <>
      <span aria-hidden="true" className="absolute inset-0 -z-10 animate-pulse-ring rounded-full bg-primary/50" />
      <MessageCircle className="h-6 w-6 group-hover:animate-wiggle" />
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className={className}>
      {icon}
    </a>
  ) : (
    <Link href={href} aria-label="Contact us" className={className}>
      {icon}
    </Link>
  );
}

import { ArrowLeft, Mail } from "lucide-react";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Page Not Found",
  description: "The page you are looking for doesn't exist or has moved.",
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24">
      <div className="container text-center">
        <p className="text-8xl font-bold tracking-tight text-primary sm:text-9xl">404</p>
        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-lg">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="lg">
            <Mail className="h-4 w-4" /> Contact Us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

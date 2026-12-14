import { Star } from "lucide-react";

/** Five filled orange stars. */
export function Stars({ count = 5 }: { count?: number }) {
  return (
    <span className="flex gap-0.5 text-star" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
      ))}
    </span>
  );
}

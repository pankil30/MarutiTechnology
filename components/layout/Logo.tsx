import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** "light" = navy logo for light backgrounds, "dark" = white logo for dark backgrounds */
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

/** Company logo linking home. Intrinsic ratio ≈ 904×208. */
export function Logo({ variant = "light", className, priority }: LogoProps) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className={cn("inline-flex shrink-0 items-center", className)}>
      <Image
        src={variant === "dark" ? site.logo.dark : site.logo.light}
        alt={site.name}
        width={904}
        height={208}
        priority={priority}
        sizes="180px"
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  );
}

"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type SafeImageProps = Omit<ImageProps, "onError"> & {
  /** Extra classes for the gray placeholder box shown when the image is missing. */
  fallbackClassName?: string;
};

/**
 * next/image that shows a plain light-gray rounded box when the file is missing or fails to load.
 * With `fill`, the parent must be `relative` and have a size (e.g. an aspect-ratio class).
 */
export function SafeImage({ alt, className, fallbackClassName, fill, ...props }: SafeImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // The image may fail before React hydrates (so onError never fires) — check once mounted.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <span
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn("block rounded-2xl bg-gray-200", fill && "absolute inset-0", className, fallbackClassName)}
      />
    );
  }

  return <Image ref={ref} alt={alt} fill={fill} className={className} onError={() => setFailed(true)} {...props} />;
}

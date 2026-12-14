"use client";

import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";

/** Client-side providers: honours the OS "reduce motion" setting and mounts the toast container. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <Toaster position="top-center" richColors closeButton />
    </MotionConfig>
  );
}

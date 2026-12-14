"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Header gets a frosted, tighter look once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever the route changes.
  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [pathname]);

  // Escape closes any open menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scroll while the mobile drawer is open.
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  /** In-page anchors (e.g. /about#qa-testing) never count as the active page. */
  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        className="sticky top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4"
      >
        <header
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-2xl px-4 ring-1 transition-all duration-300 sm:px-6",
            scrolled
              ? "bg-white/80 py-2 shadow-card-hover ring-gray-200/70 backdrop-blur-xl"
              : "bg-white py-3 shadow-header ring-gray-100",
          )}
        >
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Logo priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((item) => {
                const active = isActive(item.href) || !!item.children?.some((c) => isActive(c.href));
                if (!item.children) {
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group relative rounded-lg px-4 py-2 text-[15px] font-medium transition-colors",
                          active ? "text-primary" : "text-heading hover:text-primary",
                        )}
                      >
                        {item.label}
                        {active ? (
                          <motion.span
                            layoutId="nav-underline"
                            className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-primary"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        ) : (
                          <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-primary/60 transition-transform duration-300 group-hover:scale-x-100" />
                        )}
                      </Link>
                    </li>
                  );
                }
                const open = openMenu === item.label;
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(item.label)}
                    onMouseLeave={() => setOpenMenu(null)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-haspopup="true"
                      onClick={() => setOpenMenu(open ? null : item.label)}
                      className={cn(
                        "flex items-center gap-1 rounded-lg px-4 py-2 text-[15px] font-medium transition-colors",
                        active || open ? "text-primary" : "text-heading hover:text-primary",
                      )}
                    >
                      {item.label}
                      <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
                    </button>
                    <AnimatePresence>
                      {open && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          style={{ transformOrigin: "top left" }}
                          className="absolute left-0 top-full pt-3"
                        >
                          <ul className="min-w-[230px] rounded-xl bg-white p-2 shadow-card-hover ring-1 ring-gray-100">
                            {item.children.map((child, ci) => (
                              <motion.li
                                key={child.href}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.03 + ci * 0.04 }}
                              >
                                <Link
                                  href={child.href}
                                  onClick={() => setOpenMenu(null)}
                                  aria-current={isActive(child.href) ? "page" : undefined}
                                  className={cn(
                                    "block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors hover:bg-primary-50 hover:text-primary",
                                    isActive(child.href) ? "text-primary" : "text-heading",
                                  )}
                                >
                                  {child.label}
                                </Link>
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary lg:hidden"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>
      </motion.div>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="overlay"
              className="fixed inset-0 z-[60] bg-heading/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white px-5 pb-8 pt-5 shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-heading"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-8">
                <ul className="divide-y divide-gray-100">
                  {site.nav.map((item, ni) => {
                    if (!item.children) {
                      return (
                        <motion.li
                          key={item.label}
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.08 + ni * 0.05 }}
                        >
                          <Link
                            href={item.href}
                            aria-current={isActive(item.href) ? "page" : undefined}
                            className={cn(
                              "block py-4 text-base font-semibold",
                              isActive(item.href) ? "text-primary" : "text-heading",
                            )}
                          >
                            {item.label}
                          </Link>
                        </motion.li>
                      );
                    }
                    const isOpen = expanded === item.label;
                    const panelId = `mobile-${item.label.toLowerCase().replace(/\s+/g, "-")}`;
                    return (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + ni * 0.05 }}
                      >
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : item.label)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex w-full items-center justify-between py-4 text-base font-semibold text-heading"
                        >
                          {item.label}
                          <ChevronDown className={cn("h-5 w-5 text-body transition-transform", isOpen && "rotate-180 text-primary")} />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.ul
                              id={panelId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={() => setDrawerOpen(false)}
                                    className={cn(
                                      "mb-1 block rounded-lg px-4 py-2.5 text-sm font-medium",
                                      isActive(child.href) ? "bg-primary-50 text-primary" : "text-body hover:bg-gray-50",
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-auto space-y-4 pt-8">
                <ButtonLink href="/contact" size="lg" className="w-full">
                  Get in Touch <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 text-sm text-body">
                  <Mail className="h-4 w-4 text-primary" /> {site.contact.email}
                </a>
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-sm text-body">
                  <Phone className="h-4 w-4 text-primary" /> {site.contact.phone}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

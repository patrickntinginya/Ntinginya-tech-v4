"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { navItems } from "@/config/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

const desktopNavGroups = [
  {
    label: "Products",
    hrefs: ["/products", "/apps"],
  },
  {
    label: "Expertise",
    hrefs: ["/solutions", "/agriculture", "/masterclass", "/r-and-d", "/network"],
  },
  {
    label: "Insights",
    hrefs: ["/news", "/innovation", ...navItems.filter((item) => item.href.startsWith("/news?")).map((item) => item.href)],
  },
  {
    label: "Company",
    hrefs: ["/about", "/contact"],
  },
];

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the menu after navigating.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      document.querySelectorAll<HTMLDetailsElement>(".site-nav-menu[open]").forEach((menu) => {
        if (!menu.contains(event.target as Node)) menu.open = false;
      });
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") document.querySelectorAll<HTMLDetailsElement>(".site-nav-menu[open]").forEach((menu) => { menu.open = false; });
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, []);

  // While the mobile menu is open: Escape closes it and the page behind does not scroll.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="border-b border-deep/10 bg-paper/90 backdrop-blur-xl">
        <Container className="flex h-[4.5rem] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {desktopNavGroups.map((group) => {
                const active = group.hrefs.some((href) => isActive(pathname, href));
                const links = group.hrefs.map((href) => navItems.find((item) => item.href === href)).filter((item) => item !== undefined);
                return (
                  <li key={group.label} className="relative">
                    <details className="site-nav-menu group">
                      <summary className={cn(
                        "flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-full px-4 font-sans text-sm font-medium transition-colors [&::-webkit-details-marker]:hidden",
                        active ? "bg-deep/5 text-deep" : "text-deep/75 hover:bg-deep/5 hover:text-deep",
                      )}>
                        {group.label}
                        <span aria-hidden="true" className="text-[0.65rem] text-deep/50 transition-transform group-open:rotate-180">⌄</span>
                      </summary>
                      <ul className="site-nav-panel absolute right-0 top-full z-50 mt-3 min-w-64 rounded-2xl border border-deep/10 bg-paper p-2 shadow-lift">
                        {links.map((item) => (
                          <li key={item.href}>
                            <Link href={item.href} className="flex min-h-11 items-center justify-between rounded-xl px-3 font-sans text-sm font-medium text-deep/80 transition-colors hover:bg-mist hover:text-deep">
                              {item.label}
                              <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-field-700" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/search"
              aria-label="Search the site"
              className="grid h-11 w-11 place-items-center rounded-full text-deep/75 transition-colors hover:bg-deep/5 hover:text-deep"
            >
              <Search aria-hidden="true" className="h-5 w-5" />
            </Link>
            <Link href="/contact" className="hidden min-h-11 items-center gap-2 rounded-full bg-deep px-5 font-sans text-sm font-semibold text-white transition-colors hover:bg-field-800 sm:inline-flex">
              Let&apos;s talk <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-deep/15 text-deep transition-colors hover:bg-deep/5 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </div>

      {/* Sits outside the blurred bar so `fixed` positioning is relative to the viewport. */}
      {open ? (
        <div
          id="mobile-menu"
          className="site-mobile-menu fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-paper lg:hidden"
        >
          <Container className="py-6">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-deep/10 border-y border-deep/10">
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-14 items-center justify-between font-sans text-xl font-semibold",
                          active ? "text-field-700" : "text-deep",
                        )}
                      >
                        {item.label}
                        {active ? <span className="h-2 w-2 rounded-full bg-maize-500" aria-hidden="true" /> : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

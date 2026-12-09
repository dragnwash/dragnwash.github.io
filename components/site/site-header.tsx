"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import type { PrimaryNavItem } from "@/content/registry";
import { supplementalMoreLinks } from "@/content/navigation-links";
import { assetPath, routePath } from "@/lib/urls";

export function SiteHeader({ items }: { items: PrimaryNavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Slug of the currently expanded dropdown, desktop and mobile tracked
  // separately so the two layouts never share a boolean or a menu id.
  const [activeDesktopMenu, setActiveDesktopMenu] = useState<string | null>(null);
  const [activeMobileMenu, setActiveMobileMenu] = useState<string | null>(null);
  const desktopNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setActiveDesktopMenu(null);
        setActiveMobileMenu(null);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!desktopNavRef.current?.contains(event.target as Node)
        && !(event.target as Element).closest("[aria-controls=primary-navigation]")) {
        setActiveDesktopMenu(null);
        setActiveMobileMenu(null);
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function closeAll() {
    setOpen(false);
    setActiveDesktopMenu(null);
    setActiveMobileMenu(null);
  }

  const linkClass =
    "site-nav-link inline-flex min-h-11 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap px-2.5 py-2 text-sm font-bold text-muted-foreground transition hover:bg-secondary hover:text-foreground aria-[current=page]:text-primary data-[active=true]:text-primary";
  const moreSlugs = new Set(["controls-and-tools", "vr-mod", "how-to-escape"]);
  const navigationItems: PrimaryNavItem[] = [
    ...items.filter((item) => !moreSlugs.has(item.slug)),
    {
      kind: "menu",
      label: "More",
      slug: "more",
      children: [
        ...items.filter((item) => item.kind === "link" && moreSlugs.has(item.slug))
          .map((item) => ({ label: item.label, slug: item.slug })),
        ...supplementalMoreLinks,
      ],
    },
  ];

  return (
    <header className="site-header relative sticky top-0 z-50">
      <div className="site-container flex h-16 items-center justify-between gap-3 sm:gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3" onClick={closeAll}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(siteConfig.assets.logo)}
            alt={`${siteConfig.shortName} logo`}
            width={36}
            height={36}
            className="h-9 w-9 rounded-theme object-cover"
          />
          <span className="truncate text-base font-black tracking-tight text-foreground sm:text-lg">
            {siteConfig.shortName}
          </span>
        </Link>

        <button
          type="button"
          className="site-nav-toggle min-h-11 min-w-11 border border-border p-2 text-foreground xl:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          id="primary-navigation"
          ref={desktopNavRef}
          aria-label="Primary navigation"
          className={`site-nav ${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-1 max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border p-4 shadow-theme xl:max-h-none xl:overflow-visible xl:static xl:flex xl:flex-row xl:flex-nowrap xl:items-center xl:justify-end xl:gap-0.5 xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}
        >
          {navigationItems.map((item) => {
            if (item.kind === "link") {
              return (
                <Link key={item.slug} href={routePath(item.slug)} className={linkClass} aria-current={pathname === routePath(item.slug) ? "page" : undefined} onClick={closeAll}>
                  {item.label}
                </Link>
              );
            }

            const desktopMenuId = `nav-menu-${item.slug}-desktop`;
            const mobileMenuId = `nav-menu-${item.slug}-mobile`;
            const desktopOpen = activeDesktopMenu === item.slug;
            const mobileOpen = activeMobileMenu === item.slug;
            // Marks the group that contains the current page.
            const groupActive = item.children.some((child) => pathname === routePath(child.slug));

            return (
              <div key={item.slug} className="site-nav-menu">
                <div className="hidden xl:block relative">
                  <button
                    type="button"
                    className={`${linkClass} inline-flex items-center gap-1`}
                    data-active={groupActive}
                    aria-expanded={desktopOpen}
                    aria-controls={desktopMenuId}
                    aria-haspopup="true"
                    onClick={() => setActiveDesktopMenu(desktopOpen ? null : item.slug)}
                  >
                    {item.label}
                    <ChevronDown size={14} aria-hidden="true" className={desktopOpen ? "rotate-180" : undefined} />
                  </button>
                  <div
                    id={desktopMenuId}
                    hidden={!desktopOpen}
                    className="site-nav-dropdown absolute right-0 top-full z-50 mt-1 min-w-[12.5rem] rounded-[calc(var(--radius)*.55)] border border-border bg-card p-1 shadow-theme"
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.slug}
                        href={routePath(child.slug)}
                        aria-current={pathname === routePath(child.slug) ? "page" : undefined}
                        className="flex min-h-11 items-center aria-[current=page]:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary whitespace-nowrap rounded-[calc(var(--radius)*.4)] px-3 py-2 text-sm font-bold text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                        onClick={closeAll}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="xl:hidden">
                  <button
                    type="button"
                    className="site-nav-link flex min-h-11 w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary items-center justify-between px-2.5 py-2 text-sm font-bold text-muted-foreground transition hover:bg-secondary hover:text-foreground data-[active=true]:text-primary"
                    data-active={groupActive}
                    aria-expanded={mobileOpen}
                    aria-controls={mobileMenuId}
                    onClick={() => setActiveMobileMenu(mobileOpen ? null : item.slug)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={16} aria-hidden="true" className={mobileOpen ? "rotate-180" : undefined} />
                  </button>
                  <div id={mobileMenuId} hidden={!mobileOpen} className="ml-2 mt-1 space-y-1 border-l border-border pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.slug}
                        href={routePath(child.slug)}
                        aria-current={pathname === routePath(child.slug) ? "page" : undefined}
                        className="site-nav-link flex min-h-11 items-center aria-[current=page]:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary px-2.5 py-2 text-sm font-bold text-muted-foreground transition hover:bg-secondary hover:text-foreground"
                        onClick={closeAll}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

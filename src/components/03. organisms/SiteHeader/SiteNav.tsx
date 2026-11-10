"use client";
// SiteNav — the header's page links; client-only so it can mark the current page (aria-current).
import NextLink from "next/link";
import { usePathname } from "next/navigation";

export const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/teaching", label: "Teaching" },
  { href: "/contact", label: "Contact" }
] as const;

export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main">
      <ul>
        {NAV_ITEMS.map(({ href, label }) => (
          <li key={href}>
            <NextLink
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="underline-offset-4 hover:underline aria-[current=page]:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              {label}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

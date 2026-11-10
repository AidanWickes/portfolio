// SiteHeader — shared top grid on every page: name (home link) | — | nav | year.
// Overlays the page (absolute) with white text + mix-blend-difference, so it reads light on
// the dark home Hero and dark on light pages without per-page props.
// Mobile: two columns (name | nav), year hidden.
import NextLink from "next/link";

import { SiteNav } from "./SiteNav";

export function SiteHeader({ name }: { name: string }) {
  return (
    <header className="absolute inset-x-0 top-0 z-10 grid grid-cols-2 gap-6 p-6 text-sm leading-snug text-white mix-blend-difference sm:grid-cols-4 sm:text-base">
      <NextLink
        href="/"
        className="self-start underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        {name}
      </NextLink>
      <div className="hidden sm:block" />
      <SiteNav />
      <p className="hidden text-right sm:block">©{new Date().getFullYear()}</p>
    </header>
  );
}

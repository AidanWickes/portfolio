// SiteHeader — shared top grid on every page, modelled on helloshivam.com:
//   desktop (sm+): name + tagline | status | nav | year   (4 columns, ~24px, tight leading)
//   mobile:        name + tagline across, then nav (left) and year (right); status hidden
// Overlays the page (absolute) with white text + mix-blend-difference, so it reads light on
// the dark home Hero and dark on light pages without per-page props.
import NextLink from "next/link";

import { SiteNav } from "./SiteNav";

export interface SiteHeaderProps {
  name: string;
  /** Lines under the name, e.g. ["Lecturer,", "Assessor,", "& Teacher."] */
  tagline: string[];
  /** Second-column lines, e.g. ["Currently teaching at", "South Devon College"] */
  status: string[];
}

const lines = (items: string[]) =>
  items.map((line) => (
    <span key={line} className="block">
      {line}
    </span>
  ));

export function SiteHeader({ name, tagline, status }: SiteHeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-10 grid grid-cols-2 gap-x-6 gap-y-6 p-6 text-lg leading-[1.1] text-white mix-blend-difference sm:grid-cols-4 sm:text-xl lg:text-2xl">
      <div className="col-span-2 sm:col-span-1">
        <NextLink
          href="/"
          className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          {name}
        </NextLink>
        {lines(tagline)}
      </div>
      <p className="hidden sm:block">{lines(status)}</p>
      <SiteNav />
      <p className="self-end text-right sm:self-start">
        ©{new Date().getFullYear()}
      </p>
    </header>
  );
}

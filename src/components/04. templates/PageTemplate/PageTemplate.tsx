// PageTemplate — shared layout for inner pages (About, Projects, Teaching, Contact).
// No visible page title (like the reference site): the h1 is screen-reader only, and the page
// opens with the intro in the same ~24px type as the header. Children inherit that type scale.
// px-6 and the top padding line content up with the absolute SiteHeader.
export interface PageTemplateProps {
  /** Screen-reader-only h1, usually the nav label */
  title: string;
  intro?: string;
  children?: React.ReactNode;
}

export function PageTemplate({ title, intro, children }: PageTemplateProps) {
  return (
    <main className="px-6 pt-72 pb-24">
      <div className="flex max-w-3xl flex-col gap-12 text-lg leading-[1.15] sm:text-xl lg:text-2xl">
        <h1 className="sr-only">{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </main>
  );
}

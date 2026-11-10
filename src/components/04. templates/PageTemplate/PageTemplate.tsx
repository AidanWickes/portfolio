// PageTemplate — shared layout for inner pages (About, Projects, Teaching, Contact):
// top padding clears the absolute SiteHeader; px-6 matches the header so everything shares
// one left edge. Page-level SectionHeading (h1), then content capped at max-w-5xl.
import { SectionHeading } from "@/components/02. molecules/SectionHeading/SectionHeading";

export interface PageTemplateProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageTemplate({
  title,
  description,
  children
}: PageTemplateProps) {
  return (
    <main className="px-6 pt-40 pb-24 sm:pt-48">
      <div className="flex max-w-5xl flex-col gap-16">
        <SectionHeading level="h1" title={title} description={description} />
        {children}
      </div>
    </main>
  );
}

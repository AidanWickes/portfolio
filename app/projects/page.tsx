import type { Metadata } from "next";

import { PageTemplate } from "@/components/04. templates/PageTemplate/PageTemplate";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <PageTemplate
      title="Projects"
      description="Things I've designed and built."
    />
  );
}

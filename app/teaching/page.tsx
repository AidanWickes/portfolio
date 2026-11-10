import type { Metadata } from "next";

import { PageTemplate } from "@/components/04. templates/PageTemplate/PageTemplate";

export const metadata: Metadata = { title: "Teaching" };

export default function TeachingPage() {
  return (
    <PageTemplate
      title="Teaching"
      description="BTEC Level 2 and 3, and FdSc Computing at Levels 4 and 5."
    />
  );
}

import type { Metadata } from "next";

import { PageTemplate } from "@/components/04. templates/PageTemplate/PageTemplate";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageTemplate
      title="About"
      description="Computing lecturer and assessor at South Devon College in Torquay, Devon."
    />
  );
}

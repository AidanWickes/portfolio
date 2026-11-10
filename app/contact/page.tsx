import type { Metadata } from "next";

import { PageTemplate } from "@/components/04. templates/PageTemplate/PageTemplate";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <PageTemplate title="Contact" intro="Get in touch." />;
}

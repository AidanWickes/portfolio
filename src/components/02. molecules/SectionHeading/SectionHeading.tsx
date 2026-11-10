// SectionHeading — opener for each page section (About, Projects, Teaching, Contact).
// Composes: 2px Divider (every section opens with one) + mono eyebrow label
// (plain section name, e.g. "Projects") + Fraunces Heading + optional muted intro Text.
// `level` sets the heading element (default h2: the hero owns the page's only h1).
import { Divider } from "@/components/01. atoms/Divider/Divider";
import { Heading } from "@/components/01. atoms/typography/Heading/Heading";
import { Text } from "@/components/01. atoms/typography/Text/Text";
import type { HeadingLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: HeadingLevel;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  level = "h2",
  className
}: SectionHeadingProps) {
  return (
    <header className={cn("flex flex-col gap-3", className)}>
      <Divider className="mb-3" />
      {eyebrow && (
        <Text
          as="span"
          size="sm"
          weight="semibold"
          color="muted"
          className="font-mono tracking-wider uppercase"
        >
          {eyebrow}
        </Text>
      )}
      <Heading as={level}>{title}</Heading>
      {description && (
        <Text size="lg" color="muted" className="max-w-prose">
          {description}
        </Text>
      )}
    </header>
  );
}

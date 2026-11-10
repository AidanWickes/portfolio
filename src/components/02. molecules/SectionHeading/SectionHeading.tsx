// SectionHeading — opener for each page section (About, Projects, Teaching, Contact).
// Composes: mono eyebrow label (plain name, e.g. "Projects") + Fraunces Heading + optional
// muted intro Text. `level` sets the heading element (default h2; pages pass "h1").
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
      {eyebrow && (
        <Text
          as="span"
          size="sm"
          weight="semibold"
          color="muted"
          className="font-mono"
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

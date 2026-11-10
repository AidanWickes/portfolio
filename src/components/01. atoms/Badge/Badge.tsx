// Badge — static label for tech stack, categories or status (e.g. on project cards).
// Brutalist: square, 2px border, mono uppercase. No shadow, so it never looks clickable
// (hard shadows are reserved for interactive Button/Link).
// Variants: primary, secondary, outline (names match Button/Link)
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

const badge = cva({
  base: "inline-flex items-center border-2 border-foreground px-2 py-0.5 font-mono text-xs font-bold tracking-wider uppercase",
  variants: {
    variant: {
      primary: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      outline: "bg-transparent text-foreground"
    }
  },
  defaultVariants: {
    variant: "primary"
  }
});

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badge> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badge({ variant }), className)} {...props} />;
}

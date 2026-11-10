// Badge — static pill label for tech stack, categories or status (e.g. on project cards).
// Variants: primary, secondary, outline (names match Button/Link)
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

const badge = cva({
  base: "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
  variants: {
    variant: {
      primary: "border-primary bg-primary text-primary-foreground",
      secondary: "border-transparent bg-secondary text-secondary-foreground",
      outline: "border-border bg-transparent text-foreground"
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

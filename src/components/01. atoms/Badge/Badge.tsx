// Badge — inline label for status, categories, or tags.
// Variants: default, secondary, outline, destructive
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

const badge = cva({
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      outline: "border border-border text-foreground bg-transparent",
      destructive: "bg-destructive text-destructive-foreground"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badge> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badge({ variant }), className)} {...props} />;
}

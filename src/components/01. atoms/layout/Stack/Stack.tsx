// Stack — flexbox layout helper for vertical or horizontal spacing.
// Use `direction` for axis and `gap` for spacing between children.
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

const stack = cva({
  base: "flex",
  variants: {
    direction: {
      col: "flex-col",
      row: "flex-row"
    },
    gap: {
      none: "gap-0",
      xs: "gap-1",
      sm: "gap-2",
      md: "gap-4",
      lg: "gap-6",
      xl: "gap-8",
      "2xl": "gap-12"
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
      baseline: "items-baseline"
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around"
    }
  },
  defaultVariants: {
    direction: "col",
    gap: "md",
    align: "stretch",
    justify: "start"
  }
});

export interface StackProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof stack> {
  as?: React.ElementType;
}

export function Stack({
  as: Tag = "div",
  direction,
  gap,
  align,
  justify,
  className,
  ...props
}: StackProps) {
  return (
    <Tag
      className={cn(stack({ direction, gap, align, justify }), className)}
      {...props}
    />
  );
}

// Container — centered max-width layout wrapper with responsive padding.
// Use `size` to control the max-width breakpoint.
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

const container = cva({
  base: "mx-auto w-full px-4 sm:px-6 lg:px-8",
  variants: {
    size: {
      sm: "max-w-3xl",
      md: "max-w-5xl",
      lg: "max-w-7xl",
      full: "max-w-full"
    }
  },
  defaultVariants: {
    size: "lg"
  }
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof container> {
  as?: React.ElementType;
}

export default function Container({
  as: Tag = "div",
  size,
  className,
  ...props
}: ContainerProps) {
  return <Tag className={cn(container({ size }), className)} {...props} />;
}

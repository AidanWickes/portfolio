// Heading — semantic heading with decoupled visual size.
// Use `as` to control the DOM element (h1–h6) and `size` for visual scale.
import { cva, type VariantProps } from "cva";

import type { HeadingLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

const heading = cva({
  base: "font-semibold tracking-tight text-foreground",
  variants: {
    size: {
      "4xl": "text-4xl leading-tight",
      "3xl": "text-3xl leading-tight",
      "2xl": "text-2xl leading-snug",
      xl: "text-xl leading-snug",
      lg: "text-lg leading-normal",
      md: "text-base leading-normal"
    }
  },
  defaultVariants: {
    size: "2xl"
  }
});

const defaultSizeMap: Record<
  HeadingLevel,
  VariantProps<typeof heading>["size"]
> = {
  h1: "4xl",
  h2: "3xl",
  h3: "2xl",
  h4: "xl",
  h5: "lg",
  h6: "md"
};

export interface HeadingProps
  extends
    React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof heading> {
  as?: HeadingLevel;
}

export function Heading({
  as: Tag = "h2",
  size,
  className,
  ...props
}: HeadingProps) {
  const resolvedSize = size ?? defaultSizeMap[Tag];
  return (
    <Tag
      className={cn(heading({ size: resolvedSize }), className)}
      {...props}
    />
  );
}

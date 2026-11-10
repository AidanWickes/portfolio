// Heading — Host Grotesk heading (regular weight, tight tracking) with decoupled visual size.
// Use `as` to control the DOM element (h1–h6) and `size` for visual scale.
// Size keys are the mobile size; 4xl–2xl step up at sm/lg breakpoints.
import { cva, type VariantProps } from "cva";

import type { HeadingLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

const heading = cva({
  base: "font-sans font-normal tracking-tight text-balance text-foreground",
  variants: {
    size: {
      "4xl": "text-4xl leading-none sm:text-6xl lg:text-7xl",
      "3xl": "text-3xl leading-none sm:text-4xl lg:text-5xl",
      "2xl": "text-2xl leading-tight sm:text-3xl",
      xl: "text-xl leading-tight",
      lg: "text-lg leading-snug",
      md: "text-base leading-snug"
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

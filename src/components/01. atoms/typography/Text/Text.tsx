// Text — body copy and inline text with size, weight, and color variants.
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

const text = cva({
  base: "",
  variants: {
    size: {
      xs: "text-xs leading-4",
      sm: "text-sm leading-5",
      md: "text-base leading-6",
      lg: "text-lg leading-7"
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold"
    },
    color: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      inherit: "text-inherit"
    }
  },
  defaultVariants: {
    size: "md",
    weight: "normal",
    color: "default"
  }
});

type TextTag = "p" | "span" | "div" | "label" | "strong" | "em";

export interface TextProps
  extends
    Omit<React.HTMLAttributes<HTMLElement>, "color">,
    VariantProps<typeof text> {
  as?: TextTag;
}

export function Text({
  as: Tag = "p",
  size,
  weight,
  color,
  className,
  ...props
}: TextProps) {
  const Component = Tag as "p";
  return (
    <Component
      className={cn(text({ size, weight, color }), className)}
      {...(props as React.HTMLAttributes<HTMLParagraphElement>)}
    />
  );
}

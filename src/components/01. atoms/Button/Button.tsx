// Button — minimal pill action: 1px border or solid fill, Host Grotesk medium label.
// Hover shifts the fill colour; no shadows or movement.
// Variants: primary (ink fill), secondary (subtle fill), outline (hairline), ghost (text only)
// Sizes: sm, md, lg (md and lg meet the 44px touch target)
// buttonVariants is exported so Link can render the same look as an <a>.
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

export const buttonVariants = cva({
  base: [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border font-medium",
    "motion-safe:transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0"
  ],
  variants: {
    variant: {
      primary:
        "border-primary bg-primary text-primary-foreground hover:bg-primary/85",
      secondary:
        "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/70",
      outline:
        "border-border bg-transparent text-foreground hover:border-foreground",
      ghost: "border-transparent bg-transparent text-foreground hover:bg-accent"
    },
    size: {
      sm: "h-9 px-4 text-sm",
      md: "h-11 px-5 text-sm",
      lg: "h-12 px-6 text-base"
    }
  },
  defaultVariants: {
    variant: "primary",
    size: "md"
  }
});

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

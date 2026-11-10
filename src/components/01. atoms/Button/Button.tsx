// Button — brutalist action: square, 2px border, hard offset shadow.
// Hover shrinks the shadow, press flattens it (the button "sinks" into the page).
// Variants: primary, secondary, outline, ghost (ghost has no border/shadow)
// Sizes: sm, md, lg (md and lg meet the 44px touch target)
// buttonVariants is exported so Link can render the same look as an <a>.
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

export const buttonVariants = cva({
  base: [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "border-2 border-foreground font-mono font-bold uppercase tracking-wider",
    "motion-safe:transition-[translate,box-shadow] motion-safe:duration-100",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0"
  ],
  variants: {
    variant: {
      primary: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      outline: "bg-background text-foreground hover:bg-accent",
      ghost:
        "border-transparent bg-transparent text-foreground decoration-2 underline-offset-4 hover:underline"
    },
    size: {
      sm: "h-9 px-3 text-xs",
      md: "h-11 px-5 text-sm",
      lg: "h-14 px-7 text-base"
    }
  },
  compoundVariants: [
    {
      variant: ["primary", "secondary", "outline"],
      class: [
        "shadow-brutal hover:translate-0.5 hover:shadow-brutal-sm",
        "active:translate-1 active:shadow-none disabled:shadow-none"
      ]
    }
  ],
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

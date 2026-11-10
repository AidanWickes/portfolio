// Divider — brutalist 2px rule in the foreground colour, horizontal or vertical.
// Matches the 2px borders on Button/Badge.
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

const divider = cva({
  base: "shrink-0 border-0 bg-foreground",
  variants: {
    orientation: {
      horizontal: "h-0.5 w-full",
      vertical: "h-full w-0.5"
    }
  },
  defaultVariants: {
    orientation: "horizontal"
  }
});

export interface DividerProps
  extends React.HTMLAttributes<HTMLHRElement>, VariantProps<typeof divider> {}

export function Divider({
  className,
  orientation = "horizontal",
  ...props
}: DividerProps) {
  return (
    <hr
      aria-orientation={orientation ?? undefined}
      className={cn(divider({ orientation }), className)}
      {...props}
    />
  );
}

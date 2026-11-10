// Divider — 1px hairline in the border colour, horizontal or vertical.
import { cva, type VariantProps } from "cva";

import { cn } from "@/lib/utils";

const divider = cva({
  base: "shrink-0 border-0 bg-border",
  variants: {
    orientation: {
      horizontal: "h-px w-full",
      vertical: "h-full w-px"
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

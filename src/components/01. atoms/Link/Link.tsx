// Link — next/link with two looks:
//   inline (default): in-text link, thin muted underline that darkens on hover
//   primary | secondary | outline | ghost: identical to Button (reuses buttonVariants), with `size`
// `size` is only accepted for button-style variants (enforced by the props union).
import NextLink from "next/link";

import { buttonVariants } from "@/components/01. atoms/Button/Button";
import { cn } from "@/lib/utils";
import type { VariantProps } from "cva";

type ButtonStyle = VariantProps<typeof buttonVariants>;

const inline = [
  "text-foreground underline decoration-muted-foreground decoration-1 underline-offset-4",
  "hover:decoration-foreground motion-safe:transition-colors",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
].join(" ");

export type LinkProps = React.ComponentProps<typeof NextLink> &
  (
    | { variant?: "inline"; size?: never }
    | {
        variant: NonNullable<ButtonStyle["variant"]>;
        size?: ButtonStyle["size"];
      }
  );

export function Link({
  variant = "inline",
  size,
  className,
  ...props
}: LinkProps) {
  const styles =
    variant === "inline" ? inline : buttonVariants({ variant, size });
  return <NextLink className={cn(styles, className)} {...props} />;
}

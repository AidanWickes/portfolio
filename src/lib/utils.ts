// Shared utility functions for the portfolio
import { cx } from "cva";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely, resolving conflicts. */
export function cn(...inputs: Parameters<typeof cx>) {
  return twMerge(cx(...inputs));
}

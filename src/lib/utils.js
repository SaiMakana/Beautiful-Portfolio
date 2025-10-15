import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Merge multiple class names safely
export const cn = (...inputs) => {
  return twMerge(clsx(inputs));
};

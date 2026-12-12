import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Gabung className dengan clsx lalu resolve konflik util Tailwind.
 * @param inputs - daftar class/conditional
 * @returns string className yang sudah di-merge
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

import clsx, { type ClassValue } from "clsx";

/**
 * Tailwind class-merger. Dunne wrapper rond `clsx` zodat we conditionele
 * klasselijsten netjes kunnen samenstellen zonder losse string-concatenatie.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

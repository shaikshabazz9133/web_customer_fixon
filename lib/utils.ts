import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function stripHtml(input?: string) {
  if (!input) return "";
  return input.replace(/<[^>]*>/g, "").trim();
}

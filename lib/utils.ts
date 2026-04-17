import { bag, blackHoodie, cap, tshirt } from "@/constants/images";
import { clsx, type ClassValue } from "clsx"
import { StaticImageData } from "next/image";
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount)
}

export function getCategoryImage(categoryId: string): StaticImageData {
  const images: Record<string, StaticImageData> = {
    hoodies: blackHoodie,
    tees: tshirt,
    caps: cap,
    accessories: bag
  };
  return images[categoryId] || images.hoodies;
};

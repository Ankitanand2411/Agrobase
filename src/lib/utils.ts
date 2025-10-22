import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ETH to USD conversion rate (approximate)
const ETH_TO_USD_RATE = 2500;

export function ethToUsd(ethAmount: number): number {
  return ethAmount * ETH_TO_USD_RATE;
}

export function usdToEth(usdAmount: number): number {
  return usdAmount / ETH_TO_USD_RATE;
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

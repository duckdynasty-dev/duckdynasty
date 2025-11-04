/* eslint-disable @typescript-eslint/no-explicit-any */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function truncateAddress(address: string) {
  const length = address.length;
  const firstFive = address?.substring(0, 6);
  const lastFive = address?.substring(length - 4, length);
  return [firstFive, "...", lastFive].join("") ?? "0x00000";
}

export function nFormatter(num: any, digits: any) {
  const number = Number(num);
  if (isNaN(number) || number === 0) return "0";

  const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;

  const baseSymbols = [
    "",
    "K",
    "M",
    "B",
    "T",
    "Qa",
    "Qi",
    "Sx",
    "Sp",
    "Oc",
    "No",
    "Dc",
  ];

  // Dynamically generate lookup table
  const lookup = baseSymbols.map((symbol, index) => ({
    value: Math.pow(10, index * 3),
    symbol,
  }));

  const item = lookup
    .slice()
    .reverse()
    .find((item) => number >= item.value);

  return item
    ? (number / item.value).toFixed(digits).replace(rx, "$1") + item.symbol
    : "0";
}

export function truncateAddressV2(address: string) {
  const length = address.length;
  const firstFive = address?.substring(0, 3);
  const lastFive = address?.substring(length - 2, length);
  return [firstFive, "...", lastFive].join("") ?? "0x00000";
}

export function formatCountdown(ms: number): string {
  if (ms <= 0) return "Ended";

  const seconds = Math.floor((ms / 1000) % 60);
  const minutes = Math.floor((ms / (1000 * 60)) % 60);
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));

  const parts: string[] = [];

  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`);

  return parts.join(" ");
}

/**
 * Get milliseconds remaining until a target timestamp
 * @param endTimeMs - Target timestamp in milliseconds
 * @returns Milliseconds remaining (0 if already passed)
 */
export function getTimeRemaining(endTimeMs: number): number {
  const now = Date.now();
  const remaining = endTimeMs - now;
  return Math.max(0, remaining);
}

/**
 * Format timestamp into readable date/time
 * @param ms - Timestamp in milliseconds
 * @returns Formatted string like "Jan 15, 2025 3:30 PM"
 */
export function formatTimestamp(ms: number): string {
  const date = new Date(ms);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

/**
 * Format duration in milliseconds to readable string
 * @param ms - Duration in milliseconds
 * @returns Formatted string like "6 hours" or "2 days"
 */
export function formatDuration(ms: number): string {
  const seconds = ms / 1000;
  const minutes = seconds / 60;
  const hours = minutes / 60;
  const days = hours / 24;

  if (days >= 1) {
    return `${Math.floor(days)} day${Math.floor(days) !== 1 ? "s" : ""}`;
  }
  if (hours >= 1) {
    return `${Math.floor(hours)} hour${Math.floor(hours) !== 1 ? "s" : ""}`;
  }
  if (minutes >= 1) {
    return `${Math.floor(minutes)} minute${
      Math.floor(minutes) !== 1 ? "s" : ""
    }`;
  }
  return `${Math.floor(seconds)} second${Math.floor(seconds) !== 1 ? "s" : ""}`;
}

/**
 * Calculate progress percentage
 * @param current - Current value
 * @param total - Total value
 * @returns Percentage (0-100)
 */
export function calculateProgress(current: number, total: number): number {
  if (total === 0) return 0;
  return Math.min(100, Math.max(0, (current / total) * 100));
}

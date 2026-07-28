import { randomBytes } from "node:crypto";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number): string {
  if (value <= 0) return "Po dogovoru";
  return new Intl.NumberFormat("sr-RS", {
    style: "currency",
    currency: "RSD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function generateOrderNumber(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const random = randomBytes(4).toString("hex").toUpperCase();
  return `MAK-${date}-${random}`;
}

export function getDeliveryLabel(value: string): string {
  const labels: Record<string, string> = {
    pickup: "Lično preuzimanje",
    delivery: "Dostava na adresu",
    phone_agreement: "Dogovor telefonom",
  };
  return labels[value] ?? value;
}

export function getPaymentLabel(value: string): string {
  const labels: Record<string, string> = {
    agreement: "Plaćanje po dogovoru",
    on_delivery: "Plaćanje prilikom isporuke",
    bank_transfer: "Uplata na račun",
  };
  return labels[value] ?? value;
}

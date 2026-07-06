import type { DeliveryMethod, OrderStatus, PaymentMethod } from "@/types";

export const COMPANY = {
  brand: "MAK Nameštaj",
  legalName: "MAK PRO TRADE DOO Kruševac",
  pib: "112107361",
  mb: "21608718",
  phone: "064 401 6015",
  phoneHref: "tel:+381644016015",
  email: "nmtradekrusevac@gmail.com",
  city: "Kruševac",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Početna" },
  { href: "/o-nama", label: "O nama" },
  { href: "/proizvodi", label: "Proizvodi" },
  { href: "/akcije", label: "Akcije" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const DELIVERY_METHODS: {
  value: DeliveryMethod;
  label: string;
}[] = [
  { value: "pickup", label: "Lično preuzimanje" },
  { value: "delivery", label: "Dostava na adresu" },
  { value: "phone_agreement", label: "Dogovor telefonom" },
];

export const PAYMENT_METHODS: {
  value: PaymentMethod;
  label: string;
}[] = [
  { value: "agreement", label: "Plaćanje po dogovoru" },
  { value: "on_delivery", label: "Plaćanje prilikom isporuke" },
  { value: "bank_transfer", label: "Uplata na račun" },
];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Nova",
  confirmed: "Potvrđena",
  in_progress: "U obradi",
  delivered: "Isporučena",
  cancelled: "Otkazana",
};

export const ORDER_STATUS_OPTIONS = Object.entries(ORDER_STATUS_LABELS).map(
  ([value, label]) => ({ value: value as OrderStatus, label }),
);

export const CHECKOUT_NOTICE =
  "Nakon slanja porudžbine kontaktiraćemo vas radi potvrde dostupnosti, dostave i konačnog dogovora.";

export const MISSING_INFO = "Kontaktirajte nas za više informacija";

export const STORAGE_BUCKET = "product-images";

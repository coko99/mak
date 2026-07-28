import type { DeliveryMethod, OrderStatus, PaymentMethod } from "@/types";

export const COMPANY = {
  brand: "MAK Nameštaj",
  legalName: "MAK PRO TRADE DOO",
  pib: "112107361",
  mb: "21608718",
  phone: "064 401 6015",
  phoneHref: "tel:+381644016015",
  email: "nmtradekrusevac@gmail.com",
  whatsapp: "381644016015",
  whatsappMessage:
    "Zdravo! Imam pitanje u vezi nameštaja MAK Nameštaj.",
} as const;

export const SUPPORT_FAQ = [
  {
    question: "Kako mogu da poručim nameštaj?",
    answer:
      "Izaberite proizvode, dodajte ih u korpu i pošaljite porudžbinu online. Nakon toga vas kontaktiramo radi potvrde dostupnosti i dogovora o isporuci.",
  },
  {
    question: "Da li nudite dostavu?",
    answer:
      "Da. Dostava je moguća na adresu po dogovoru, u zavisnosti od vrste proizvoda i lokacije. Tačan termin i cenu dostave dogovaramo telefonom.",
  },
  {
    question: "Koje su opcije plaćanja?",
    answer:
      "Plaćanje je po dogovoru — gotovina prilikom isporuke, uplata na račun ili dogovor telefonom pre preuzimanja u salunu.",
  },
  {
    question: "Da li mogu lično da vidim proizvod?",
    answer:
      "Da, preporučujemo posetu našem salonu u Kruševcu. Pozovite nas ili pišite na WhatsApp da dogovorimo termin i proverimo dostupnost modela.",
  },
  {
    question: "Koliko traje isporuka?",
    answer:
      "Za proizvode na lageru isporuka je obično u roku od nekoliko dana. Za porudžbine po narudžbini rok zavisi od modela — obavestićemo vas pri potvrdi porudžbine.",
  },
  {
    question: "Da li imate montažu?",
    answer:
      "Montaža je moguća za određene vrste nameštaja, po dogovoru. Pitajte nas za konkretan proizvod i mi ćemo vam dati tačne informacije.",
  },
] as const;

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

export const PRICE_FILTER_PRESETS = [
  { label: "Sve cene", min: null, max: null },
  { label: "Do 5.000", min: 0, max: 5000 },
  { label: "5.000 – 10.000", min: 5000, max: 10000 },
  { label: "10.000 – 20.000", min: 10000, max: 20000 },
  { label: "Preko 20.000", min: 20000, max: null },
] as const;

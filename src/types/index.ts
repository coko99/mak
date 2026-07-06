export type OrderStatus =
  | "new"
  | "confirmed"
  | "in_progress"
  | "delivered"
  | "cancelled";

export type DeliveryMethod = "pickup" | "delivery" | "phone_agreement";

export type PaymentMethod = "agreement" | "on_delivery" | "bank_transfer";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  price: number;
  old_price: number | null;
  dimensions: string | null;
  color: string | null;
  material: string | null;
  availability: string | null;
  main_image_url: string | null;
  is_active: boolean;
  is_featured: boolean;
  is_on_sale: boolean;
  created_at: string;
  updated_at: string;
  category?: Category | null;
  product_images?: ProductImage[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  sort_order: number;
  created_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  customer_city: string;
  customer_address: string;
  delivery_method: DeliveryMethod;
  payment_method: PaymentMethod;
  note: string | null;
  subtotal: number;
  delivery_price: number;
  total: number;
  status: OrderStatus;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  product_price: number;
  quantity: number;
  line_total: number;
  created_at: string;
}

export interface CartItem {
  productId: string;
  name: string;
  slug: string;
  price: number;
  imageUrl: string | null;
  quantity: number;
}

export interface CheckoutFormData {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerCity: string;
  customerAddress: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  note?: string;
}

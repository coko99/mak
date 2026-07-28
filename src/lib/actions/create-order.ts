"use server";

import { randomUUID } from "node:crypto";

import { render } from "@react-email/render";
import { redirect } from "next/navigation";
import { z } from "zod";

import { NewOrderEmail } from "@/emails/NewOrderEmail";
import { OrderConfirmationEmail } from "@/emails/OrderConfirmationEmail";
import { env } from "@/lib/env";
import { getResend } from "@/lib/resend";
import { parseCartJson } from "@/lib/security/cart";
import { createAdminClient } from "@/lib/supabase/admin";
import { getProductsForCart } from "@/lib/queries/products";
import { generateOrderNumber } from "@/lib/utils";
import type { CheckoutFormData } from "@/types";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Unesite ime i prezime"),
  customerPhone: z.string().min(6, "Unesite validan telefon"),
  customerEmail: z.string().email("Unesite validan email"),
  customerCity: z.string().min(2, "Unesite grad"),
  customerAddress: z.string().min(3, "Unesite adresu"),
  deliveryMethod: z.enum(["pickup", "delivery", "phone_agreement"]),
  paymentMethod: z.enum(["agreement", "on_delivery", "bank_transfer"]),
  note: z.string().optional(),
});

export type CreateOrderState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function createOrder(
  _prevState: CreateOrderState,
  formData: FormData,
): Promise<CreateOrderState> {
  const rawCart = formData.get("cart");
  if (typeof rawCart !== "string") {
    return { error: "Korpa je prazna." };
  }

  const cartResult = parseCartJson(rawCart);
  if ("error" in cartResult) {
    return { error: cartResult.error };
  }

  const cartItems = cartResult.data;

  const parsed = checkoutSchema.safeParse({
    customerName: formData.get("customerName"),
    customerPhone: formData.get("customerPhone"),
    customerEmail: formData.get("customerEmail"),
    customerCity: formData.get("customerCity"),
    customerAddress: formData.get("customerAddress"),
    deliveryMethod: formData.get("deliveryMethod"),
    paymentMethod: formData.get("paymentMethod"),
    note: formData.get("note") || undefined,
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors as Record<
        string,
        string[]
      >,
    };
  }

  const data = parsed.data as CheckoutFormData;
  const productIds = cartItems.map((item) => item.productId);
  const products = await getProductsForCart(productIds);

  if (products.length !== cartItems.length) {
    return {
      error:
        "Neki proizvodi više nisu dostupni. Osvežite korpu i pokušajte ponovo.",
    };
  }

  const validatedItems = cartItems.map((cartItem) => {
    const product = products.find((p) => p.id === cartItem.productId);
    if (!product) {
      throw new Error("Product not found");
    }

    const price = Number(product.price);
    const quantity = cartItem.quantity;

    if (!Number.isFinite(price) || price < 0) {
      throw new Error("Invalid product price");
    }

    return {
      product_id: product.id,
      product_name: product.name,
      product_price: price,
      quantity,
      line_total: price * quantity,
    };
  });

  const subtotal = validatedItems.reduce(
    (sum, item) => sum + item.line_total,
    0,
  );
  const deliveryPrice = 0;
  const total = subtotal + deliveryPrice;
  const orderNumber = generateOrderNumber();
  const accessToken = randomUUID();

  const admin = createAdminClient();

  const { data: order, error: orderError } = await admin
    .from("orders")
    .insert({
      order_number: orderNumber,
      access_token: accessToken,
      customer_name: data.customerName,
      customer_phone: data.customerPhone,
      customer_email: data.customerEmail,
      customer_city: data.customerCity,
      customer_address: data.customerAddress,
      delivery_method: data.deliveryMethod,
      payment_method: data.paymentMethod,
      note: data.note ?? null,
      subtotal,
      delivery_price: deliveryPrice,
      total,
      status: "new",
    })
    .select("*")
    .single();

  if (orderError || !order) {
    console.error("createOrder insert error:", orderError?.message);
    return { error: "Greška pri snimanju porudžbine. Pokušajte ponovo." };
  }

  const { data: orderItems, error: itemsError } = await admin
    .from("order_items")
    .insert(
      validatedItems.map((item) => ({
        order_id: order.id,
        ...item,
      })),
    )
    .select("*");

  if (itemsError || !orderItems) {
    console.error("createOrder items error:", itemsError?.message);
    return { error: "Greška pri snimanju stavki porudžbine." };
  }

  try {
    const resend = getResend();
    const companyHtml = await render(
      NewOrderEmail({ order, items: orderItems }),
    );
    const customerHtml = await render(
      OrderConfirmationEmail({ order, items: orderItems }),
    );

    await Promise.all([
      resend.emails.send({
        from: env.resend.fromEmail(),
        to: env.resend.toEmail(),
        subject: `Nova porudžbina ${order.order_number}`,
        html: companyHtml,
      }),
      resend.emails.send({
        from: env.resend.fromEmail(),
        to: data.customerEmail,
        subject: `Potvrda porudžbine ${order.order_number}`,
        html: customerHtml,
      }),
    ]);
  } catch (emailError) {
    console.error("createOrder email error:", emailError);
  }

  redirect(
    `/porudzbina-uspesna?order=${encodeURIComponent(order.order_number)}&token=${encodeURIComponent(accessToken)}`,
  );
}

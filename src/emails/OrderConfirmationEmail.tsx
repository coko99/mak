import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

import { COMPANY } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import type { Order, OrderItem } from "@/types";

interface OrderConfirmationEmailProps {
  order: Order;
  items: OrderItem[];
}

export function OrderConfirmationEmail({
  order,
  items,
}: OrderConfirmationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Potvrda porudžbine {order.order_number}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Hvala na porudžbini!</Heading>
          <Text style={text}>
            Poštovani/a {order.customer_name}, vaša porudžbina{" "}
            <strong>{order.order_number}</strong> je uspešno primljena.
          </Text>
          <Text style={text}>
            {COMPANY.brand} će proveriti dostupnost proizvoda i kontaktirati vas
            radi potvrde porudžbine, dostave i konačnog dogovora.
          </Text>

          <Section style={section}>
            <Heading as="h2" style={subheading}>
              Pregled porudžbine
            </Heading>
            {items.map((item) => (
              <Text key={item.id} style={text}>
                {item.product_name} × {item.quantity} —{" "}
                {formatPrice(Number(item.line_total))}
              </Text>
            ))}
            <Text style={total}>
              Ukupno: {formatPrice(Number(order.total))}
            </Text>
          </Section>

          <Text style={text}>
            Za sva pitanja možete nas kontaktirati na {COMPANY.phone} ili{" "}
            {COMPANY.email}.
          </Text>
          <Text style={text}>Srdačan pozdrav, {COMPANY.brand}</Text>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#faf7f2",
  fontFamily: "Arial, sans-serif",
};

const container = {
  margin: "0 auto",
  padding: "24px",
  maxWidth: "560px",
};

const heading = {
  color: "#4a3426",
  fontSize: "24px",
  marginBottom: "16px",
};

const subheading = {
  color: "#4a3426",
  fontSize: "18px",
  marginBottom: "8px",
};

const section = {
  backgroundColor: "#ffffff",
  borderRadius: "12px",
  padding: "16px",
  marginBottom: "16px",
};

const text = {
  color: "#3d3d3d",
  fontSize: "14px",
  lineHeight: "22px",
  margin: "8px 0",
};

const total = {
  color: "#4a3426",
  fontSize: "16px",
  fontWeight: "700",
  marginTop: "12px",
};

export default OrderConfirmationEmail;

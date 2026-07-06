import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

import { COMPANY } from "@/lib/constants";
import {
  formatPrice,
  getDeliveryLabel,
  getPaymentLabel,
} from "@/lib/utils";
import type { Order, OrderItem } from "@/types";

interface NewOrderEmailProps {
  order: Order;
  items: OrderItem[];
}

export function NewOrderEmail({ order, items }: NewOrderEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Nova porudžbina {order.order_number}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Nova porudžbina — {order.order_number}</Heading>
          <Text style={text}>
            Stigla je nova porudžbina preko sajta {COMPANY.brand}.
          </Text>

          <Section style={section}>
            <Heading as="h2" style={subheading}>
              Podaci kupca
            </Heading>
            <Text style={text}>Ime i prezime: {order.customer_name}</Text>
            <Text style={text}>Telefon: {order.customer_phone}</Text>
            <Text style={text}>Email: {order.customer_email}</Text>
            <Text style={text}>Grad: {order.customer_city}</Text>
            <Text style={text}>Adresa: {order.customer_address}</Text>
            <Text style={text}>
              Način dostave: {getDeliveryLabel(order.delivery_method)}
            </Text>
            <Text style={text}>
              Način plaćanja: {getPaymentLabel(order.payment_method)}
            </Text>
            {order.note ? (
              <Text style={text}>Napomena: {order.note}</Text>
            ) : null}
          </Section>

          <Section style={section}>
            <Heading as="h2" style={subheading}>
              Proizvodi
            </Heading>
            {items.map((item) => (
              <Text key={item.id} style={text}>
                {item.product_name} × {item.quantity} —{" "}
                {formatPrice(Number(item.line_total))}
              </Text>
            ))}
            <Hr style={hr} />
            <Text style={text}>Međuzbir: {formatPrice(Number(order.subtotal))}</Text>
            <Text style={text}>
              Dostava: {formatPrice(Number(order.delivery_price))}
            </Text>
            <Text style={total}>Ukupno: {formatPrice(Number(order.total))}</Text>
          </Section>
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
  margin: "4px 0",
};

const total = {
  color: "#4a3426",
  fontSize: "16px",
  fontWeight: "700",
  marginTop: "8px",
};

const hr = {
  borderColor: "#e8dfd3",
  margin: "12px 0",
};

export default NewOrderEmail;

import { HeaderClient } from "@/components/HeaderClient";

export function Header({ overlay = false }: { overlay?: boolean }) {
  return <HeaderClient overlay={overlay} />;
}

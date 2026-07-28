import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@/types";

const STATUS_STYLES: Record<OrderStatus, string> = {
  new: "border-blue-400/25 bg-blue-500/15 text-blue-200",
  confirmed: "border-emerald-400/25 bg-emerald-500/15 text-emerald-200",
  in_progress: "border-amber-400/25 bg-amber-500/15 text-amber-200",
  delivered: "border-[#D6B25E]/30 bg-[#D6B25E]/15 text-[#F3DFA2]",
  cancelled: "border-red-400/25 bg-red-500/15 text-red-200",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", STATUS_STYLES[status])}
    >
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  );
}

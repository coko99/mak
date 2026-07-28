import type { DeliveryMethod, Order, OrderStatus, PaymentMethod } from "@/types";

export type StatsPeriodKey =
  | "7d"
  | "30d"
  | "month"
  | "last_month"
  | "year"
  | "all"
  | "custom";

export interface StatsQueryParams {
  period?: string;
  from?: string;
  to?: string;
}

export interface StatsDateRange {
  key: StatsPeriodKey;
  label: string;
  from: Date | null;
  to: Date | null;
}

export interface ProductStatRow {
  productId: string | null;
  name: string;
  quantity: number;
  revenue: number;
  orders: number;
}

export interface DailyStatRow {
  key: string;
  label: string;
  revenue: number;
  orders: number;
}

export interface BreakdownRow {
  key: string;
  label: string;
  count: number;
  revenue: number;
}

export interface CityStatRow {
  city: string;
  count: number;
  revenue: number;
}

export interface AdminStats {
  period: StatsDateRange;
  previousPeriod: StatsDateRange;
  revenue: number;
  previousRevenue: number;
  orderCount: number;
  previousOrderCount: number;
  averageOrderValue: number;
  itemsSold: number;
  cancelledCount: number;
  deliveredCount: number;
  conversionRate: number;
  topProductsByQuantity: ProductStatRow[];
  topProductsByRevenue: ProductStatRow[];
  ordersByStatus: Record<OrderStatus, number>;
  revenueByDay: DailyStatRow[];
  deliveryBreakdown: BreakdownRow[];
  paymentBreakdown: BreakdownRow[];
  topCities: CityStatRow[];
}

const PERIOD_LABELS: Record<StatsPeriodKey, string> = {
  "7d": "Poslednjih 7 dana",
  "30d": "Poslednjih 30 dana",
  month: "Ovaj mesec",
  last_month: "Prošli mesec",
  year: "Ova godina",
  all: "Sve vreme",
  custom: "Izabrani period",
};

export const STATS_PERIOD_OPTIONS: {
  value: StatsPeriodKey;
  label: string;
}[] = [
  { value: "7d", label: PERIOD_LABELS["7d"] },
  { value: "30d", label: PERIOD_LABELS["30d"] },
  { value: "month", label: PERIOD_LABELS.month },
  { value: "last_month", label: PERIOD_LABELS.last_month },
  { value: "year", label: PERIOD_LABELS.year },
  { value: "all", label: PERIOD_LABELS.all },
];

function startOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

function endOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(23, 59, 59, 999);
  return next;
}

function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function endOfMonth(date: Date): Date {
  return endOfDay(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}

function formatSerbianDate(date: Date): string {
  return date.toLocaleDateString("sr-RS", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function parseDateOnly(value: string | undefined): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function formatStatPrice(value: number): string {
  return new Intl.NumberFormat("sr-RS", {
    style: "currency",
    currency: "RSD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.max(0, value));
}

export function resolveStatsPeriod(
  params: StatsQueryParams,
  now = new Date(),
): StatsDateRange {
  const fromDate = parseDateOnly(params.from);
  const toDate = parseDateOnly(params.to);

  if (fromDate && toDate) {
    const from = startOfDay(fromDate <= toDate ? fromDate : toDate);
    const to = endOfDay(fromDate <= toDate ? toDate : fromDate);

    return {
      key: "custom",
      label: `${formatSerbianDate(from)} – ${formatSerbianDate(to)}`,
      from,
      to,
    };
  }

  return parseStatsPeriod(params.period, now);
}

export function parseStatsPeriod(
  value: string | undefined,
  now = new Date(),
): StatsDateRange {
  const key = isStatsPeriodKey(value) ? value : "month";

  switch (key) {
    case "7d": {
      const to = endOfDay(now);
      const from = startOfDay(new Date(now));
      from.setDate(from.getDate() - 6);
      return { key, label: PERIOD_LABELS[key], from, to };
    }
    case "30d": {
      const to = endOfDay(now);
      const from = startOfDay(new Date(now));
      from.setDate(from.getDate() - 29);
      return { key, label: PERIOD_LABELS[key], from, to };
    }
    case "month":
      return {
        key,
        label: PERIOD_LABELS[key],
        from: startOfMonth(now),
        to: endOfDay(now),
      };
    case "last_month": {
      const month = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      return {
        key,
        label: PERIOD_LABELS[key],
        from: startOfMonth(month),
        to: endOfMonth(month),
      };
    }
    case "year":
      return {
        key,
        label: PERIOD_LABELS[key],
        from: new Date(now.getFullYear(), 0, 1),
        to: endOfDay(now),
      };
    case "all":
    default:
      return { key: "all", label: PERIOD_LABELS.all, from: null, to: null };
  }
}

export function getPreviousPeriod(
  period: StatsDateRange,
  now = new Date(),
): StatsDateRange {
  if (period.key === "all" || !period.from || !period.to) {
    return {
      key: period.key,
      label: "Prethodni period",
      from: null,
      to: null,
    };
  }

  const durationMs = period.to.getTime() - period.from.getTime();

  switch (period.key) {
    case "month": {
      const prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      return {
        key: period.key,
        label: "Prošli mesec",
        from: startOfMonth(prevMonth),
        to: endOfMonth(prevMonth),
      };
    }
    case "last_month": {
      const prevMonth = new Date(now.getFullYear(), now.getMonth() - 2, 1);
      return {
        key: period.key,
        label: "Mesec pre toga",
        from: startOfMonth(prevMonth),
        to: endOfMonth(prevMonth),
      };
    }
    case "year": {
      const year = now.getFullYear() - 1;
      return {
        key: period.key,
        label: "Prošla godina",
        from: new Date(year, 0, 1),
        to: endOfDay(new Date(year, 11, 31)),
      };
    }
    default: {
      const previousTo = new Date(period.from.getTime() - 1);
      const previousFrom = new Date(previousTo.getTime() - durationMs);
      return {
        key: period.key,
        label: "Prethodni period",
        from: startOfDay(previousFrom),
        to: endOfDay(previousTo),
      };
    }
  }
}

function isStatsPeriodKey(value: string | undefined): value is StatsPeriodKey {
  return STATS_PERIOD_OPTIONS.some((option) => option.value === value);
}

function isWithinRange(
  dateValue: string,
  from: Date | null,
  to: Date | null,
): boolean {
  const date = new Date(dateValue);
  if (from && date < from) return false;
  if (to && date > to) return false;
  return true;
}

function filterOrders(
  orders: Order[],
  from: Date | null,
  to: Date | null,
): Order[] {
  return orders.filter((order) => isWithinRange(order.created_at, from, to));
}

function sumRevenue(orders: Order[]): number {
  return orders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + Number(order.total), 0);
}

function countItems(orders: Order[]): number {
  return orders
    .filter((order) => order.status !== "cancelled")
    .reduce(
      (sum, order) =>
        sum +
        (order.order_items?.reduce((itemSum, item) => itemSum + item.quantity, 0) ??
          0),
      0,
    );
}

function aggregateProducts(orders: Order[]): ProductStatRow[] {
  const map = new Map<string, ProductStatRow>();

  for (const order of orders) {
    if (order.status === "cancelled") continue;

    for (const item of order.order_items ?? []) {
      const key = item.product_id ?? item.product_name;
      const existing = map.get(key) ?? {
        productId: item.product_id,
        name: item.product_name,
        quantity: 0,
        revenue: 0,
        orders: 0,
      };

      existing.quantity += item.quantity;
      existing.revenue += Number(item.line_total);
      existing.orders += 1;
      map.set(key, existing);
    }
  }

  return [...map.values()];
}

function buildDailyStats(orders: Order[], from: Date, to: Date): DailyStatRow[] {
  const rows = new Map<string, DailyStatRow>();
  const cursor = startOfDay(from);
  const end = startOfDay(to);

  while (cursor <= end) {
    const key = cursor.toISOString().slice(0, 10);
    rows.set(key, {
      key,
      label: cursor.toLocaleDateString("sr-RS", {
        day: "2-digit",
        month: "2-digit",
      }),
      revenue: 0,
      orders: 0,
    });
    cursor.setDate(cursor.getDate() + 1);
  }

  for (const order of orders) {
    if (order.status === "cancelled") continue;
    const key = order.created_at.slice(0, 10);
    const row = rows.get(key);
    if (!row) continue;
    row.revenue += Number(order.total);
    row.orders += 1;
  }

  return [...rows.values()];
}

function buildBreakdown<T extends string>(
  orders: Order[],
  field: keyof Order,
  labels: Record<T, string>,
): BreakdownRow[] {
  const map = new Map<string, BreakdownRow>();

  for (const order of orders) {
    if (order.status === "cancelled") continue;
    const key = String(order[field]) as T;
    const existing = map.get(key) ?? {
      key,
      label: labels[key] ?? key,
      count: 0,
      revenue: 0,
    };
    existing.count += 1;
    existing.revenue += Number(order.total);
    map.set(key, existing);
  }

  return [...map.values()].sort((a, b) => b.count - a.count);
}

function buildCityStats(orders: Order[]): CityStatRow[] {
  const map = new Map<string, CityStatRow>();

  for (const order of orders) {
    if (order.status === "cancelled") continue;
    const city = order.customer_city.trim() || "Nepoznato";
    const existing = map.get(city) ?? { city, count: 0, revenue: 0 };
    existing.count += 1;
    existing.revenue += Number(order.total);
    map.set(city, existing);
  }

  return [...map.values()].sort((a, b) => b.revenue - a.revenue);
}

const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  pickup: "Lično preuzimanje",
  delivery: "Dostava",
  phone_agreement: "Dogovor telefonom",
};

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  agreement: "Po dogovoru",
  on_delivery: "Prilikom isporuke",
  bank_transfer: "Uplata na račun",
};

const EMPTY_STATUS: Record<OrderStatus, number> = {
  new: 0,
  confirmed: 0,
  in_progress: 0,
  delivered: 0,
  cancelled: 0,
};

export function computeAdminStats(
  orders: Order[],
  query: StatsQueryParams | string | undefined,
  now = new Date(),
): AdminStats {
  const period =
    typeof query === "string" || query === undefined
      ? parseStatsPeriod(query, now)
      : resolveStatsPeriod(query, now);
  const previousPeriod = getPreviousPeriod(period, now);

  const currentOrders = filterOrders(orders, period.from, period.to);
  const previousOrders = filterOrders(
    orders,
    previousPeriod.from,
    previousPeriod.to,
  );

  const revenue = sumRevenue(currentOrders);
  const previousRevenue = sumRevenue(previousOrders);
  const orderCount = currentOrders.filter(
    (order) => order.status !== "cancelled",
  ).length;
  const previousOrderCount = previousOrders.filter(
    (order) => order.status !== "cancelled",
  ).length;

  const products = aggregateProducts(currentOrders);
  const topProductsByQuantity = [...products]
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 8);
  const topProductsByRevenue = [...products]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 8);

  const ordersByStatus = { ...EMPTY_STATUS };
  for (const order of currentOrders) {
    ordersByStatus[order.status] += 1;
  }

  const revenueByDay =
    period.from && period.to
      ? buildDailyStats(currentOrders, period.from, period.to)
      : [];

  return {
    period,
    previousPeriod,
    revenue,
    previousRevenue,
    orderCount,
    previousOrderCount,
    averageOrderValue: orderCount > 0 ? revenue / orderCount : 0,
    itemsSold: countItems(currentOrders),
    cancelledCount: ordersByStatus.cancelled,
    deliveredCount: ordersByStatus.delivered,
    conversionRate:
      currentOrders.length > 0
        ? (orderCount / currentOrders.length) * 100
        : 0,
    topProductsByQuantity,
    topProductsByRevenue,
    ordersByStatus,
    revenueByDay,
    deliveryBreakdown: buildBreakdown(
      currentOrders,
      "delivery_method",
      DELIVERY_LABELS,
    ),
    paymentBreakdown: buildBreakdown(
      currentOrders,
      "payment_method",
      PAYMENT_LABELS,
    ),
    topCities: buildCityStats(currentOrders).slice(0, 6),
  };
}

export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) {
    return current > 0 ? 100 : null;
  }
  return ((current - previous) / previous) * 100;
}

export function formatPercentChange(value: number | null): string {
  if (value === null) return "—";
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${value.toFixed(1)}%`;
}

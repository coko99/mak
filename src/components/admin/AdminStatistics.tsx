import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Package,
  ShoppingBag,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { StatsPeriodFilter } from "@/components/admin/StatsPeriodFilter";
import { ORDER_STATUS_LABELS } from "@/lib/constants";
import {
  computeAdminStats,
  formatPercentChange,
  formatStatPrice,
  parseStatsPeriod,
  percentChange,
  type AdminStats,
  type StatsPeriodKey,
} from "@/lib/admin/stats";
import { getOrders } from "@/lib/queries/orders";
import type { OrderStatus } from "@/types";

interface AdminStatisticsPageProps {
  searchParams: Promise<{ period?: string; from?: string; to?: string }>;
}

function ChangeBadge({
  current,
  previous,
}: {
  current: number;
  previous: number;
}) {
  const change = percentChange(current, previous);
  if (change === null) {
    return <span className="admin-stats-change admin-stats-change-neutral">—</span>;
  }

  const positive = change >= 0;

  return (
    <span
      className={
        positive
          ? "admin-stats-change admin-stats-change-up"
          : "admin-stats-change admin-stats-change-down"
      }
    >
      {positive ? (
        <ArrowUpRight className="size-3.5" />
      ) : (
        <ArrowDownRight className="size-3.5" />
      )}
      {formatPercentChange(change)} vs prethodni period
    </span>
  );
}

function MetricCard({
  label,
  value,
  hint,
  icon: Icon,
  current,
  previous,
}: {
  label: string;
  value: string;
  hint?: string;
  icon: typeof Wallet;
  current?: number;
  previous?: number;
}) {
  return (
    <article className="admin-stats-metric">
      <div className="admin-stats-metric-top">
        <span className="admin-stats-metric-icon">
          <Icon className="size-4" />
        </span>
        <p className="admin-stats-metric-label">{label}</p>
      </div>
      <p className="admin-stats-metric-value">{value}</p>
      {hint ? <p className="admin-stats-metric-hint">{hint}</p> : null}
      {current !== undefined && previous !== undefined ? (
        <ChangeBadge current={current} previous={previous} />
      ) : null}
    </article>
  );
}

function ProductRankList({
  title,
  rows,
  valueKey,
}: {
  title: string;
  rows: AdminStats["topProductsByQuantity"];
  valueKey: "quantity" | "revenue";
}) {
  const max = rows[0]?.[valueKey] ?? 1;

  return (
    <section className="admin-stats-panel">
      <div className="admin-stats-panel-header">
        <h2 className="admin-stats-panel-title">{title}</h2>
      </div>
      {rows.length === 0 ? (
        <p className="admin-stats-empty">Nema podataka za izabrani period.</p>
      ) : (
        <div className="admin-stats-rank-list">
          {rows.map((row, index) => {
            const value = row[valueKey];
            const width = Math.max(8, (value / max) * 100);
            return (
              <div key={`${row.name}-${index}`} className="admin-stats-rank-item">
                <div className="admin-stats-rank-head">
                  <span className="admin-stats-rank-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="admin-stats-rank-name">{row.name}</p>
                    <p className="admin-stats-rank-meta">
                      {row.orders} porudžbina · {row.quantity} kom
                    </p>
                  </div>
                  <p className="admin-stats-rank-value">
                    {valueKey === "revenue"
                      ? formatStatPrice(value)
                      : `${value} kom`}
                  </p>
                </div>
                <div className="admin-stats-rank-bar">
                  <span style={{ width: `${width}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function RevenueChart({ rows }: { rows: AdminStats["revenueByDay"] }) {
  const maxRevenue = Math.max(...rows.map((row) => row.revenue), 1);

  return (
    <section className="admin-stats-panel admin-stats-panel-wide">
      <div className="admin-stats-panel-header">
        <h2 className="admin-stats-panel-title">Prihod po danima</h2>
        <p className="admin-stats-panel-subtitle">
          Pregled prometa kroz izabrani period
        </p>
      </div>
      {rows.length === 0 ? (
        <p className="admin-stats-empty">Grafikon nije dostupan za „Sve vreme“.</p>
      ) : (
        <div className="admin-stats-chart">
          {rows.map((row) => {
            const height = Math.max(6, (row.revenue / maxRevenue) * 100);
            return (
              <div key={row.key} className="admin-stats-chart-col">
                <div className="admin-stats-chart-bar-wrap">
                  <div
                    className="admin-stats-chart-bar"
                    style={{ height: `${height}%` }}
                    title={`${row.label}: ${formatStatPrice(row.revenue)}`}
                  />
                </div>
                <span className="admin-stats-chart-label">{row.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function BreakdownPanel({
  title,
  rows,
}: {
  title: string;
  rows: AdminStats["deliveryBreakdown"];
}) {
  const total = rows.reduce((sum, row) => sum + row.count, 0) || 1;

  return (
    <section className="admin-stats-panel">
      <div className="admin-stats-panel-header">
        <h2 className="admin-stats-panel-title">{title}</h2>
      </div>
      {rows.length === 0 ? (
        <p className="admin-stats-empty">Nema podataka.</p>
      ) : (
        <div className="admin-stats-breakdown">
          {rows.map((row) => (
            <div key={row.key} className="admin-stats-breakdown-item">
              <div className="admin-stats-breakdown-head">
                <span>{row.label}</span>
                <span>{row.count}</span>
              </div>
              <div className="admin-stats-breakdown-bar">
                <span style={{ width: `${(row.count / total) * 100}%` }} />
              </div>
              <p className="admin-stats-breakdown-meta">
                {formatStatPrice(row.revenue)} prihod
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function StatusPanel({ stats }: { stats: AdminStats }) {
  const statuses = Object.entries(stats.ordersByStatus) as [OrderStatus, number][];
  const total = statuses.reduce((sum, [, count]) => sum + count, 0) || 1;

  return (
    <section className="admin-stats-panel">
      <div className="admin-stats-panel-header">
        <h2 className="admin-stats-panel-title">Status porudžbina</h2>
      </div>
      <div className="admin-stats-status-grid">
        {statuses.map(([status, count]) => (
          <div key={status} className="admin-stats-status-item">
            <p className="admin-stats-status-label">
              {ORDER_STATUS_LABELS[status]}
            </p>
            <p className="admin-stats-status-value">{count}</p>
            <div className="admin-stats-status-bar">
              <span style={{ width: `${(count / total) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StatisticsView({ stats }: { stats: AdminStats }) {
  return (
    <div className="admin-stats-content">
      <div className="admin-stats-metrics">
        <MetricCard
          label="Prihod"
          value={formatStatPrice(stats.revenue)}
          hint={stats.period.label}
          icon={Wallet}
          current={stats.revenue}
          previous={stats.previousRevenue}
        />
        <MetricCard
          label="Porudžbine"
          value={String(stats.orderCount)}
          hint="Bez otkazanih"
          icon={ShoppingBag}
          current={stats.orderCount}
          previous={stats.previousOrderCount}
        />
        <MetricCard
          label="Prosečna vrednost"
          value={formatStatPrice(stats.averageOrderValue)}
          hint="Po porudžbini"
          icon={TrendingUp}
        />
        <MetricCard
          label="Prodate stavke"
          value={String(stats.itemsSold)}
          hint={`${stats.deliveredCount} isporučeno · ${stats.cancelledCount} otkazano`}
          icon={Package}
        />
      </div>

      <RevenueChart rows={stats.revenueByDay} />

      <div className="admin-stats-grid-two">
        <ProductRankList
          title="Najčešće naručivani proizvodi"
          rows={stats.topProductsByQuantity}
          valueKey="quantity"
        />
        <ProductRankList
          title="Proizvodi po prihodu"
          rows={stats.topProductsByRevenue}
          valueKey="revenue"
        />
      </div>

      <div className="admin-stats-grid-three">
        <StatusPanel stats={stats} />
        <BreakdownPanel title="Način dostave" rows={stats.deliveryBreakdown} />
        <BreakdownPanel title="Način plaćanja" rows={stats.paymentBreakdown} />
      </div>

      <section className="admin-stats-panel">
        <div className="admin-stats-panel-header">
          <h2 className="admin-stats-panel-title">Top gradovi</h2>
        </div>
        {stats.topCities.length === 0 ? (
          <p className="admin-stats-empty">Nema podataka.</p>
        ) : (
          <div className="admin-stats-city-grid">
            {stats.topCities.map((city) => (
              <div key={city.city} className="admin-stats-city-card">
                <p className="admin-stats-city-name">{city.city}</p>
                <p className="admin-stats-city-value">{formatStatPrice(city.revenue)}</p>
                <p className="admin-stats-city-meta">{city.count} porudžbina</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export async function AdminStatistics({
  searchParams,
}: AdminStatisticsPageProps) {
  const params = await searchParams;
  const orders = await getOrders();
  const stats = computeAdminStats(orders, params);
  const isCustomRange = Boolean(params.from && params.to);
  const activePeriod = isCustomRange
    ? null
    : (parseStatsPeriod(params.period).key as StatsPeriodKey);

  return (
    <div className="admin-stats-page">
      <div className="admin-stats-hero">
        <div>
          <p className="admin-stats-kicker">
            <BarChart3 className="size-4" />
            Analitika
          </p>
          <h1 className="admin-stats-title">Statistika prodaje</h1>
          <p className="admin-stats-description">
            Pregled prihoda, najtraženijih proizvoda i performansi porudžbina za{" "}
            <span className="text-[#F3DFA2]">{stats.period.label.toLowerCase()}</span>.
          </p>
        </div>
        <Link href="/admin/porudzbine" className="admin-stats-link-btn">
          Sve porudžbine
        </Link>
      </div>

      <Suspense fallback={<div className="admin-stats-filter admin-stats-loading">Učitavanje filtera...</div>}>
        <StatsPeriodFilter
          activePeriod={activePeriod}
          activeFrom={params.from}
          activeTo={params.to}
        />
      </Suspense>
      <StatisticsView stats={stats} />
    </div>
  );
}

export async function getDashboardStatsSnapshot() {
  const orders = await getOrders();
  const monthStats = computeAdminStats(orders, "month");
  const topProduct = monthStats.topProductsByQuantity[0];

  return {
    revenue: monthStats.revenue,
    orderCount: monthStats.orderCount,
    previousRevenue: monthStats.previousRevenue,
    previousOrderCount: monthStats.previousOrderCount,
    topProductName: topProduct?.name ?? "—",
    topProductQuantity: topProduct?.quantity ?? 0,
  };
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { STATS_PERIOD_OPTIONS, type StatsPeriodKey } from "@/lib/admin/stats";
import { cn } from "@/lib/utils";

interface StatsPeriodFilterProps {
  activePeriod: StatsPeriodKey | null;
  activeFrom?: string;
  activeTo?: string;
}

export function StatsPeriodFilter({
  activePeriod,
  activeFrom = "",
  activeTo = "",
}: StatsPeriodFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [from, setFrom] = useState(activeFrom);
  const [to, setTo] = useState(activeTo);
  const isCustomRange = Boolean(activeFrom && activeTo);

  useEffect(() => {
    setFrom(activeFrom);
    setTo(activeTo);
  }, [activeFrom, activeTo]);

  const setPeriod = (period: StatsPeriodKey) => {
    startTransition(() => {
      router.push(`/admin/statistika?period=${period}`);
    });
  };

  const applyRange = () => {
    if (!from || !to) return;

    const params = new URLSearchParams(searchParams.toString());
    params.delete("period");
    params.set("from", from);
    params.set("to", to);

    startTransition(() => {
      router.push(`/admin/statistika?${params.toString()}`);
    });
  };

  return (
    <div
      className={cn(
        "admin-stats-filter-wrap",
        pending && "opacity-70 transition-opacity",
      )}
    >
      <div className="admin-stats-filter">
        {STATS_PERIOD_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setPeriod(option.value)}
            className={cn(
              "admin-stats-filter-btn",
              !isCustomRange &&
                activePeriod === option.value &&
                "admin-stats-filter-btn-active",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="admin-stats-date-range">
        <span className="admin-stats-date-range-label">Period od–do</span>
        <label className="admin-stats-date-field">
          <span>Od</span>
          <input
            type="date"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            className="admin-stats-date-input"
          />
        </label>
        <label className="admin-stats-date-field">
          <span>Do</span>
          <input
            type="date"
            value={to}
            onChange={(event) => setTo(event.target.value)}
            className="admin-stats-date-input"
          />
        </label>
        <button
          type="button"
          onClick={applyRange}
          disabled={!from || !to || pending}
          className={cn(
            "admin-stats-filter-btn",
            isCustomRange && "admin-stats-filter-btn-active",
          )}
        >
          Primeni
        </button>
      </div>
    </div>
  );
}

import { Suspense } from "react";

import { AdminStatistics } from "@/components/admin/AdminStatistics";

export default function AdminStatisticsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string; from?: string; to?: string }>;
}) {
  return (
    <Suspense fallback={<div className="admin-stats-page admin-stats-loading">Učitavanje statistike...</div>}>
      <AdminStatistics searchParams={searchParams} />
    </Suspense>
  );
}

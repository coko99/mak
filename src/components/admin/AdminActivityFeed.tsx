import Link from "next/link";
import { ClipboardList } from "lucide-react";

import {
  AdminActivityList,
  type AdminActivityListItem,
} from "@/components/admin/AdminActivityList";
import {
  formatActivityDescription,
  formatActivitySummary,
  getActivityActionLabel,
} from "@/lib/admin/activity-log";
import { getAdminDisplayName, getAdminRoleLabel } from "@/lib/admin-display";
import { getRecentAdminActivities } from "@/lib/queries/admin-activity";

function formatActivityTime(value: string): string {
  return new Date(value).toLocaleString("sr-RS", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function activityHref(entry: {
  entity_type: string;
  entity_id: string | null;
}): string | null {
  if (entry.entity_type === "order" && entry.entity_id) {
    return `/admin/porudzbine/${entry.entity_id}`;
  }
  if (entry.entity_type === "product" && entry.entity_id) {
    return `/admin/proizvodi/${entry.entity_id}`;
  }
  if (entry.entity_type === "admin_user") {
    return "/admin/korisnici";
  }
  return null;
}

export async function AdminActivityFeed() {
  const activities = await getRecentAdminActivities(30);

  const items: AdminActivityListItem[] = activities.map((entry) => {
    const adminName = entry.admin
      ? getAdminDisplayName(entry.admin)
      : "Nepoznat korisnik";

    return {
      id: entry.id,
      adminName,
      adminRole: entry.admin ? getAdminRoleLabel(entry.admin.role) : null,
      initials: getInitials(adminName),
      summary: formatActivitySummary(entry),
      description: formatActivityDescription(entry),
      actionLabel: getActivityActionLabel(entry.action),
      time: formatActivityTime(entry.created_at),
      href: activityHref(entry),
    };
  });

  return (
    <section className="admin-activity-section">
      <div className="admin-page-header">
        <div>
          <h2 className="admin-activity-title">
            <ClipboardList className="size-5" />
            Aktivnosti zaposlenih
          </h2>
          <p className="admin-page-description">
            Kliknite na red da vidite detalje — ko je šta uradio u panelu.
          </p>
        </div>
        <Link href="/admin/zaposleni" className="admin-table-link text-sm">
          Statistika zaposlenih
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="admin-activity-empty">
          Još nema zabeleženih aktivnosti.
        </div>
      ) : (
        <AdminActivityList items={items} />
      )}
    </section>
  );
}

"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface AdminActivityListItem {
  id: string;
  adminName: string;
  adminRole: string | null;
  initials: string;
  summary: string;
  description: string;
  actionLabel: string;
  time: string;
  href: string | null;
}

interface AdminActivityListProps {
  items: AdminActivityListItem[];
}

export function AdminActivityList({ items }: AdminActivityListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="admin-activity-list">
      {items.map((item) => {
        const isExpanded = expandedId === item.id;

        return (
          <article
            key={item.id}
            className={cn(
              "admin-activity-item",
              isExpanded && "admin-activity-item-open",
            )}
          >
            <button
              type="button"
              className="admin-activity-row"
              onClick={() =>
                setExpandedId(isExpanded ? null : item.id)
              }
              aria-expanded={isExpanded}
            >
              <span className="admin-activity-avatar" aria-hidden>
                {item.initials}
              </span>

              <span className="admin-activity-row-main">
                <span className="admin-activity-row-top">
                  <strong className="admin-activity-user-name">
                    {item.adminName}
                  </strong>
                  <span className="admin-activity-separator">·</span>
                  <span className="admin-activity-summary">{item.summary}</span>
                </span>
              </span>

              <span className="admin-activity-time">{item.time}</span>

              <ChevronDown
                className={cn(
                  "admin-activity-chevron size-4",
                  isExpanded && "admin-activity-chevron-open",
                )}
              />
            </button>

            {isExpanded ? (
              <div className="admin-activity-details">
                <div className="admin-activity-details-grid">
                  <div>
                    <p className="admin-activity-details-label">Korisnik</p>
                    <p className="admin-activity-details-value">
                      {item.adminName}
                      {item.adminRole ? (
                        <span className="admin-activity-role-badge">
                          {item.adminRole}
                        </span>
                      ) : null}
                    </p>
                  </div>
                  <div>
                    <p className="admin-activity-details-label">Tip akcije</p>
                    <p className="admin-activity-details-value">
                      {item.actionLabel}
                    </p>
                  </div>
                  <div className="admin-activity-details-wide">
                    <p className="admin-activity-details-label">Detalji</p>
                    <p className="admin-activity-details-value">
                      {item.description}
                    </p>
                  </div>
                </div>

                {item.href ? (
                  <Link href={item.href} className="admin-activity-details-link">
                    Otvori povezani zapis
                  </Link>
                ) : null}
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}

"use client";

import { usePathname } from "next/navigation";

import { AdminSidebar } from "@/components/AdminSidebar";
import { isSuperAdmin } from "@/lib/admin-display";
import type { AdminUser } from "@/types";

export function AdminShell({
  children,
  profile,
}: {
  children: React.ReactNode;
  profile: AdminUser;
}) {
  const pathname = usePathname();

  return (
    <div className="admin-panel min-h-screen lg:flex">
      <AdminSidebar
        pathname={pathname}
        profile={profile}
        showSuperAdminLinks={isSuperAdmin(profile)}
      />
      <div className="admin-main flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
    </div>
  );
}

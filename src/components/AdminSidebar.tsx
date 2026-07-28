import Link from "next/link";
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  Package,
  Palette,
  ShoppingCart,
  Tags,
  UserCog,
  Users,
} from "lucide-react";

import { logoutAdmin } from "@/lib/actions/auth";
import { getAdminDisplayName, getAdminRoleLabel } from "@/lib/admin-display";
import { cn } from "@/lib/utils";
import type { AdminUser } from "@/types";

const baseLinks = [
  { href: "/admin", label: "Pregled", icon: LayoutDashboard },
  { href: "/admin/statistika", label: "Statistika", icon: BarChart3 },
  { href: "/admin/porudzbine", label: "Porudžbine", icon: ShoppingCart },
  { href: "/admin/proizvodi", label: "Proizvodi", icon: Package },
  { href: "/admin/kategorije", label: "Kategorije", icon: Tags },
  { href: "/admin/boje", label: "Boje", icon: Palette },
];

const superAdminLinks = [
  { href: "/admin/zaposleni", label: "Zaposleni", icon: Users },
  { href: "/admin/korisnici", label: "Korisnici", icon: UserCog },
];

export function AdminSidebar({
  pathname,
  profile,
  showSuperAdminLinks,
}: {
  pathname: string;
  profile: AdminUser;
  showSuperAdminLinks: boolean;
}) {
  const links = showSuperAdminLinks
    ? [...baseLinks, ...superAdminLinks]
    : baseLinks;

  return (
    <aside className="admin-sidebar flex h-full w-full flex-col lg:sticky lg:top-0 lg:h-screen lg:w-64">
      <div className="admin-sidebar-brand">
        <p className="admin-sidebar-kicker">Admin panel</p>
        <h2 className="admin-sidebar-title">MAK Nameštaj</h2>
        <p className="mt-2 text-xs text-[rgba(248,245,239,0.45)]">
          {getAdminDisplayName(profile)} · {getAdminRoleLabel(profile.role)}
        </p>
      </div>

      <nav className="admin-sidebar-nav">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/admin" && pathname.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "admin-sidebar-link",
                active && "admin-sidebar-link-active",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      <form action={logoutAdmin} className="admin-sidebar-footer">
        <button type="submit" className="admin-sidebar-logout">
          <LogOut className="size-4" />
          Odjava
        </button>
      </form>
    </aside>
  );
}

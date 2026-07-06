import Link from "next/link";
import {
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingCart,
  Tags,
} from "lucide-react";

import { logoutAdmin } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Pregled", icon: LayoutDashboard },
  { href: "/admin/porudzbine", label: "Porudžbine", icon: ShoppingCart },
  { href: "/admin/proizvodi", label: "Proizvodi", icon: Package },
  { href: "/admin/kategorije", label: "Kategorije", icon: Tags },
];

export function AdminSidebar({ pathname }: { pathname: string }) {
  return (
    <aside className="flex h-full w-full flex-col border-r border-border/70 bg-card p-4 lg:w-64">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          Admin panel
        </p>
        <h2 className="text-lg font-semibold text-primary">MAK Nameštaj</h2>
      </div>
      <nav className="flex flex-1 flex-col gap-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/admin" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <form action={logoutAdmin}>
        <Button type="submit" variant="outline" className="mt-4 w-full">
          <LogOut className="mr-2 size-4" />
          Odjava
        </Button>
      </form>
    </aside>
  );
}

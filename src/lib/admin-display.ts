import type { AdminRole, AdminUser } from "@/types";

export function isSuperAdmin(profile: AdminUser): boolean {
  return profile.role === "super_admin";
}

export function getAdminDisplayName(
  profile: Pick<AdminUser, "display_name" | "email">,
): string {
  return profile.display_name?.trim() || profile.email;
}

export function getAdminRoleLabel(role: AdminRole): string {
  return role === "super_admin" ? "Glavni admin" : "Zaposleni";
}

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { AdminRole, AdminUser } from "@/types";

export { getAdminDisplayName, getAdminRoleLabel, isSuperAdmin } from "@/lib/admin-display";

function parseAdminRole(value: unknown): AdminRole | null {
  if (value === "super_admin" || value === "staff") {
    return value;
  }
  return null;
}

function normalizeAdminRow(
  data: Record<string, unknown> | null,
): AdminUser | null {
  if (!data) return null;

  if (data.is_active === false) return null;

  const role = parseAdminRole(data.role);
  if (!role) return null;

  return {
    id: String(data.id),
    user_id: String(data.user_id),
    email: String(data.email),
    role,
    display_name: (data.display_name as string | null) ?? null,
    is_active: true,
    created_at: String(data.created_at ?? new Date().toISOString()),
    updated_at: String(data.updated_at ?? new Date().toISOString()),
  };
}

export async function getSessionUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getAdminProfile(
  userId: string,
): Promise<AdminUser | null> {
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("admin_users")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    console.error("getAdminProfile error:", error.message);
    return null;
  }

  return normalizeAdminRow(data as Record<string, unknown> | null);
}

export async function isAdminUser(userId: string) {
  const profile = await getAdminProfile(userId);
  return Boolean(profile);
}

export async function isSuperAdminUser(userId: string) {
  const profile = await getAdminProfile(userId);
  return profile?.role === "super_admin";
}

export async function requireAdmin(): Promise<{
  userId: string;
  email: string;
  profile: AdminUser;
}> {
  const user = await getSessionUser();
  if (!user) {
    redirect("/admin/login");
  }

  const profile = await getAdminProfile(user.id);
  if (!profile) {
    redirect("/admin/login?error=unauthorized");
  }

  return {
    userId: user.id,
    email: user.email ?? profile.email,
    profile,
  };
}

export async function requireSuperAdmin() {
  const session = await requireAdmin();
  if (session.profile.role !== "super_admin") {
    redirect("/admin?error=forbidden");
  }
  return session;
}

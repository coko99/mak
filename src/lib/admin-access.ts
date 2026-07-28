import type { SupabaseClient } from "@supabase/supabase-js";

import { createAdminClient } from "@/lib/supabase/admin";
import type { AdminRole } from "@/types";

function parseAdminRole(value: unknown): AdminRole | null {
  if (value === "super_admin" || value === "staff") {
    return value;
  }
  return null;
}

function normalizeAccessRow(data: {
  id: string;
  is_active?: boolean | null;
  role?: string | null;
}) {
  const role = parseAdminRole(data.role);
  if (!role) return null;

  return {
    id: data.id,
    is_active: data.is_active !== false,
    role,
  };
}

/** Service role — zaobilazi RLS rekurziju na admin_users. */
export async function fetchAdminAccessByUserId(userId: string) {
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("admin_users")
    .select("id, is_active, role")
    .eq("user_id", userId)
    .maybeSingle();

  if (error || !data) {
    if (error) {
      console.error("fetchAdminAccessByUserId error:", error.message);
    }
    return null;
  }

  return normalizeAccessRow(data);
}

export async function fetchAdminAccess(
  supabase: SupabaseClient,
  userId: string,
): Promise<{ id: string; is_active: boolean; role: AdminRole } | null> {
  const full = await supabase
    .from("admin_users")
    .select("id, is_active, role")
    .eq("user_id", userId)
    .maybeSingle();

  if (!full.error && full.data) {
    return normalizeAccessRow(full.data);
  }

  if (full.error?.code === "42P17") {
    return fetchAdminAccessByUserId(userId);
  }

  return null;
}

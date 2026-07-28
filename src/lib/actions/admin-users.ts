"use server";

import { revalidatePath } from "next/cache";

import { logAdminActivity } from "@/lib/admin/activity-log";
import { requireSuperAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import type { AdminRole } from "@/types";

function revalidateAdminUserPages() {
  revalidatePath("/admin/korisnici");
  revalidatePath("/admin/zaposleni");
  revalidatePath("/admin");
}

export async function createAdminUser(formData: FormData): Promise<void> {
  const session = await requireSuperAdmin();

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");
  const displayName = String(formData.get("displayName") ?? "").trim();
  const role = String(formData.get("role") ?? "staff") as AdminRole;

  if (!email || password.length < 8) return;

  const admin = createAdminClient();

  const { data: authData, error: authError } =
    await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

  if (authError || !authData.user) {
    console.error("createAdminUser auth:", authError?.message);
    return;
  }

  const { error: rowError } = await admin.from("admin_users").insert({
    user_id: authData.user.id,
    email,
    display_name: displayName || email.split("@")[0],
    role: role === "super_admin" ? "super_admin" : "staff",
    is_active: true,
  });

  if (rowError) {
    await admin.auth.admin.deleteUser(authData.user.id);
    console.error("createAdminUser row:", rowError.message);
    return;
  }

  await logAdminActivity({
    adminUserId: session.profile.id,
    action: "admin_user_created",
    entityType: "admin_user",
    entityLabel: email,
    details: { role: role === "super_admin" ? "super_admin" : "staff" },
  });

  revalidateAdminUserPages();
}

export async function updateAdminUser(formData: FormData): Promise<void> {
  const session = await requireSuperAdmin();

  const adminUserId = String(formData.get("adminUserId") ?? "");
  const displayName = String(formData.get("displayName") ?? "").trim();
  const role = String(formData.get("role") ?? "staff") as AdminRole;
  const isActive = formData.get("isActive") === "on";
  const password = String(formData.get("password") ?? "");

  if (!adminUserId) return;

  const admin = createAdminClient();
  const { data: existing, error: fetchError } = await admin
    .from("admin_users")
    .select("*")
    .eq("id", adminUserId)
    .maybeSingle();

  if (fetchError || !existing) return;

  if (existing.role === "super_admin" && role !== "super_admin") {
    const { count } = await admin
      .from("admin_users")
      .select("*", { count: "exact", head: true })
      .eq("role", "super_admin")
      .eq("is_active", true);

    if ((count ?? 0) <= 1) return;
  }

  const { error: updateError } = await admin
    .from("admin_users")
    .update({
      display_name: displayName || existing.display_name,
      role: role === "super_admin" ? "super_admin" : "staff",
      is_active: isActive,
      updated_at: new Date().toISOString(),
    })
    .eq("id", adminUserId);

  if (updateError) {
    console.error("updateAdminUser:", updateError.message);
    return;
  }

  if (password.length >= 8) {
    const { error: passwordError } = await admin.auth.admin.updateUserById(
      existing.user_id,
      { password },
    );
    if (passwordError) {
      console.error("updateAdminUser password:", passwordError.message);
    }
  }

  await logAdminActivity({
    adminUserId: session.profile.id,
    action: "admin_user_updated",
    entityType: "admin_user",
    entityId: adminUserId,
    entityLabel: existing.email,
    details: {
      role: role === "super_admin" ? "super_admin" : "staff",
      is_active: isActive,
    },
  });

  revalidateAdminUserPages();
}

export async function deleteAdminUser(adminUserId: string): Promise<void> {
  const session = await requireSuperAdmin();
  if (!adminUserId) return;

  const admin = createAdminClient();
  const { data: existing, error: fetchError } = await admin
    .from("admin_users")
    .select("*")
    .eq("id", adminUserId)
    .maybeSingle();

  if (fetchError || !existing) return;
  if (existing.id === session.profile.id) return;

  if (existing.role === "super_admin") {
    const { count } = await admin
      .from("admin_users")
      .select("*", { count: "exact", head: true })
      .eq("role", "super_admin")
      .eq("is_active", true);

    if ((count ?? 0) <= 1) return;
  }

  const { error: deleteRowError } = await admin
    .from("admin_users")
    .delete()
    .eq("id", adminUserId);

  if (deleteRowError) {
    console.error("deleteAdminUser row:", deleteRowError.message);
    return;
  }

  await admin.auth.admin.deleteUser(existing.user_id);

  await logAdminActivity({
    adminUserId: session.profile.id,
    action: "admin_user_deleted",
    entityType: "admin_user",
    entityId: adminUserId,
    entityLabel: existing.email,
  });

  revalidateAdminUserPages();
}

export async function resetAdminUserPassword(
  adminUserId: string,
  password: string,
): Promise<void> {
  await requireSuperAdmin();
  if (!adminUserId || password.length < 8) return;

  const admin = createAdminClient();
  const { data: existing } = await admin
    .from("admin_users")
    .select("user_id")
    .eq("id", adminUserId)
    .maybeSingle();

  if (!existing) return;

  const { error } = await admin.auth.admin.updateUserById(existing.user_id, {
    password,
  });

  if (error) {
    console.error("resetAdminUserPassword:", error.message);
  }

  revalidateAdminUserPages();
}

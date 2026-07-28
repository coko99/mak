"use client";

import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createAdminUser,
  deleteAdminUser,
  updateAdminUser,
} from "@/lib/actions/admin-users";
import { getAdminDisplayName, getAdminRoleLabel } from "@/lib/admin-display";
import type { AdminUser } from "@/types";

export function CreateAdminUserForm() {
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        startTransition(async () => {
          await createAdminUser(formData);
        });
      }}
      className="admin-card admin-form grid sm:grid-cols-2 lg:grid-cols-4"
    >
      <div className="space-y-2">
        <Label htmlFor="new-email">Email</Label>
        <Input id="new-email" name="email" type="email" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="new-displayName">Ime i prezime</Label>
        <Input id="new-displayName" name="displayName" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="new-password">Lozinka</Label>
        <Input
          id="new-password"
          name="password"
          type="password"
          minLength={8}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="new-role">Uloga</Label>
        <select
          id="new-role"
          name="role"
          defaultValue="staff"
          className="flex h-10 w-full rounded-md border px-3 py-2 text-sm"
        >
          <option value="staff">Zaposleni</option>
          <option value="super_admin">Glavni admin</option>
        </select>
      </div>
      <div className="sm:col-span-2 lg:col-span-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Kreiranje..." : "Dodaj nalog"}
        </Button>
      </div>
    </form>
  );
}

function AdminUserRow({
  user,
  currentAdminId,
}: {
  user: AdminUser;
  currentAdminId: string;
}) {
  const [pending, startTransition] = useTransition();
  const isSelf = user.id === currentAdminId;

  return (
    <tr className="border-b border-[rgba(248,245,239,0.06)]">
      <td className="px-4 py-3 font-medium">{user.display_name ?? "—"}</td>
      <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
      <td className="px-4 py-3">{getAdminRoleLabel(user.role)}</td>
      <td className="px-4 py-3">
        {user.is_active ? (
          <span className="text-emerald-300">Aktivan</span>
        ) : (
          <span className="text-red-300">Neaktivan</span>
        )}
      </td>
      <td className="px-4 py-3">
        <form
          action={(formData) => {
            startTransition(async () => {
              await updateAdminUser(formData);
            });
          }}
          className="space-y-2"
        >
          <input type="hidden" name="adminUserId" value={user.id} />
          <Input
            name="displayName"
            defaultValue={user.display_name ?? ""}
            className="h-8"
          />
          <select
            name="role"
            defaultValue={user.role}
            className="flex h-8 w-full rounded-md border px-2 text-xs"
            disabled={isSelf && user.role === "super_admin"}
          >
            <option value="staff">Zaposleni</option>
            <option value="super_admin">Glavni admin</option>
          </select>
          <label className="flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={user.is_active}
              disabled={isSelf}
            />
            Aktivan
          </label>
          <Input
            name="password"
            type="password"
            placeholder="Nova lozinka (opciono)"
            minLength={8}
            className="h-8"
          />
          <Button type="submit" size="sm" disabled={pending}>
            Sačuvaj
          </Button>
        </form>
      </td>
      <td className="px-4 py-3 text-right">
        {!isSelf ? (
          <form action={deleteAdminUser.bind(null, user.id)}>
            <Button type="submit" variant="destructive" size="sm" disabled={pending}>
              Obriši
            </Button>
          </form>
        ) : (
          <span className="text-xs text-muted-foreground">Vaš nalog</span>
        )}
      </td>
    </tr>
  );
}

export function AdminUsersTable({
  users,
  currentAdminId,
}: {
  users: AdminUser[];
  currentAdminId: string;
}) {
  return (
    <div className="admin-card overflow-x-auto">
      <table className="w-full min-w-[960px] text-sm">
        <thead>
          <tr className="border-b border-[rgba(214,178,94,0.12)] bg-[rgba(214,178,94,0.06)]">
            <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
              Ime
            </th>
            <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
              Email
            </th>
            <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
              Uloga
            </th>
            <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
              Status
            </th>
            <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
              Izmena
            </th>
            <th className="px-4 py-3 text-right text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
              Akcije
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <AdminUserRow
              key={user.id}
              user={user}
              currentAdminId={currentAdminId}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

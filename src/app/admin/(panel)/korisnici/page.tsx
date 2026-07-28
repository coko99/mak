import { requireSuperAdmin } from "@/lib/auth";
import { getAdminUsers } from "@/lib/queries/admin-users";
import {
  AdminUsersTable,
  CreateAdminUserForm,
} from "@/components/admin/AdminUsersManager";

export default async function AdminUsersPage() {
  const session = await requireSuperAdmin();
  const users = await getAdminUsers();

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Korisnici</h1>
          <p className="admin-page-description">
            Upravljanje nalozima zaposlenih — dodavanje, izmena lozinki i uloga.
            Dostupno samo glavnom adminu.
          </p>
        </div>
      </div>

      <CreateAdminUserForm />
      <AdminUsersTable users={users} currentAdminId={session.profile.id} />
    </div>
  );
}

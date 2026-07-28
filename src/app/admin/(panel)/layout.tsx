import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();

  return <AdminShell profile={session.profile}>{children}</AdminShell>;
}

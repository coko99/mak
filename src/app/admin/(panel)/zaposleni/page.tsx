import Link from "next/link";

import {
  getAdminDisplayName,
  getAdminRoleLabel,
} from "@/lib/admin-display";
import { requireSuperAdmin } from "@/lib/auth";
import { getEmployeeStats } from "@/lib/queries/admin-users";
import { formatPrice } from "@/lib/utils";

export default async function EmployeesPage() {
  await requireSuperAdmin();
  const employees = await getEmployeeStats();

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Zaposleni</h1>
          <p className="admin-page-description">
            Pregled prodaje po zaposlenom — ko je zatvorio porudžbine i koliki
            je prihod ostvaren.
          </p>
        </div>
        <Link href="/admin/korisnici" className="admin-stats-link-btn">
          Upravljaj nalozima
        </Link>
      </div>

      <div className="admin-stats-preview-grid">
        {employees.map((employee) => (
          <article key={employee.id} className="admin-stats-preview-card">
            <p className="admin-stats-preview-label">
              {getAdminRoleLabel(employee.role)}
            </p>
            <p className="admin-stats-preview-value admin-stats-preview-value-sm">
              {getAdminDisplayName(employee)}
            </p>
            <p className="admin-stats-preview-meta">{employee.email}</p>
            <div className="mt-4 space-y-1 text-sm">
              <p>
                Zatvorene porudžbine:{" "}
                <span className="font-semibold text-[#F3DFA2]">
                  {employee.orders_closed}
                </span>
              </p>
              <p>
                Prihod:{" "}
                <span className="font-semibold text-[#F3DFA2]">
                  {formatPrice(employee.revenue_closed)}
                </span>
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="admin-card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[rgba(214,178,94,0.12)] bg-[rgba(214,178,94,0.06)]">
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Zaposleni
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Uloga
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Zatvoreno
              </th>
              <th className="px-4 py-3 text-right text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Prihod
              </th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr
                key={employee.id}
                className="border-b border-[rgba(248,245,239,0.06)]"
              >
                <td className="px-4 py-3">
                  <p className="font-medium">{getAdminDisplayName(employee)}</p>
                  <p className="text-xs text-muted-foreground">
                    {employee.email}
                  </p>
                </td>
                <td className="px-4 py-3">{getAdminRoleLabel(employee.role)}</td>
                <td className="px-4 py-3">{employee.orders_closed}</td>
                <td className="px-4 py-3 text-right font-semibold text-[#F3DFA2]">
                  {formatPrice(employee.revenue_closed)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

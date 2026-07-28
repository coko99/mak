import Link from "next/link";

import { loginAdmin } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { COMPANY } from "@/lib/constants";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <p className="admin-login-kicker">Admin panel</p>
        <h1 className="admin-login-title">{COMPANY.brand}</h1>

        {error === "unauthorized" ? (
          <div className="admin-alert">
            Nemate pristup admin panelu.
          </div>
        ) : null}
        {error === "invalid" ? (
          <div className="admin-alert">Pogrešan email ili lozinka.</div>
        ) : null}

        <form action={loginAdmin} className="mt-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Lozinka</Label>
            <Input id="password" name="password" type="password" required />
          </div>
          <Button type="submit" className="w-full">
            Prijava
          </Button>
        </form>

        <Link href="/" className="admin-login-back">
          Nazad na sajt
        </Link>
      </div>
    </div>
  );
}

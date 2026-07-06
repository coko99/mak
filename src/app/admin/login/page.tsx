import Link from "next/link";

import { loginAdmin } from "@/lib/actions/auth";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
    <div className="flex min-h-screen items-center justify-center bg-secondary/30 px-4">
      <div className="w-full max-w-md rounded-2xl border border-border/70 bg-card p-8 shadow-sm">
        <p className="text-sm uppercase tracking-wide text-muted-foreground">
          Admin panel
        </p>
        <h1 className="mt-2 text-2xl font-bold text-primary">{COMPANY.brand}</h1>

        {error === "unauthorized" ? (
          <Alert className="mt-4" variant="destructive">
            <AlertDescription>
              Nemate pristup admin panelu.
            </AlertDescription>
          </Alert>
        ) : null}
        {error === "invalid" ? (
          <Alert className="mt-4" variant="destructive">
            <AlertDescription>Pogrešan email ili lozinka.</AlertDescription>
          </Alert>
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

        <Link
          href="/"
          className="mt-6 inline-block text-sm text-muted-foreground hover:text-primary"
        >
          Nazad na sajt
        </Link>
      </div>
    </div>
  );
}

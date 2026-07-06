"use client";

import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createCategory } from "@/lib/actions/products";

export function CategoryForm() {
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        startTransition(async () => {
          await createCategory(formData);
        });
      }}
      className="grid gap-4 rounded-xl border border-border/70 bg-card p-6 sm:grid-cols-2"
    >
      <div className="space-y-2">
        <Label htmlFor="name">Naziv kategorije</Label>
        <Input id="name" name="name" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="sortOrder">Redosled</Label>
        <Input id="sortOrder" name="sortOrder" type="number" defaultValue={0} />
      </div>
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="description">Opis</Label>
        <Textarea id="description" name="description" rows={3} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Dodavanje..." : "Dodaj kategoriju"}
        </Button>
      </div>
    </form>
  );
}

"use client";

import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createColor } from "@/lib/actions/colors";

export function ColorForm() {
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        startTransition(async () => {
          await createColor(formData);
        });
      }}
      className="admin-card admin-form grid sm:grid-cols-3"
    >
      <div className="space-y-2">
        <Label htmlFor="color-name">Naziv boje</Label>
        <Input id="color-name" name="name" required placeholder="npr. Bež" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="color-hex">Hex kod</Label>
        <Input
          id="color-hex"
          name="hex"
          type="color"
          defaultValue="#d4c4a8"
          className="h-10 cursor-pointer p-1"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="color-sort">Redosled</Label>
        <Input
          id="color-sort"
          name="sortOrder"
          type="number"
          defaultValue={0}
        />
      </div>
      <div className="sm:col-span-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Dodavanje..." : "Dodaj boju"}
        </Button>
      </div>
    </form>
  );
}

import Link from "next/link";

import { ProductDeactivateButton } from "@/components/ProductDeactivateButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getProducts } from "@/lib/queries/products";
import { formatPrice } from "@/lib/utils";

export default async function AdminProductsPage() {
  const products = await getProducts({ includeInactive: true });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Proizvodi</h1>
          <p className="mt-2 text-muted-foreground">
            Dodajte, izmenite ili deaktivirajte proizvode.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/proizvodi/novi">Novi proizvod</Link>
        </Button>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/70">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Naziv</TableHead>
              <TableHead>Kategorija</TableHead>
              <TableHead>Cena</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Akcije</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {product.slug}
                    </p>
                  </div>
                </TableCell>
                <TableCell>{product.category?.name ?? "—"}</TableCell>
                <TableCell>{formatPrice(Number(product.price))}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {product.is_active ? (
                      <Badge>Aktivan</Badge>
                    ) : (
                      <Badge variant="secondary">Neaktivan</Badge>
                    )}
                    {product.is_on_sale ? (
                      <Badge variant="destructive">Akcija</Badge>
                    ) : null}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/proizvodi/${product.id}`}>
                        Izmeni
                      </Link>
                    </Button>
                    {product.is_active ? (
                      <ProductDeactivateButton productId={product.id} />
                    ) : null}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

import { ProductForm } from "@/components/ProductForm";
import { getCategories } from "@/lib/queries/categories";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Novi proizvod</h1>
        <p className="mt-2 text-muted-foreground">
          Dodajte novi proizvod u katalog.
        </p>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}

import { notFound } from "next/navigation";

import { ProductForm } from "@/components/ProductForm";
import { getCategories } from "@/lib/queries/categories";
import { getProductById } from "@/lib/queries/products";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getProductById(id),
    getCategories(),
  ]);

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Izmena proizvoda</h1>
        <p className="mt-2 text-muted-foreground">{product.name}</p>
      </div>
      <ProductForm categories={categories} product={product} />
    </div>
  );
}

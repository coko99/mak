import { notFound } from "next/navigation";

import { ProductForm } from "@/components/ProductForm";
import { getCategories } from "@/lib/queries/categories";
import { getColors } from "@/lib/queries/colors";
import { getProductById } from "@/lib/queries/products";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const [product, categories, colors] = await Promise.all([
    getProductById(id),
    getCategories(),
    getColors(),
  ]);

  if (!product) notFound();

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Izmena proizvoda</h1>
          <p className="admin-page-description">{product.name}</p>
        </div>
      </div>
      <div className="admin-card admin-card-padded">
        <ProductForm categories={categories} colors={colors} product={product} />
      </div>
    </div>
  );
}

import { ProductForm } from "@/components/ProductForm";
import { getCategories } from "@/lib/queries/categories";
import { getColors } from "@/lib/queries/colors";

export default async function NewProductPage() {
  const [categories, colors] = await Promise.all([
    getCategories(),
    getColors(),
  ]);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Novi proizvod</h1>
          <p className="admin-page-description">
            Dodajte novi proizvod u katalog.
          </p>
        </div>
      </div>
      <div className="admin-card admin-card-padded">
        <ProductForm categories={categories} colors={colors} />
      </div>
    </div>
  );
}

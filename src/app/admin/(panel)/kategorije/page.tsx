import Image from "next/image";

import { CategoryForm } from "@/components/CategoryForm";
import { getCategoryImageUrl } from "@/lib/category-images";
import { getCategories } from "@/lib/queries/categories";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Kategorije</h1>
          <p className="admin-page-description">
            Pregled i dodavanje kategorija proizvoda.
          </p>
        </div>
      </div>

      <CategoryForm />

      <div className="admin-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[rgba(214,178,94,0.12)] bg-[rgba(214,178,94,0.06)]">
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Slika
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Naziv
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Slug
              </th>
              <th className="px-4 py-3 text-left text-[0.6875rem] font-bold tracking-[0.12em] text-[#D6B25E] uppercase">
                Redosled
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr
                key={category.id}
                className="border-b border-[rgba(248,245,239,0.06)] transition hover:bg-[rgba(214,178,94,0.05)]"
              >
                <td className="px-4 py-3">
                  <div className="relative size-14 overflow-hidden border border-[rgba(214,178,94,0.18)] bg-[rgba(8,8,8,0.45)]">
                    <Image
                      src={getCategoryImageUrl(
                        category.slug,
                        category.image_url,
                      )}
                      alt={category.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                </td>
                <td className="px-4 py-3 font-medium">{category.name}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {category.slug}
                </td>
                <td className="px-4 py-3">{category.sort_order}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

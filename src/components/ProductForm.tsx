"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createProduct,
  updateProduct,
  uploadProductImage,
} from "@/lib/actions/products";
import type { Category, Product } from "@/types";

interface ProductFormProps {
  categories: Category[];
  product?: Product;
}

export function ProductForm({ categories, product }: ProductFormProps) {
  const [mainImageUrl, setMainImageUrl] = useState(product?.main_image_url ?? "");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, startUpload] = useTransition();

  const action = product
    ? updateProduct.bind(null, product.id)
    : createProduct;

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    startUpload(async () => {
      const result = await uploadProductImage(formData);
      if (result.error) {
        setUploadError(result.error);
        return;
      }
      setUploadError(null);
      setMainImageUrl(result.url ?? "");
    });
  }

  return (
    <form action={action} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Naziv *</Label>
          <Input
            id="name"
            name="name"
            defaultValue={product?.name}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug *</Label>
          <Input id="slug" name="slug" defaultValue={product?.slug} required />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="categoryId">Kategorija *</Label>
          <select
            id="categoryId"
            name="categoryId"
            defaultValue={product?.category_id}
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">Izaberite kategoriju</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="shortDescription">Kratak opis</Label>
          <Textarea
            id="shortDescription"
            name="shortDescription"
            defaultValue={product?.short_description ?? ""}
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="description">Detaljan opis</Label>
          <Textarea
            id="description"
            name="description"
            rows={6}
            defaultValue={product?.description ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Cena (RSD) *</Label>
          <Input
            id="price"
            name="price"
            type="number"
            min="0"
            step="1"
            defaultValue={product?.price}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="oldPrice">Stara cena (akcija)</Label>
          <Input
            id="oldPrice"
            name="oldPrice"
            type="number"
            min="0"
            step="1"
            defaultValue={product?.old_price ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dimensions">Dimenzije</Label>
          <Input
            id="dimensions"
            name="dimensions"
            defaultValue={product?.dimensions ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="color">Boja</Label>
          <Input id="color" name="color" defaultValue={product?.color ?? ""} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="material">Materijal</Label>
          <Input
            id="material"
            name="material"
            defaultValue={product?.material ?? ""}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="availability">Dostupnost</Label>
          <Input
            id="availability"
            name="availability"
            defaultValue={product?.availability ?? ""}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="mainImage">Glavna slika</Label>
        <Input
          id="mainImage"
          type="file"
          accept="image/*"
          onChange={handleUpload}
          disabled={isUploading}
        />
        {uploadError ? (
          <p className="text-sm text-destructive">{uploadError}</p>
        ) : null}
        <input type="hidden" name="mainImageUrl" value={mainImageUrl} />
        {mainImageUrl ? (
          <p className="break-all text-xs text-muted-foreground">{mainImageUrl}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={product?.is_active ?? true}
          />
          Aktivan
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={product?.is_featured ?? false}
          />
          Istaknut
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="isOnSale"
            defaultChecked={product?.is_on_sale ?? false}
          />
          Na akciji
        </label>
      </div>

      <Button type="submit">
        {product ? "Sačuvaj izmene" : "Dodaj proizvod"}
      </Button>
    </form>
  );
}

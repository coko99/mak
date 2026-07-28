"use client";

import { useState } from "react";

import { ProductImageUpload } from "@/components/ProductImageUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createProduct, updateProduct } from "@/lib/actions/products";
import type { Category, Product, ProductColor } from "@/types";

interface ProductFormProps {
  categories: Category[];
  colors: ProductColor[];
  product?: Product;
}

export function ProductForm({ categories, colors, product }: ProductFormProps) {
  const [mainImageUrl, setMainImageUrl] = useState(product?.main_image_url ?? "");

  const action = product
    ? updateProduct.bind(null, product.id)
    : createProduct;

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
          <Label htmlFor="colorId">Boja</Label>
          <select
            id="colorId"
            name="colorId"
            defaultValue={product?.color_id ?? ""}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">Bez boje</option>
            {colors.map((color) => (
              <option key={color.id} value={color.id}>
                {color.name}
              </option>
            ))}
          </select>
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

      <ProductImageUpload
        label="Glavna slika"
        value={mainImageUrl}
        onChange={setMainImageUrl}
      />
      <input type="hidden" name="mainImageUrl" value={mainImageUrl} />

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

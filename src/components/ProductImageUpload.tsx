"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { uploadProductImage } from "@/lib/actions/products";

interface ProductImageUploadProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
}

export function ProductImageUpload({
  label,
  value,
  onChange,
}: ProductImageUploadProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, startUpload] = useTransition();

  function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Slika može biti najviše 5 MB.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    startUpload(async () => {
      const result = await uploadProductImage(formData);
      if (result.error) {
        setUploadError(result.error);
        return;
      }
      setUploadError(null);
      onChange(result.url ?? "");
    });
  }

  return (
    <div className="space-y-3">
      <Label htmlFor="mainImage">{label}</Label>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="relative aspect-[4/3] w-full max-w-xs overflow-hidden rounded-xl border border-border/70 bg-muted">
          {value ? (
            <Image
              src={value}
              alt="Preview"
              fill
              className="object-cover"
              sizes="320px"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">
              <ImagePlus className="size-8" />
              <span className="text-sm">Nema slike</span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <Input
            id="mainImage"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleUpload}
            disabled={isUploading}
          />
          <p className="text-xs text-muted-foreground">
            JPG, PNG, WEBP ili GIF. Maksimalno 5 MB.
          </p>
          {isUploading ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Upload u toku...
            </p>
          ) : null}
          {uploadError ? (
            <p className="text-sm text-destructive">{uploadError}</p>
          ) : null}
          {value ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-fit"
              onClick={() => onChange("")}
            >
              <Trash2 className="mr-2 size-4" />
              Ukloni sliku
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}

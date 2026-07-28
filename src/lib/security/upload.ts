const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const ALLOWED_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp", "gif"]);

export function validateProductImage(file: File): string | null {
  if (file.size > MAX_IMAGE_BYTES) {
    return "Slika je prevelika (maksimum 5 MB).";
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return "Dozvoljeni formati: JPEG, PNG, WebP i GIF.";
  }

  const extension = file.name.split(".").pop()?.toLowerCase();
  if (!extension || !ALLOWED_EXTENSIONS.has(extension)) {
    return "Neispravan tip fajla.";
  }

  return null;
}

export function sanitizeImageExtension(file: File): string {
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension === "jpeg" || extension === "jpg") return "jpg";
  if (extension === "png") return "png";
  if (extension === "webp") return "webp";
  if (extension === "gif") return "gif";
  return "jpg";
}

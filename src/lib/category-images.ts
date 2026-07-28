/** Javna putanja slike kategorije po slug-u iz baze. */
export function getCategoryImagePath(slug: string): string {
  return `/images/categories/${slug}.png`;
}

export function getCategoryImageUrl(
  slug: string,
  imageUrl: string | null | undefined,
): string {
  return imageUrl ?? getCategoryImagePath(slug);
}

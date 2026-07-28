export function buildFilterQueryString(params: {
  boja?: string;
  "cena-min"?: string;
  "cena-max"?: string;
}): string {
  const search = new URLSearchParams();

  if (params.boja) search.set("boja", params.boja);
  if (params["cena-min"]) search.set("cena-min", params["cena-min"]);
  if (params["cena-max"]) search.set("cena-max", params["cena-max"]);

  return search.toString();
}

export function parsePriceParam(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

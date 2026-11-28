function text(value: unknown): string {
  return value === null || value === undefined ? "" : String(value).trim();
}

/** The catalog uses the first supplier attribute that identifies the color. */
export function ambVariantColor(attributes: Record<string, unknown>): string {
  return text(attributes.Color) || text(attributes["Gem Color"]) ||
    text(attributes["Main Stone Color"]) || text(attributes["Metal Color"]) || "Default";
}

/** Keep the supplier's size label for exact SKU selection. */
export function ambVariantSize(attributes: Record<string, unknown>): string {
  return text(attributes.Size) || text(attributes["US Size"]) || text(attributes["Shoe Size"]) ||
    text(attributes["Ring Size"]) || text(attributes["Belt Length"]);
}

function normalized(value: unknown): string {
  return text(value).normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
}

export function matchesAmbVariantSelection(
  attributes: Record<string, unknown>, color: string, size: string,
): boolean {
  if (normalized(ambVariantColor(attributes)) !== normalized(color)) return false;
  // Bags are sold as "One Size" in the store; the supplier may carry a single
  // descriptive Size ("Luxury Bag", "29x23x10cm") or none. Colour decides, and
  // the bridge still blocks the order unless exactly one variant matches.
  if (normalized(size) === "one size") return true;
  return normalized(ambVariantSize(attributes)) === normalized(size);
}

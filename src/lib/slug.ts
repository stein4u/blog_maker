/** URL-safe segment for tags/categories (supports Unicode). */
export function toParam(value: string): string {
  return encodeURIComponent(value.trim());
}

export function fromParam(segment: string): string {
  return decodeURIComponent(segment);
}

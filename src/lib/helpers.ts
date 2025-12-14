/**
 * Parsea el campo images de un producto (JSON string a array)
 * Compatible con SQLite (string) y PostgreSQL (array nativo)
 */
export function parseProductImages(images: string | string[]): string[] {
  if (Array.isArray(images)) {
    return images;
  }
  try {
    return JSON.parse(images);
  } catch {
    return [];
  }
}


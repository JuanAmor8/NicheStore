import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  description: z
    .string()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(2000, "La descripción no puede exceder 2000 caracteres"),
  price: z
    .number()
    .positive("El precio debe ser mayor a 0")
    .max(999999.99, "El precio es demasiado alto"),
  comparePrice: z
    .number()
    .positive("El precio de comparación debe ser mayor a 0")
    .optional()
    .nullable(),
  stock: z.number().int().min(0, "El stock no puede ser negativo"),
  images: z
    .array(z.string().url("Debe ser una URL válida"))
    .min(1, "Debe tener al menos una imagen"),
  categoryId: z.string().min(1, "Debe seleccionar una categoría"),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
});

export type ProductFormData = z.infer<typeof productSchema>;

export const productFilterSchema = z.object({
  categorySlug: z.string().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  search: z.string().optional(),
  featured: z.boolean().optional(),
});

export type ProductFilters = z.infer<typeof productFilterSchema>;


import { z } from "zod";

export const checkoutSchema = z.object({
  email: z
    .string()
    .email("Ingresa un correo electrónico válido"),
  name: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre es demasiado largo"),
  address: z
    .string()
    .min(5, "La dirección debe tener al menos 5 caracteres")
    .max(200, "La dirección es demasiado larga"),
  city: z
    .string()
    .min(2, "La ciudad debe tener al menos 2 caracteres")
    .max(100, "El nombre de la ciudad es demasiado largo"),
  state: z
    .string()
    .min(2, "El estado debe tener al menos 2 caracteres")
    .max(100, "El nombre del estado es demasiado largo"),
  zip: z
    .string()
    .min(4, "El código postal debe tener al menos 4 caracteres")
    .max(10, "El código postal es demasiado largo"),
  country: z
    .string()
    .default("MX"),
  notes: z
    .string()
    .max(500, "Las notas no pueden exceder 500 caracteres")
    .optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

export const cartItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().positive(),
});

export type CartItemInput = z.infer<typeof cartItemSchema>;


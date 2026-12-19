import { z } from "zod";

const fields = {
  name: z.string().trim().min(1).max(100),
  price: z.number().nonnegative().max(1_000_000),
  stock: z.number().int().nonnegative(),
};

export const idParams = z.strictObject({
  id: z.coerce.number().int().positive(),
});

export const createProductBody = z.strictObject({
  ...fields,
  stock: fields.stock.default(0),
});

export const updateProductBody = z
  .strictObject(fields)
  .partial()
  .refine(
    (o) => Object.keys(o).length > 0,
    "Provide at least one field to update",
  );

export const listProductQuery = z.strictObject({
  maxPrice: z.coerce.number().nonnegative().optional(),
  sort: z.enum(["price", "name"]).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().min(1).max(100).default(3),
  after: z.coerce.number().int().positive().optional(),
});

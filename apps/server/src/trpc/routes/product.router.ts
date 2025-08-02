import { router, publicProcedure } from "../trpc";
import { z } from "zod";
import { products } from "../../db";

const productInput = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().nonnegative(),
  categoryId: z.string(),
  inStock: z.boolean(),
});

export const productRouter = router({
  list: publicProcedure.query(() => products),

  getById: publicProcedure.input(z.string()).query(({ input }) => {
    return products.find((p) => p.id === input);
  }),

  create: publicProcedure.input(productInput).mutation(({ input }) => {
    products.push(input);
    return input;
  }),

  delete: publicProcedure.input(z.string()).mutation(({ input }) => {
    const index = products.findIndex((p) => p.id === input);
    if (index !== -1) {
      const removed = products.splice(index, 1);
      return removed[0];
    }
    throw new Error("Product not found");
  }),
});

import { router, publicProcedure } from "../trpc";
import { z } from "zod";
import { categories } from "../../db";

const categoryInput = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
});

export const categoryRouter = router({
  list: publicProcedure.query(() => categories),

  getById: publicProcedure.input(z.string()).query(({ input }) => {
    return categories.find((cat) => cat.id === input);
  }),

  create: publicProcedure.input(categoryInput).mutation(({ input }) => {
    categories.push(input);
    return input;
  }),

  delete: publicProcedure.input(z.string()).mutation(({ input }) => {
    const index = categories.findIndex((cat) => cat.id === input);
    if (index !== -1) {
      const removed = categories.splice(index, 1);
      return removed[0];
    }
    throw new Error("Category not found");
  }),
});

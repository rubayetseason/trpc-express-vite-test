import { router, publicProcedure } from "../trpc";
import { z } from "zod";
import { products } from "../../db";

export const productRouter = router({
  list: publicProcedure.query(() => products),

  getById: publicProcedure.input(z.string()).query(({ input }) => {
    return products.find((p) => p.id === input);
  }),
});

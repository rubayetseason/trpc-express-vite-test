import { router, publicProcedure } from "../trpc";
import { z } from "zod";
import { categories } from "../../db";

export const categoryRouter = router({
  list: publicProcedure.query(() => categories),

  getById: publicProcedure.input(z.string()).query(({ input }) => {
    return categories.find((cat) => cat.id === input);
  }),
});

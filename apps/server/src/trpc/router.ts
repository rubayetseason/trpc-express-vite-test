import { categoryRouter } from "./routes/category.router";
import { productRouter } from "./routes/product.router";
import { router } from "./trpc";
export const appRouter = router({
  category: categoryRouter,
  product: productRouter,
});

export type AppRouter = typeof appRouter;

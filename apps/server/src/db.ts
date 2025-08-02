import { Category, Product } from "types";

export const categories: Category[] = [
  { id: "1", name: "Beverages", description: "Drinks" },
  { id: "2", name: "Snacks", description: "Crunchy foods" },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Mango Juice",
    price: 99,
    categoryId: "1",
    inStock: true,
  },
  {
    id: "p2",
    name: "Potato Chips",
    price: 45,
    categoryId: "2",
    inStock: true,
  },
];

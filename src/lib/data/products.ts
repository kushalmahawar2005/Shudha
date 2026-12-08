import "server-only";

import { cache } from "react";
import { connection } from "next/server";
import type { Product } from "@/types";

/**
 * Data-access layer for products.
 *
 * Every function here calls `connection()`, so it runs on the server for each
 * incoming request (SSR) instead of being prerendered at build time.
 * Replace the in-memory array with your database or API calls.
 *
 * To cache a function instead, swap `await connection()` for:
 *   "use cache";
 *   cacheLife("hours");
 */

const products: Product[] = [
  {
    id: "1",
    name: "Sample Product One",
    description: "Placeholder product used to demonstrate server rendering.",
    category: "general",
    price: 499,
  },
  {
    id: "2",
    name: "Sample Product Two",
    description: "Another placeholder item. Replace with real data.",
    category: "general",
    price: 899,
  },
  {
    id: "3",
    name: "Sample Product Three",
    description: "Data is read on the server for every request.",
    category: "featured",
    price: 1299,
  },
];

export async function getProducts(query?: string): Promise<Product[]> {
  await connection();

  const q = query?.trim().toLowerCase();
  if (!q) return products;

  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q),
  );
}

/**
 * Wrapped in React `cache()` so generateMetadata and the page share one
 * lookup per request.
 */
export const getProductById = cache(
  async (id: string): Promise<Product | null> => {
    await connection();
    return products.find((product) => product.id === id) ?? null;
  },
);

import { getProducts } from "@/lib/data/products";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "./product-card";

/** Server Component: fetches products on the server for each request. */
export async function ProductList({ query }: { query?: string }) {
  const products = await getProducts(query);

  if (products.length === 0) {
    return (
      <p className="text-muted-foreground">
        No products match &ldquo;{query}&rdquo;.
      </p>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

export function ProductListSkeleton() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, i) => (
        <li key={i}>
          <Skeleton className="h-40 rounded-lg" />
        </li>
      ))}
    </ul>
  );
}

import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="block rounded-lg border border-border p-5 transition-colors hover:bg-muted"
    >
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {product.category}
      </p>
      <h2 className="mt-1 font-semibold">{product.name}</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {product.description}
      </p>
      <p className="mt-4 font-medium">{formatPrice(product.price)}</p>
    </Link>
  );
}

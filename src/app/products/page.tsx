import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { ProductSearch } from "@/components/products/product-search";
import {
  ProductList,
  ProductListSkeleton,
} from "@/components/products/product-list";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage({
  searchParams,
}: PageProps<"/products">) {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Products</h1>
      <div className="mt-6">
        <ProductSearch />
      </div>

      {/* searchParams is request data: read it inside Suspense so the
          heading and search form stay in the prerendered shell. */}
      <div className="mt-8">
        <Suspense fallback={<ProductListSkeleton />}>
          {searchParams.then(({ q }) => (
            <ProductList query={typeof q === "string" ? q : undefined} />
          ))}
        </Suspense>
      </div>
    </Container>
  );
}

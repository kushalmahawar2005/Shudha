import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export async function generateMetadata({
  params,
}: PageProps<"/products/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  return product
    ? { title: product.name, description: product.description }
    : { title: "Product not found" };
}

export default function ProductPage({ params }: PageProps<"/products/[id]">) {
  return (
    <Container className="py-16">
      <Link
        href="/products"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        &larr; All products
      </Link>

      {/* params is request data here (no generateStaticParams), so the
          product renders on the server per request inside Suspense. */}
      <Suspense fallback={<ProductDetailSkeleton />}>
        {params.then(({ id }) => (
          <ProductDetail id={id} />
        ))}
      </Suspense>
    </Container>
  );
}

async function ProductDetail({ id }: { id: string }) {
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <article className="mt-6">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {product.category}
      </p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">
        {product.name}
      </h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        {product.description}
      </p>
      <p className="mt-6 text-xl font-medium">{formatPrice(product.price)}</p>
    </article>
  );
}

function ProductDetailSkeleton() {
  return (
    <div className="mt-6 space-y-4">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-9 w-72" />
      <Skeleton className="h-16 w-full max-w-xl" />
    </div>
  );
}

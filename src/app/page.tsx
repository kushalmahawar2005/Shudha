import { Suspense } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";
import { RequestInfo } from "@/components/request-info";

export default function HomePage() {
  return (
    <Container className="py-16">
      {/* Static: part of the prerendered shell */}
      <h1 className="text-4xl font-semibold tracking-tight">
        {siteConfig.name}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        {siteConfig.description}
      </p>
      <Link
        href="/products"
        className="mt-8 inline-flex h-11 items-center rounded-md bg-foreground px-5 text-sm font-medium text-background"
      >
        Browse products
      </Link>

      {/* Request-time: rendered on the server for each request, streamed in */}
      <section className="mt-16">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Server-rendered per request
        </h2>
        <Suspense fallback={<Skeleton className="h-20" />}>
          <RequestInfo />
        </Suspense>
      </section>
    </Container>
  );
}

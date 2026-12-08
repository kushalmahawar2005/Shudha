import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "About",
};

/** Fully static page: no request data, so it is prerendered at build time. */
export default function AboutPage() {
  return (
    <Container className="py-16">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        {siteConfig.name} is built with Next.js App Router. Replace this copy
        with your own.
      </p>
    </Container>
  );
}

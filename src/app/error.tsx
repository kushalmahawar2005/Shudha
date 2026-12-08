"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { Container } from "@/components/ui/container";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Send to your error reporting service here.
    console.error(error);
  }, [error]);

  return (
    <Container className="py-16">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 h-10 rounded-md bg-foreground px-4 text-sm font-medium text-background"
      >
        Try again
      </button>
    </Container>
  );
}

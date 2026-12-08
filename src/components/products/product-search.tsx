import Form from "next/form";

/**
 * Submits as a GET to /products?q=..., using client-side navigation.
 * Works without JavaScript (progressive enhancement).
 */
export function ProductSearch({ defaultValue }: { defaultValue?: string }) {
  return (
    <Form action="/products" className="flex gap-2">
      <label htmlFor="product-search" className="sr-only">
        Search products
      </label>
      <input
        id="product-search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search products"
        className="h-10 w-full max-w-xs rounded-md border border-border bg-background px-3 text-sm"
      />
      <button
        type="submit"
        className="h-10 rounded-md bg-foreground px-4 text-sm font-medium text-background"
      >
        Search
      </button>
    </Form>
  );
}

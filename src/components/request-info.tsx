import { headers } from "next/headers";
import { io } from "next/cache";

/**
 * Reads request headers, so it renders on the server per request.
 * Must be wrapped in <Suspense> by the caller.
 */
export async function RequestInfo() {
  const requestHeaders = await headers();
  const userAgent = requestHeaders.get("user-agent") ?? "unknown";
  await io(); // marks the timestamp below as per-request
  const renderedAt = new Date().toISOString();

  return (
    <dl className="grid gap-2 rounded-lg border border-border p-4 text-sm sm:grid-cols-[auto_1fr]">
      <dt className="font-medium">Rendered on server at</dt>
      <dd className="font-mono text-muted-foreground">{renderedAt}</dd>
      <dt className="font-medium">User agent</dt>
      <dd className="truncate font-mono text-muted-foreground">{userAgent}</dd>
    </dl>
  );
}

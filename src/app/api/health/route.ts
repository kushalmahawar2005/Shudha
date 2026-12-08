import { io } from "next/cache";
import { connection } from "next/server";

/** GET /api/health — runs per request, never prerendered. */
export async function GET() {
  await connection();
  await io();
  return Response.json({ status: "ok", timestamp: new Date().toISOString() });
}

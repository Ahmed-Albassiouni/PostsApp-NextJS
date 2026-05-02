import { NextResponse } from "next/server";
import { MOCK_POSTS } from "@/lib/mockData";

/**
 * GET /api/posts
 * Local mock endpoint that mirrors https://jsonplaceholder.typicode.com/posts
 * Used as a fallback when the external API is unreachable (e.g., network restrictions).
 */
export async function GET() {
  return NextResponse.json(MOCK_POSTS);
}

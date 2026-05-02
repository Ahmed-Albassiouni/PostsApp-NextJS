import { NextResponse } from "next/server";
import { MOCK_POSTS } from "@/lib/mockData";

/**
 * GET /api/posts/[id]
 * Local mock endpoint that mirrors https://jsonplaceholder.typicode.com/posts/:id
 */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const post = MOCK_POSTS.find((p) => p.id === Number(id));

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}

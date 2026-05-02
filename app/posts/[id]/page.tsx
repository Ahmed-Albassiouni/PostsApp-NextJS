import Link from "next/link";
import { getPostById } from "@/lib/posts";

export default async function PostDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ strategy?: string }>;
}) {
  const { id } = await params;
  const { strategy = "force-cache" } = await searchParams;

  const post = await getPostById(id);

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        href={`/posts?strategy=${strategy}`}
        className="text-blue-600 hover:underline text-sm mb-6 inline-block"
      >
        ← Back to Posts
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 shadow p-8">
        <span className="text-xs font-semibold text-blue-500 bg-blue-50 px-2 py-1 rounded-full">
          Post #{post.id}
        </span>

        <h1 className="text-2xl font-bold text-gray-900 capitalize mt-4 mb-4">
          {post.title}
        </h1>

        <hr className="mb-4" />

        <p className="text-gray-600 leading-relaxed">{post.body}</p>

        <div className="mt-6 flex gap-2 text-xs text-gray-400">
          <span className="bg-gray-100 px-2 py-1 rounded">User #{post.userId}</span>
          <span className="bg-gray-100 px-2 py-1 rounded">Post #{post.id}</span>
        </div>
      </div>
    </div>
  );
}

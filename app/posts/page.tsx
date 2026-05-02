import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getPostsForceCache, getPostsNoStore, getPostsRevalidate } from "@/lib/posts";
import { Post } from "@/types/post";

/**
 * /posts — Server Component
 * Fetches posts using one of three caching strategies based on ?strategy= query param.
 */
export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ strategy?: string }>;
}) {
  const { strategy = "force-cache" } = await searchParams;

  let posts: Post[];

  if (strategy === "no-store") {
    posts = await getPostsNoStore();
  } else if (strategy === "revalidate") {
    posts = await getPostsRevalidate();
  } else {
    posts = await getPostsForceCache();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">All Posts</h1>

      {/* Caching strategy switcher */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <Link
          href="/posts?strategy=force-cache"
          className={`px-4 py-2 rounded font-medium text-sm border transition ${
            strategy === "force-cache"
              ? "bg-blue-600 text-white border-blue-600"
              : "bg-white text-blue-600 border-blue-300 hover:bg-blue-50"
          }`}
        >
           force-cache
        </Link>
        <Link
          href="/posts?strategy=no-store"
          className={`px-4 py-2 rounded font-medium text-sm border transition ${
            strategy === "no-store"
              ? "bg-red-500 text-white border-red-500"
              : "bg-white text-red-500 border-red-300 hover:bg-red-50"
          }`}
        >
           no-store
        </Link>
        <Link
          href="/posts?strategy=revalidate"
          className={`px-4 py-2 rounded font-medium text-sm border transition ${
            strategy === "revalidate"
              ? "bg-green-600 text-white border-green-600"
              : "bg-white text-green-600 border-green-300 hover:bg-green-50"
          }`}
        >
           revalidate (ISR)
        </Link>
      </div>

      {/* Active strategy info */}
      <p className="text-sm text-gray-500 mb-6 bg-white border rounded px-4 py-2">
        {strategy === "force-cache" && " force-cache: Data cached indefinitely after first fetch."}
        {strategy === "no-store" && " no-store: Fresh fetch on every request — no caching."}
        {strategy === "revalidate" && " revalidate: Cached and refreshed in background every 10 seconds (ISR)."}
      </p>

      {/* Posts grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} strategy={strategy} />
        ))}
      </div>
    </div>
  );
}

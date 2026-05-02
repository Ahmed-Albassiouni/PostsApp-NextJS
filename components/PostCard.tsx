import Link from "next/link";
import { Post } from "@/types/post";

interface PostCardProps {
  post: Post;
  strategy: string;
}

export default function PostCard({ post, strategy }: PostCardProps) {
  return (
    <Link
      href={`/posts/${post.id}?strategy=${strategy}`}
      className="block bg-white rounded-lg border border-gray-200 p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition"
    >
      <span className="text-xs font-semibold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">
        #{post.id}
      </span>
      <h2 className="font-semibold text-gray-800 capitalize mt-2 mb-1 line-clamp-2">
        {post.title}
      </h2>
      <p className="text-sm text-gray-500 line-clamp-2">{post.body}</p>
      <span className="text-xs text-blue-500 mt-3 inline-block hover:underline">
        Read more →
      </span>
    </Link>
  );
}

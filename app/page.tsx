import Link from "next/link";

export default function HomePage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to PostsApp
      </h1>
      <p className="text-gray-500 mb-8 text-lg">
        A Next.js App Router demo — Navbar, Posts list, Dynamic routes & Caching strategies.
      </p>
      <Link
        href="/posts"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        View All Posts
      </Link>
    </div>
  );
}

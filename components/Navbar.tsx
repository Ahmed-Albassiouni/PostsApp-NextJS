import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 shadow">
      <div className="max-w-4xl mx-auto flex items-center gap-6">
        <Link href="/" className="text-xl font-bold hover:text-blue-200">
          PostsApp
        </Link>
        <Link href="/posts" className="hover:text-blue-200">
          Posts
        </Link>
      </div>
    </nav>
  );
}

import { Post } from "@/types/post";

/**
 * Base URL for data fetching.
 *
 * In Next.js App Router, server components run on the server where
 * relative URLs don't work — we need an absolute URL.
 *
 * We use our own internal API routes (/api/posts) which mirror the
 * JSONPlaceholder API. This avoids external network dependency and
 * lets us demonstrate all three caching strategies reliably.
 *
 * NEXT_PUBLIC_BASE_URL should be set in .env.local for production.
 * Falls back to localhost:3000 for local development.
 */
const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ||
  (process.env.NODE_ENV === "production"
    ? "http://localhost:3000"
    : "http://localhost:3000");

// ─────────────────────────────────────────────────────────────────────────────
// Strategy 1 — force-cache (default)
//
// Next.js caches the response indefinitely (until a full rebuild).
// The data is fetched once and served from cache on every subsequent request.
// Best for: static content, rarely-changing data.
// ─────────────────────────────────────────────────────────────────────────────
export async function getPostsForceCache(): Promise<Post[]> {
  console.log("📦 [force-cache] Fetching posts — will be cached indefinitely");

  const res = await fetch(`${BASE_URL}/api/posts`, {
    cache: "force-cache", // explicitly opt-in to permanent caching
  });

  if (!res.ok) throw new Error(`force-cache fetch failed: ${res.status}`);
  return res.json();
}

// ─────────────────────────────────────────────────────────────────────────────
// Strategy 2 — no-store
//
// Next.js skips the cache entirely. A fresh network request is made on every
// single render. Equivalent to SSR (Server-Side Rendering) in the Pages Router.
// Best for: real-time data, user-specific content, dashboards.
// ─────────────────────────────────────────────────────────────────────────────
export async function getPostsNoStore(): Promise<Post[]> {
  console.log("🔄 [no-store] Fetching posts — fresh request every time, no cache");

  const res = await fetch(`${BASE_URL}/api/posts`, {
    cache: "no-store", // opt-out of caching completely
  });

  if (!res.ok) throw new Error(`no-store fetch failed: ${res.status}`);
  return res.json();
}

// ─────────────────────────────────────────────────────────────────────────────
// Strategy 3 — revalidate / ISR (Incremental Static Regeneration)
//
// Next.js caches the response and revalidates it in the background after
// `revalidate` seconds. Stale data is served instantly while fresh data is
// fetched behind the scenes.
// Best for: content that changes occasionally (blogs, product listings, etc.)
// ─────────────────────────────────────────────────────────────────────────────
export async function getPostsRevalidate(): Promise<Post[]> {
  console.log("⏱️  [revalidate] Fetching posts — cached, revalidates every 10s (ISR)");

  const res = await fetch(`${BASE_URL}/api/posts`, {
    next: { revalidate: 10 }, // ISR: refresh cache every 10 seconds
  });

  if (!res.ok) throw new Error(`revalidate fetch failed: ${res.status}`);
  return res.json();
}

// ─────────────────────────────────────────────────────────────────────────────
// Single post — used by the [id] details page
// Uses force-cache since individual posts don't change.
// ─────────────────────────────────────────────────────────────────────────────
export async function getPostById(id: string): Promise<Post> {
  console.log(`📄 [force-cache] Fetching post #${id}`);

  const res = await fetch(`${BASE_URL}/api/posts/${id}`, {
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new Error(`Post #${id} not found (status ${res.status})`);
  }
  return res.json();
}

"use client";

import ErrorMessage from "@/components/ErrorMessage";
import { useEffect } from "react";

export default function PostsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[PostsError]", error.message);
  }, [error]);

  return (
    <ErrorMessage
      message={`Failed to load posts: ${error.message}`}
      reset={reset}
    />
  );
}

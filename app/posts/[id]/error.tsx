"use client";

import ErrorMessage from "@/components/ErrorMessage";
import { useEffect } from "react";

export default function PostDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[PostDetailError]", error.message);
  }, [error]);

  return (
    <ErrorMessage
      message={`Could not load this post: ${error.message}`}
      reset={reset}
    />
  );
}

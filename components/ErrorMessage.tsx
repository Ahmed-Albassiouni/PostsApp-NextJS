"use client";

interface ErrorMessageProps {
  message?: string;
  reset?: () => void;
}

export default function ErrorMessage({
  message = "Something went wrong.",
  reset,
}: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      <div className="text-5xl">⚠️</div>
      <h2 className="text-xl font-bold text-gray-800">Oops! An error occurred</h2>
      <p className="text-gray-500 max-w-sm text-sm">{message}</p>
      {reset && (
        <button
          onClick={reset}
          className="mt-2 px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          Try again
        </button>
      )}
    </div>
  );
}

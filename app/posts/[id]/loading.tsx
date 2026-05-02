export default function PostDetailLoading() {
  return (
    <div className="max-w-2xl mx-auto animate-pulse">
      <div className="h-4 w-24 bg-gray-200 rounded mb-6" />
      <div className="bg-white rounded-xl border border-gray-200 shadow p-8 space-y-4">
        <div className="h-5 w-16 bg-blue-100 rounded-full" />
        <div className="h-7 bg-gray-200 rounded w-3/4" />
        <div className="h-7 bg-gray-200 rounded w-1/2" />
        <hr />
        <div className="space-y-2">
          <div className="h-4 bg-gray-100 rounded w-full" />
          <div className="h-4 bg-gray-100 rounded w-full" />
          <div className="h-4 bg-gray-100 rounded w-5/6" />
        </div>
      </div>
    </div>
  );
}

import Loader from "@/components/Loader";

export default function PostsLoading() {
  return (
    <div>
      <div className="h-8 w-40 bg-gray-200 rounded mb-6 animate-pulse" />
      <Loader />
    </div>
  );
}

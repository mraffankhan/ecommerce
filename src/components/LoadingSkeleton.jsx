export default function LoadingSkeleton() {
  return (
    <div className="flex flex-col animate-pulse">
      <div className="aspect-[4/5] bg-gray-200 mb-4 rounded-sm"></div>
      <div className="flex flex-col items-center">
        <div className="h-3 w-1/3 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 w-2/3 bg-gray-200 rounded mb-2"></div>
        <div className="h-4 w-1/4 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
}

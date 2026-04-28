export default function StudentUnlocksLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Skeleton */}
      <div className="bg-white border-b animate-pulse">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="h-8 bg-gray-200 rounded w-32"></div>
            <div className="h-6 bg-gray-200 rounded w-32"></div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs Skeleton */}
        <div className="flex gap-4 mb-8">
          <div className="h-12 bg-gray-200 rounded w-48"></div>
          <div className="h-12 bg-gray-200 rounded w-40"></div>
        </div>

        {/* Unlock Cards Skeleton */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
                <div className="flex gap-6">
                  {/* Property Photo Skeleton */}
                  <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div>

                  {/* Property Details Skeleton */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="h-5 bg-gray-200 rounded w-48 mb-1"></div>
                        <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                        <div className="h-6 bg-gray-200 rounded w-32"></div>
                      </div>
                      <div className="text-right">
                        <div className="h-3 bg-gray-200 rounded w-20 mb-1"></div>
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                      </div>
                    </div>

                    {/* Contact Actions Skeleton */}
                    <div className="flex gap-3 mb-4">
                      <div className="h-10 bg-gray-200 rounded w-16"></div>
                      <div className="h-10 bg-gray-200 rounded w-24"></div>
                      <div className="h-10 bg-gray-200 rounded w-28"></div>
                    </div>

                    {/* Status Actions Skeleton */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="h-10 bg-gray-200 rounded w-32"></div>
                      <div className="h-10 bg-gray-200 rounded w-32"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

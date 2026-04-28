export default function ListingDetailLoading() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-12">
        
        {/* LEFT COLUMN - 60% */}
        <div className="lg:w-[60%] flex flex-col gap-12">
          {/* Photos Skeleton */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 animate-pulse">
            <div className="w-full h-96 bg-gray-200 rounded-2xl"></div>
          </div>
          
          {/* Video Walkthrough Skeleton */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 animate-pulse">
            <div className="h-7 bg-gray-200 rounded w-48 mb-6"></div>
            <div className="w-full h-64 bg-gray-200 rounded-2xl"></div>
          </div>

          {/* About Skeleton */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 animate-pulse">
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="h-8 bg-gray-200 rounded w-40"></div>
              <div className="h-8 bg-gray-200 rounded w-32"></div>
            </div>

            <div className="h-12 bg-gray-200 rounded w-3/4 mb-8"></div>
            
            <div className="space-y-2 mb-10">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/5"></div>
            </div>
            
            {/* Landlord Row Skeleton */}
            <div className="flex items-center gap-5 p-6 bg-slate-50 rounded-3xl border border-slate-100 mb-10">
              <div className="w-16 h-16 bg-gray-200 rounded-2xl"></div>
              <div className="flex-1">
                <div className="h-5 bg-gray-200 rounded w-48 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </div>
            </div>

            {/* Amenities Skeleton */}
            <div className="mb-12">
              <div className="h-8 bg-gray-200 rounded w-32 mb-8"></div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-10 h-10 bg-gray-200 rounded-full mb-3"></div>
                    <div className="h-3 bg-gray-200 rounded w-12"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Safety Section Skeleton */}
          <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white mb-12 animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-64 mb-8"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
              <div>
                <div className="flex items-end gap-2 mb-4">
                  <div className="h-16 bg-gray-700 rounded w-20"></div>
                  <div className="h-8 bg-gray-700 rounded w-16 mb-1"></div>
                </div>
                <div className="w-full bg-slate-800 h-3 rounded-full"></div>
                <div className="h-3 bg-gray-700 rounded w-48 mt-3"></div>
              </div>
              
              <div className="space-y-6">
                <div className="h-12 bg-gray-700 rounded w-full"></div>
                <div className="h-8 bg-gray-700 rounded w-32"></div>
                <div className="h-8 bg-gray-700 rounded w-28"></div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - 40% STICKY */}
        <div className="lg:w-[40%]">
          <div className="sticky top-24 space-y-6">
            
            {/* Price Card Skeleton */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 animate-pulse">
              <div className="mb-8">
                <div className="flex items-baseline gap-2 mb-2">
                  <div className="h-10 bg-gray-200 rounded w-32"></div>
                  <div className="h-5 bg-gray-200 rounded w-20"></div>
                </div>
                <div className="h-6 bg-gray-200 rounded w-40"></div>
              </div>

              <div className="flex items-center justify-between gap-2 mb-8 bg-slate-50 p-4 rounded-2xl">
                <div className="flex flex-col items-center flex-1 text-center border-r border-slate-200">
                  <div className="w-5 h-5 bg-gray-200 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-8"></div>
                </div>
                <div className="flex flex-col items-center flex-1 text-center border-r border-slate-200">
                  <div className="w-5 h-5 bg-gray-200 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-8"></div>
                </div>
                <div className="flex flex-col items-center flex-1 text-center">
                  <div className="w-5 h-5 bg-gray-200 rounded mb-1"></div>
                  <div className="h-3 bg-gray-200 rounded w-8"></div>
                </div>
              </div>

              <div className="border-t border-slate-100 mb-8"></div>

              {/* Unlock Button Skeleton */}
              <div className="h-16 bg-gray-200 rounded-2xl mb-6"></div>
              
              <div className="text-center space-y-3">
                <div className="h-4 bg-gray-200 rounded w-48 mx-auto"></div>
                <div className="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
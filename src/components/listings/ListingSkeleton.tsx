export function ListingSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col overflow-hidden animate-pulse">
      {/* Photo Placeholder */}
      <div className="aspect-[4/3] bg-slate-200 w-full" />
      
      {/* Card Body Placeholder */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <div className="h-6 bg-slate-200 rounded w-3/4 mb-2" />
        {/* Locality */}
        <div className="h-4 bg-slate-200 rounded w-1/2 mb-4" />
        
        {/* Safety Score Row */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-6 h-6 rounded-full bg-slate-200" />
          <div className="h-4 bg-slate-200 rounded w-24" />
        </div>
        
        {/* Price Row */}
        <div className="mb-4">
          <div className="h-6 bg-slate-200 rounded w-1/3 mb-1" />
          <div className="h-4 bg-slate-200 rounded w-1/4" />
        </div>
        
        {/* Amenities */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded bg-slate-200" />
          <div className="w-5 h-5 rounded bg-slate-200" />
          <div className="w-5 h-5 rounded bg-slate-200" />
        </div>
        
        {/* Button */}
        <div className="mt-auto w-full h-10 bg-slate-200 rounded-xl" />
      </div>
    </div>
  );
}
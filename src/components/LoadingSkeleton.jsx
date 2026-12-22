const LoadingSkeleton = ({ variant = 'cards', count = 3 }) => {
  if (variant === 'page') {
    return (
      <div className="mx-auto max-w-6xl animate-pulse space-y-6 px-4 py-10">
        <div className="h-8 w-64 rounded-xl bg-gray-200" />
        <div className="h-4 w-96 max-w-full rounded-lg bg-gray-100" />
        <div className="grid gap-6 md:grid-cols-3">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="h-64 rounded-2xl bg-gray-100" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white">
          <div className="h-44 w-full bg-gray-200" />
          <div className="space-y-3 p-4">
            <div className="h-5 w-3/4 rounded bg-gray-200" />
            <div className="h-3 w-1/2 rounded bg-gray-100" />
            <div className="h-10 w-full rounded-xl bg-gray-100" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;

export function CatalogSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="h-[7.25rem] border-y border-line lg:h-16" />
      <div className="mt-6 mb-8 h-5 w-28 bg-sand" />
      <ul className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <li key={index}>
            <div className="aspect-[4/5] animate-pulse bg-sand" />
            <div className="mt-4 h-5 w-2/3 bg-sand" />
            <div className="mt-2 h-4 w-1/3 bg-sand" />
          </li>
        ))}
      </ul>
    </div>
  );
}

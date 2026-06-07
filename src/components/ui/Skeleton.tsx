import clsx from 'clsx'

/** Base shimmer block. Compose with width/height utility classes. */
export function Skeleton({ className }: { className?: string }) {
  return <div className={clsx('animate-pulse rounded-md bg-gray-200', className)} />
}

/** Placeholder for a data table while rows load. */
export function TableSkeleton({ rows = 6, cols = 6 }: { rows?: number; cols?: number }) {
  return (
    <div>
      {/* header strip */}
      <div className="flex items-center gap-4 border-b border-line bg-gray-50 px-5 py-3">
        {Array.from({ length: cols }).map((_, c) => (
          <Skeleton key={c} className={clsx('h-3', c === 0 ? 'w-28' : 'flex-1')} />
        ))}
      </div>
      {/* body rows */}
      <div className="divide-y divide-line">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex items-center gap-4 px-5 py-4">
            {Array.from({ length: cols }).map((_, c) => (
              <Skeleton key={c} className={clsx('h-4', c === 0 ? 'w-40' : 'flex-1')} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Placeholder for the test detail / preview pages while the test loads. */
export function TestDetailSkeleton() {
  return (
    <div className="px-6 py-6">
      <Skeleton className="h-4 w-44" />
      <div className="mt-5 flex gap-6">
        <Skeleton className="hidden h-[40rem] w-64 shrink-0 rounded-xl md:block" />
        <div className="flex-1 space-y-5">
          <Skeleton className="h-44 w-full rounded-2xl" />
          <Skeleton className="h-7 w-1/3" />
          <Skeleton className="h-28 w-full rounded-xl" />
          <Skeleton className="h-28 w-full rounded-xl" />
          <Skeleton className="h-10 w-40" />
        </div>
      </div>
    </div>
  )
}

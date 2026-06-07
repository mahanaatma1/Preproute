import { useTests } from '@/hooks/useTests'
import { TEST_STATUS_META, TYPE_LABEL } from '@/utils/constants'
import { formatDate } from '@/utils/helpers'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/Spinner'
import { TableSkeleton } from '@/components/ui/Skeleton'

/** Read-only view of published / scheduled tests. */
export function TrackingPage() {
  const { data: tests = [], isLoading } = useTests()
  const tracked = tests.filter((t) => t.status === 'live' || t.status === 'scheduled')

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      <h1 className="text-xl font-bold text-ink">Test Tracking</h1>
      <p className="text-sm text-muted">Tests that are live or scheduled</p>

      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-white shadow-card">
        {isLoading ? (
          <TableSkeleton rows={6} cols={6} />
        ) : tracked.length === 0 ? (
          <EmptyState title="Nothing tracked yet" subtitle="Publish a test to see it here." />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-gray-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Test Name</th>
                <th className="px-5 py-3 font-semibold">Subject</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Scheduled</th>
                <th className="px-5 py-3 font-semibold">Expires</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {tracked.map((t) => {
                const meta = t.status ? TEST_STATUS_META[t.status] : null
                return (
                  <tr key={t.id} className="hover:bg-gray-50/60">
                    <td className="px-5 py-3 font-medium text-ink">{t.name}</td>
                    <td className="px-5 py-3 text-muted">{t.subject || '—'}</td>
                    <td className="px-5 py-3 text-muted">{TYPE_LABEL[t.type]}</td>
                    <td className="px-5 py-3">
                      <Badge className={meta?.className ?? ''}>{meta?.label ?? '—'}</Badge>
                    </td>
                    <td className="px-5 py-3 text-muted">{formatDate(t.scheduled_date)}</td>
                    <td className="px-5 py-3 text-muted">{formatDate(t.expiry_date)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

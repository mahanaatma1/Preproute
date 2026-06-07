import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Pencil, FileText, Eye, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useTests, useDeleteTest } from '@/hooks/useTests'
import { TEST_STATUS_META, TYPE_LABEL } from '@/utils/constants'
import { formatDate, getErrorMessage } from '@/utils/helpers'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/Spinner'
import { TableSkeleton } from '@/components/ui/Skeleton'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { EditTestModal } from '@/features/test-editor/EditTestModal'
import type { Test, TestStatus } from '@/types'

const PAGE_SIZE = 8

export function DashboardPage() {
  const navigate = useNavigate()
  const { data: tests = [], isLoading, isError } = useTests()
  const deleteTest = useDeleteTest()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | TestStatus>('all')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<Test | null>(null)
  const [toDelete, setToDelete] = useState<Test | null>(null)

  const filtered = useMemo(() => {
    return tests.filter((t) => {
      const matchesSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        (t.subject ?? '').toLowerCase().includes(search.toLowerCase())
      const matchesStatus = statusFilter === 'all' || t.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [tests, search, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const pageItems = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  const handleDelete = async () => {
    if (!toDelete) return
    try {
      await deleteTest.mutateAsync(toDelete.id)
      toast.success('Test deleted')
      setToDelete(null)
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-ink">Dashboard</h1>
          <p className="text-sm text-muted">All tests on the platform</p>
        </div>
        <Button onClick={() => navigate('/tests/new')}>
          <Plus className="h-4 w-4" />
          Create Test
        </Button>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search by name or subject…"
            className="field-input pl-9"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as 'all' | TestStatus)
            setPage(1)
          }}
          className="field-input w-44"
        >
          <option value="all">All statuses</option>
          <option value="draft">Draft</option>
          <option value="live">Live</option>
          <option value="scheduled">Scheduled</option>
          <option value="unpublished">Unpublished</option>
        </select>
      </div>

      {/* Table */}
      <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white shadow-card">
        {isLoading ? (
          <TableSkeleton rows={PAGE_SIZE} cols={8} />
        ) : isError ? (
          <EmptyState title="Couldn't load tests" subtitle="Please try again later." />
        ) : pageItems.length === 0 ? (
          <EmptyState title="No tests found" subtitle="Create your first test to get started." />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-gray-50 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Test Name</th>
                <th className="px-5 py-3 font-semibold">Subject</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 font-semibold">Questions</th>
                <th className="px-5 py-3 font-semibold">Marks</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Updated</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {pageItems.map((t) => {
                const meta = t.status ? TEST_STATUS_META[t.status] : null
                return (
                  <tr key={t.id} className="hover:bg-gray-50/60">
                    <td className="px-5 py-3 font-medium text-ink">{t.name}</td>
                    <td className="px-5 py-3 text-muted">{t.subject || '—'}</td>
                    <td className="px-5 py-3 text-muted">{TYPE_LABEL[t.type]}</td>
                    <td className="px-5 py-3 text-muted">{t.total_questions}</td>
                    <td className="px-5 py-3 text-muted">{t.total_marks}</td>
                    <td className="px-5 py-3">
                      <Badge className={meta?.className ?? 'bg-gray-100 text-gray-500'}>
                        {meta?.label ?? '—'}
                      </Badge>
                    </td>
                    <td className="px-5 py-3 text-muted">{formatDate(t.updated_at ?? t.created_at)}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <IconBtn title="Edit details" onClick={() => setEditing(t)}>
                          <Pencil className="h-4 w-4" />
                        </IconBtn>
                        <IconBtn
                          title="Add questions"
                          onClick={() => navigate(`/tests/${t.id}/questions`)}
                        >
                          <FileText className="h-4 w-4" />
                        </IconBtn>
                        <IconBtn
                          title="Preview & publish"
                          onClick={() => navigate(`/tests/${t.id}/preview`)}
                        >
                          <Eye className="h-4 w-4" />
                        </IconBtn>
                        <IconBtn title="Delete" danger onClick={() => setToDelete(t)}>
                          <Trash2 className="h-4 w-4" />
                        </IconBtn>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {filtered.length > PAGE_SIZE && (
        <div className="mt-4 flex items-center justify-between text-sm text-muted">
          <span>
            Showing {(current - 1) * PAGE_SIZE + 1}–{Math.min(current * PAGE_SIZE, filtered.length)} of{' '}
            {filtered.length}
          </span>
          <div className="flex items-center gap-2">
            <Button variant="outline" disabled={current <= 1} onClick={() => setPage(current - 1)}>
              Previous
            </Button>
            <span className="px-2 font-medium text-ink">
              {current} / {totalPages}
            </span>
            <Button
              variant="outline"
              disabled={current >= totalPages}
              onClick={() => setPage(current + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {editing && (
        <EditTestModal test={editing} open onClose={() => setEditing(null)} />
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete test"
        message={`Are you sure you want to delete "${toDelete?.name}"? This also removes its questions and cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteTest.isPending}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  )
}

function IconBtn({
  children,
  title,
  onClick,
  danger,
}: {
  children: React.ReactNode
  title: string
  onClick: () => void
  danger?: boolean
}) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={`grid h-8 w-8 place-items-center rounded-md transition hover:bg-gray-100 ${
        danger ? 'text-red-500 hover:bg-red-50' : 'text-muted hover:text-brand'
      }`}
    >
      {children}
    </button>
  )
}

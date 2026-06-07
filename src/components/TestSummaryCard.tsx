import { Clock, FileText, BarChart3, Pencil } from 'lucide-react'
import type { Test } from '@/types'
import { TYPE_LABEL, DIFFICULTY_LABEL } from '@/utils/constants'
import { Badge, TagPill } from '@/components/ui/Badge'

interface TestSummaryCardProps {
  test: Test
  onEdit?: () => void
}

export function TestSummaryCard({ test, onEdit }: TestSummaryCardProps) {
  return (
    <div className="rounded-xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-start justify-between">
        <Badge className="bg-navy text-white">{TYPE_LABEL[test.type]}</Badge>
        {onEdit && (
          <button
            onClick={onEdit}
            className="rounded-md p-1 text-brand hover:bg-brand-50"
            aria-label="Edit test"
          >
            <Pencil className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-3 flex items-center gap-3">
        <span className="text-lg font-bold text-ink">{test.name}</span>
        <Badge className="bg-teal-100 text-teal-700">{DIFFICULTY_LABEL[test.difficulty]}</Badge>
      </div>

      <div className="mt-4 flex flex-col gap-2.5 text-sm">
        <Row label="Subject">
          <span className="text-ink">{test.subject || '—'}</span>
        </Row>
        <Row label="Topic">
          <div className="flex flex-wrap gap-1.5">
            {(test.topics ?? []).length > 0
              ? test.topics!.map((t) => <TagPill key={t}>{t}</TagPill>)
              : '—'}
          </div>
        </Row>
        <Row label="Sub Topic">
          <div className="flex flex-wrap gap-1.5">
            {(test.sub_topics ?? []).length > 0
              ? test.sub_topics!.map((t) => <TagPill key={t}>{t}</TagPill>)
              : '—'}
          </div>
        </Row>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-sm text-muted">
        <Stat icon={Clock} value={`${test.total_time} Min`} />
        <Stat icon={FileText} value={`${test.total_questions} Q's`} />
        <Stat icon={BarChart3} value={`${test.total_marks} Marks`} />
      </div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span className="w-20 shrink-0 text-muted">{label}</span>
      <span className="text-muted">:</span>
      <div className="flex-1">{children}</div>
    </div>
  )
}

function Stat({ icon: Icon, value }: { icon: typeof Clock; value: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <Icon className="h-4 w-4" />
      {value}
    </span>
  )
}

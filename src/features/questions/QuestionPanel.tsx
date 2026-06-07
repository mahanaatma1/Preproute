import { CheckCircle2, Circle, ChevronsRight, ChevronsLeft } from 'lucide-react'
import clsx from 'clsx'
import { isComplete, type QuestionDraft } from './types'

interface QuestionPanelProps {
  drafts: QuestionDraft[]
  activeIndex: number
  targetTotal: number
  collapsed: boolean
  onSelect: (i: number) => void
  onToggle: () => void
}

export function QuestionPanel({
  drafts,
  activeIndex,
  targetTotal,
  collapsed,
  onSelect,
  onToggle,
}: QuestionPanelProps) {
  if (collapsed) {
    return (
      <button
        onClick={onToggle}
        className="sticky top-6 grid h-10 w-10 shrink-0 place-items-center self-start rounded-lg border border-line bg-white text-brand hover:bg-brand-50"
        title="Expand question list"
      >
        <ChevronsRight className="h-5 w-5" />
      </button>
    )
  }

  return (
    <div className="sticky top-6 flex h-[40rem] w-64 shrink-0 flex-col self-start rounded-xl border border-line bg-white p-4 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-muted">Question creation</h3>
        <button onClick={onToggle} className="text-brand hover:opacity-70" title="Collapse">
          <ChevronsLeft className="h-5 w-5" />
        </button>
      </div>
      <p className="mt-3 text-sm text-muted">
        Total Questions . <span className="font-semibold text-ink">{targetTotal}</span>
      </p>

      <div className="mt-4 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto scrollbar-thin pr-1">
        {drafts.map((d, i) => {
          const done = isComplete(d)
          const active = i === activeIndex
          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              className={clsx(
                'flex items-center justify-between rounded-lg border px-3 py-2.5 text-sm transition',
                active
                  ? 'border-green-300 bg-green-50'
                  : done
                    ? 'border-green-200 hover:bg-gray-50'
                    : 'border-line text-gray-400 hover:bg-gray-50',
              )}
            >
              <span className="flex items-center gap-2">
                {done ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <Circle className="h-4 w-4 text-gray-300" />
                )}
                <span className={done ? 'font-medium text-green-700' : ''}>Question {i + 1}</span>
              </span>
              <ChevronsRight className={clsx('h-4 w-4', done ? 'text-green-500' : 'text-gray-300')} />
            </button>
          )
        })}
      </div>
    </div>
  )
}

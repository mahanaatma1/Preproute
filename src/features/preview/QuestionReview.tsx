import clsx from 'clsx'
import { CheckCircle2 } from 'lucide-react'
import { EmptyState } from '@/components/ui/Spinner'
import type { Question, CorrectOption } from '@/types'

const OPTION_KEYS: CorrectOption[] = ['option1', 'option2', 'option3', 'option4']

export function QuestionReview({ questions }: { questions: Question[] }) {
  if (questions.length === 0) {
    return <EmptyState title="No questions yet" subtitle="Add questions before publishing." />
  }

  return (
    <div className="flex flex-col gap-4">
      {questions.map((q, i) => (
        <div key={q.id} className="rounded-xl border border-line bg-white p-5 shadow-card">
          <div className="flex items-start gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand">
              {i + 1}
            </span>
            <p className="pt-0.5 text-sm font-medium text-ink">{q.question}</p>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {OPTION_KEYS.map((key, idx) => {
              const isCorrect = q.correct_option === key
              return (
                <div
                  key={key}
                  className={clsx(
                    'flex items-center justify-between rounded-lg border px-3 py-2 text-sm',
                    isCorrect
                      ? 'border-green-300 bg-green-50 font-medium text-green-700'
                      : 'border-line text-ink',
                  )}
                >
                  <span>
                    <span className="mr-2 text-muted">{String.fromCharCode(65 + idx)}.</span>
                    {q[key]}
                  </span>
                  {isCorrect && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                </div>
              )
            })}
          </div>

          {q.explanation && (
            <p className="mt-3 rounded-lg bg-gray-50 px-3 py-2 text-sm text-muted">
              <span className="font-semibold text-ink">Solution: </span>
              {q.explanation}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

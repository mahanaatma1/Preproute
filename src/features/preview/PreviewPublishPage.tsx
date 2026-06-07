import { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate, useOutletContext } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import clsx from 'clsx'
import toast from 'react-hot-toast'
import { useTest, usePublishTest } from '@/hooks/useTests'
import { useFetchBulkQuestions } from '@/hooks/useQuestions'
import { LIVE_UNTIL_OPTIONS, type LiveUntilPreset } from '@/utils/constants'
import { presetToExpiry, combineDateTime, getErrorMessage } from '@/utils/helpers'
import { Button } from '@/components/ui/Button'
import { TestDetailSkeleton } from '@/components/ui/Skeleton'
import { TestSummaryCard } from '@/components/TestSummaryCard'
import { QuestionPanel } from '@/features/questions/QuestionPanel'
import type { QuestionDraft } from '@/features/questions/types'
import type { LayoutContext } from '@/components/layout/AppLayout'
import type { Question, TestStatus } from '@/types'

function draftFromQuestion(q: Question): QuestionDraft {
  return {
    question: q.question,
    option1: q.option1,
    option2: q.option2,
    option3: q.option3,
    option4: q.option4,
    correct_option: q.correct_option,
    explanation: q.explanation ?? '',
    difficulty: q.difficulty ?? '',
    topic: q.topic ?? '',
    sub_topic: q.sub_topic ?? '',
    media_url: q.media_url ?? '',
  }
}

type PublishMode = 'now' | 'schedule'

export function PreviewPublishPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: test, isLoading } = useTest(id)
  const { data: questions = [] } = useFetchBulkQuestions(test?.questions ?? [])
  const publish = usePublishTest()

  const [mode, setMode] = useState<PublishMode>('now')
  const [preset, setPreset] = useState<LiveUntilPreset>('always')
  const [endDate, setEndDate] = useState('')
  const [endTime, setEndTime] = useState('')
  const [scheduleDate, setScheduleDate] = useState('')
  const [scheduleTime, setScheduleTime] = useState('')

  // Question creation panel + sidebar collapse (mirrors the Question Creation screen).
  const [panelCollapsed, setPanelCollapsed] = useState(false)
  const [activeQuestion, setActiveQuestion] = useState(0)
  const drafts = useMemo(() => questions.map(draftFromQuestion), [questions])

  const { setSidebarCollapsed } = useOutletContext<LayoutContext>()
  useEffect(() => {
    setSidebarCollapsed(!panelCollapsed)
  }, [panelCollapsed, setSidebarCollapsed])
  useEffect(() => () => setSidebarCollapsed(false), [setSidebarCollapsed])

  if (isLoading || !test) return <TestDetailSkeleton />

  const questionCount = test.questions?.length ?? 0

  const handleConfirm = async () => {
    const status: TestStatus = mode === 'now' ? 'live' : 'scheduled'

    const expiry_date =
      preset === 'custom' ? combineDateTime(endDate, endTime) : presetToExpiry(preset)

    if (preset === 'custom' && !expiry_date) {
      toast.error('Please choose a valid end date')
      return
    }

    const scheduled_date =
      mode === 'schedule' ? combineDateTime(scheduleDate, scheduleTime) : null

    if (mode === 'schedule' && !scheduled_date) {
      toast.error('Please choose when to publish')
      return
    }

    try {
      await publish.mutateAsync({ id: test.id, args: { status, scheduled_date, expiry_date } })
      toast.success(mode === 'now' ? 'Test published & live!' : 'Test scheduled!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  return (
    <div className="px-6 py-6">
      <div className="flex gap-6">
        {/* Question creation panel */}
        <QuestionPanel
          drafts={drafts}
          activeIndex={activeQuestion}
          targetTotal={questionCount}
          collapsed={panelCollapsed}
          onSelect={setActiveQuestion}
          onToggle={() => setPanelCollapsed((c) => !c)}
        />

        {/* Main column */}
        <div className="min-w-0 flex-1">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-bold text-ink">Test created</h1>
        {questionCount > 0 && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            <CheckCircle2 className="h-4 w-4" />
            All {questionCount} Questions done
          </span>
        )}
      </div>

      <div className="mt-4">
        <TestSummaryCard test={test} />
      </div>

      {/* Publish controls */}
      <div className="mt-6 rounded-2xl border border-line bg-white p-6 shadow-card">
        <div className="inline-flex rounded-xl border border-line p-1">
          {(['now', 'schedule'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={clsx(
                'rounded-lg px-5 py-2 text-sm font-semibold transition',
                mode === m ? 'bg-brand text-white' : 'text-muted hover:text-ink',
              )}
            >
              {m === 'now' ? 'Publish Now' : 'Schedule Publish'}
            </button>
          ))}
        </div>

        {mode === 'schedule' && (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label">Publish Date</label>
              <input
                type="date"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Publish Time</label>
              <input
                type="time"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
                className="field-input"
              />
            </div>
          </div>
        )}

        <h3 className="mt-6 text-sm font-semibold text-ink">Live Until</h3>
        <p className="text-sm text-muted">Choose how long this test should remain available on the platform.</p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {LIVE_UNTIL_OPTIONS.map((o) => (
            <label key={o.value} className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                className="h-4 w-4 accent-brand"
                checked={preset === o.value}
                onChange={() => setPreset(o.value)}
              />
              {o.label}
            </label>
          ))}
        </div>

        {preset === 'custom' && (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label">Select End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="field-input"
              />
            </div>
            <div>
              <label className="field-label">Select End Time</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="field-input"
              />
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => navigate(`/tests/${test.id}/questions`)}>
            Cancel
          </Button>
          <Button onClick={handleConfirm} loading={publish.isPending}>
            Confirm
          </Button>
        </div>
      </div>
        </div>
      </div>
    </div>
  )
}

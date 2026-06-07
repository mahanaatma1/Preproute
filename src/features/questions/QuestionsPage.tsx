import { useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate, useOutletContext } from 'react-router-dom'
import type { LayoutContext } from '@/components/layout/AppLayout'
import { Plus, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useTest } from '@/hooks/useTests'
import { useBulkCreateQuestions, useFetchBulkQuestions } from '@/hooks/useQuestions'
import { attachQuestions } from '@/api/tests'
import { DIFFICULTIES, CORRECT_OPTIONS } from '@/utils/constants'
import { getErrorMessage } from '@/utils/helpers'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { TestDetailSkeleton } from '@/components/ui/Skeleton'
import { TestSummaryCard } from '@/components/TestSummaryCard'
import { EditTestModal } from '@/features/test-editor/EditTestModal'
import { QuestionPanel } from './QuestionPanel'
import { blankDraft, isComplete, type QuestionDraft } from './types'
import type { Question, QuestionPayload, CorrectOption, Difficulty } from '@/types'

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

export function QuestionsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: test, isLoading } = useTest(id)
  const existingIds = test?.questions ?? []
  const { data: existingQuestions } = useFetchBulkQuestions(existingIds)

  const bulkCreate = useBulkCreateQuestions()

  const [drafts, setDrafts] = useState<QuestionDraft[]>([blankDraft()])
  const [active, setActive] = useState(0)
  const [collapsed, setCollapsed] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  const [saving, setSaving] = useState(false)

  // Collapse the app sidebar while the Question creation panel is shown; when
  // the panel is hidden (collapsed), expand the sidebar again. Reset on leave.
  const { setSidebarCollapsed } = useOutletContext<LayoutContext>()
  useEffect(() => {
    setSidebarCollapsed(!collapsed)
  }, [collapsed, setSidebarCollapsed])
  useEffect(() => () => setSidebarCollapsed(false), [setSidebarCollapsed])

  // Hydrate drafts from already-saved questions (edit flow), once.
  if (!hydrated && existingQuestions && existingQuestions.length > 0) {
    setDrafts(existingQuestions.map(draftFromQuestion))
    setHydrated(true)
  }

  const completedCount = useMemo(() => drafts.filter(isComplete).length, [drafts])
  const current = drafts[active]

  const update = (patch: Partial<QuestionDraft>) => {
    setDrafts((prev) => prev.map((d, i) => (i === active ? { ...d, ...patch } : d)))
  }

  const addQuestion = () => {
    setDrafts((prev) => [...prev, blankDraft()])
    setActive(drafts.length)
  }

  const clearCurrent = () => update(blankDraft())

  const goSave = async () => {
    if (!test) return
    const complete = drafts.filter(isComplete)
    if (complete.length === 0) {
      toast.error('Add at least one complete question')
      return
    }
    const payload: QuestionPayload[] = complete.map((d) => ({
      type: 'mcq',
      subject: test.subject ?? '',
      question: d.question.trim(),
      option1: d.option1.trim(),
      option2: d.option2.trim(),
      option3: d.option3.trim(),
      option4: d.option4.trim(),
      correct_option: d.correct_option as CorrectOption,
      ...(d.explanation.trim() ? { explanation: d.explanation.trim() } : {}),
      ...(d.difficulty ? { difficulty: d.difficulty as Difficulty } : {}),
      ...(d.topic ? { topic: d.topic } : {}),
      ...(d.sub_topic ? { sub_topic: d.sub_topic } : {}),
      ...(d.media_url.trim() ? { media_url: d.media_url.trim() } : {}),
      test_id: test.id,
    }))

    setSaving(true)
    try {
      const created = await bulkCreate.mutateAsync(payload)
      const ids = created.map((q) => q.id)
      await attachQuestions(test.id, ids, test.correct_marks)
      toast.success(`Saved ${ids.length} question${ids.length > 1 ? 's' : ''}`)
      navigate(`/tests/${test.id}/preview`)
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  if (isLoading || !test) {
    return <TestDetailSkeleton />
  }

  const topicOptions = (test.topics ?? []).map((t) => ({ value: t, label: t }))
  const subTopicOptions = (test.sub_topics ?? []).map((t) => ({ value: t, label: t }))

  return (
    <div className="px-6 py-6">
      <div className="flex items-center justify-between">
        <Breadcrumb items={['Test Creation', 'Create Test', 'Chapter Wise']} />
        <Button onClick={() => navigate(`/tests/${test.id}/preview`)}>Publish</Button>
      </div>

      <div className="mt-5 flex gap-6">
        {/* Left panel */}
        <QuestionPanel
          drafts={drafts}
          activeIndex={active}
          targetTotal={test.total_questions}
          collapsed={collapsed}
          onSelect={setActive}
          onToggle={() => setCollapsed((c) => !c)}
        />

        {/* Main editor */}
        <div className="flex-1">
          <TestSummaryCard test={test} onEdit={() => setEditOpen(true)} />

          <div className="mt-6 flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">
              Question {active + 1}
              <span className="text-brand">/{test.total_questions}</span>
            </h2>
            <Button variant="outline" onClick={addQuestion}>
              <Plus className="h-4 w-4" />
              MCQ
            </Button>
          </div>

          <button
            onClick={clearCurrent}
            className="mt-3 flex items-center gap-1.5 text-sm font-medium text-red-500 hover:underline"
          >
            <Trash2 className="h-4 w-4" />
            Delete All Edits
          </button>

          {/* Question text */}
          <div className="mt-4 rounded-xl border border-line bg-white p-4 shadow-card">
            <textarea
              value={current.question}
              onChange={(e) => update({ question: e.target.value })}
              placeholder="Type here"
              className="min-h-[120px] w-full resize-y bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
          </div>

          {/* Options */}
          <p className="mt-6 text-sm font-semibold text-ink">Type the options below</p>
          <div className="mt-3 flex flex-col gap-3">
            {([1, 2, 3, 4] as const).map((n) => {
              const optKey = `option${n}` as const
              const corr = CORRECT_OPTIONS[n - 1]
              return (
                <div key={n} className="flex items-center gap-3">
                  <input
                    type="radio"
                    className="h-5 w-5 accent-brand"
                    checked={current.correct_option === corr}
                    onChange={() => update({ correct_option: corr })}
                    aria-label={`Mark option ${n} correct`}
                  />
                  <input
                    value={current[optKey]}
                    onChange={(e) => update({ [optKey]: e.target.value } as Partial<QuestionDraft>)}
                    placeholder="Type Option here"
                    className="field-input flex-1"
                  />
                </div>
              )
            })}
          </div>
          <p className="mt-2 text-xs text-muted">
            Select the radio next to the correct option.
          </p>

          {/* Solution */}
          <p className="mt-6 text-sm font-semibold text-ink">Add Solution</p>
          <div className="mt-3 rounded-xl border border-line bg-white p-4 shadow-card">
            <textarea
              value={current.explanation}
              onChange={(e) => update({ explanation: e.target.value })}
              placeholder="Type here"
              className="min-h-[90px] w-full resize-y bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
          </div>

          {/* Nav arrows */}
          <div className="mt-5 flex items-center justify-center gap-10 text-gray-400">
            <button
              disabled={active === 0}
              onClick={() => setActive(active - 1)}
              className="disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              disabled={active >= drafts.length - 1}
              onClick={() => setActive(active + 1)}
              className="disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Question settings */}
          <p className="mt-6 text-sm font-semibold text-ink">Question settings</p>
          <div className="mt-3 flex flex-col gap-4">
            <Select
              label="Level of Difficulty"
              placeholder="Select from Drop-down"
              options={DIFFICULTIES.map((d) => ({ value: d.value, label: d.label }))}
              value={current.difficulty}
              onChange={(e) => update({ difficulty: e.target.value as Difficulty })}
            />
            <Select
              label="Topic"
              placeholder="Select from Drop-down"
              options={topicOptions}
              value={current.topic}
              onChange={(e) => update({ topic: e.target.value })}
            />
            <Select
              label="Sub-topic"
              placeholder="Select from Drop-down"
              options={subTopicOptions}
              value={current.sub_topic}
              onChange={(e) => update({ sub_topic: e.target.value })}
            />
          </div>

          {/* Footer */}
          <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
            <Button variant="danger" onClick={() => navigate('/dashboard')}>
              Exit Test Creation
            </Button>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted">{completedCount} ready</span>
              <Button onClick={goSave} loading={saving}>
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>

      {editOpen && <EditTestModal test={test} open onClose={() => setEditOpen(false)} />}
    </div>
  )
}

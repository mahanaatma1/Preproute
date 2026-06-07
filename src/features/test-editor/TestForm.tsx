import { useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { testSchema, type TestForm as TestFormValues } from '@/schemas'
import { TEST_TYPES, DIFFICULTIES } from '@/utils/constants'
import { computeTotalMarks } from '@/utils/helpers'
import {
  useSubjects,
  useTopicsBySubject,
  useSubTopicsByTopics,
} from '@/hooks/useReference'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Stepper } from '@/components/ui/Stepper'
import { TagSelect } from '@/components/ui/TagSelect'
import { Button } from '@/components/ui/Button'
import type { Test } from '@/types'

/**
 * API-ready payload emitted by the form. The API stores subject/topics/sub_topics
 * as UUIDs (GET resolves them back to names), so we emit resolved IDs here while
 * the form internally works with names for display + edit prefill.
 */
export interface TestFormSubmit extends TestFormValues {
  total_marks: number
  subjectId: string
  topicIds: string[]
  subTopicIds: string[]
}

interface TestFormProps {
  defaultTest?: Test
  submitLabel: string
  onSubmit: (values: TestFormSubmit) => void
  onCancel: () => void
  submitting?: boolean
  /** In a modal we hide the breadcrumb / tab chrome handled by the page. */
  layout?: 'page' | 'modal'
}

const emptyDefaults: TestFormValues = {
  name: '',
  type: 'chapterwise',
  subject: '',
  topics: [],
  sub_topics: [],
  difficulty: 'easy',
  total_time: 60,
  wrong_marks: -1,
  unattempt_marks: 0,
  correct_marks: 5,
  total_questions: 50,
}

export function TestForm({
  defaultTest,
  submitLabel,
  onSubmit,
  onCancel,
  submitting,
  layout = 'page',
}: TestFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TestFormValues>({
    resolver: zodResolver(testSchema),
    defaultValues: defaultTest
      ? {
          name: defaultTest.name,
          type: defaultTest.type,
          subject: defaultTest.subject ?? '',
          topics: defaultTest.topics ?? [],
          sub_topics: defaultTest.sub_topics ?? [],
          difficulty: defaultTest.difficulty,
          total_time: defaultTest.total_time,
          wrong_marks: defaultTest.wrong_marks,
          unattempt_marks: defaultTest.unattempt_marks,
          correct_marks: defaultTest.correct_marks,
          total_questions: defaultTest.total_questions,
        }
      : emptyDefaults,
  })

  const { data: subjects = [] } = useSubjects()

  const subjectName = watch('subject')
  const selectedType = watch('type')
  const topics = watch('topics')
  const correctMarks = watch('correct_marks')
  const totalQuestions = watch('total_questions')

  const subjectId = useMemo(
    () => subjects.find((s) => s.name === subjectName)?.id,
    [subjects, subjectName],
  )
  const { data: topicOptions = [] } = useTopicsBySubject(subjectId)

  const selectedTopicIds = useMemo(
    () => topicOptions.filter((t) => topics.includes(t.name)).map((t) => t.id),
    [topicOptions, topics],
  )
  const { data: subTopicOptions = [] } = useSubTopicsByTopics(selectedTopicIds)

  const totalMarks = computeTotalMarks(correctMarks, totalQuestions)

  const submit = (values: TestFormValues) => {
    // Resolve display names -> UUIDs required by the API.
    const subTopicIds = subTopicOptions
      .filter((s) => values.sub_topics.includes(s.name))
      .map((s) => s.id)
    onSubmit({
      ...values,
      total_marks: totalMarks,
      subjectId: subjectId ?? '',
      topicIds: selectedTopicIds,
      subTopicIds,
    })
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-6">
      {/* Type tabs */}
      <Controller
        control={control}
        name="type"
        render={({ field }) => (
          <div className="inline-flex w-fit rounded-xl border border-line bg-white p-1">
            {TEST_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => field.onChange(t.value)}
                className={
                  selectedType === t.value
                    ? 'rounded-lg bg-brand-50 px-5 py-2 text-sm font-semibold text-brand'
                    : 'rounded-lg px-5 py-2 text-sm font-medium text-muted hover:text-ink'
                }
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Controller
          control={control}
          name="subject"
          render={({ field }) => (
            <Select
              label="Subject"
              options={subjects.map((s) => ({ value: s.name, label: s.name }))}
              value={field.value}
              onChange={(e) => {
                field.onChange(e.target.value)
                // Reset dependent fields when subject changes.
                setValue('topics', [])
                setValue('sub_topics', [])
              }}
              error={errors.subject?.message}
            />
          )}
        />

        <Input label="Name of Test" placeholder="Enter name of Test" error={errors.name?.message} {...register('name')} />

        <Controller
          control={control}
          name="topics"
          render={({ field }) => (
            <TagSelect
              label="Topic"
              value={field.value}
              options={topicOptions.map((t) => t.name)}
              onChange={(next) => {
                field.onChange(next)
                // Drop sub-topics that no longer belong to a selected topic.
                const validSubs = subTopicOptions.map((s) => s.name)
                setValue(
                  'sub_topics',
                  watch('sub_topics').filter((s) => validSubs.includes(s)),
                )
              }}
              disabled={!subjectId}
              placeholder={subjectId ? 'Choose from Drop-down' : 'Select a subject first'}
              error={errors.topics?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="sub_topics"
          render={({ field }) => (
            <TagSelect
              label="Sub Topic"
              value={field.value}
              options={subTopicOptions.map((s) => s.name)}
              onChange={field.onChange}
              disabled={selectedTopicIds.length === 0}
              placeholder={
                selectedTopicIds.length > 0 ? 'Choose from Drop-down' : 'Select a topic first'
              }
            />
          )}
        />

        <Input
          label="Duration (Minutes)"
          type="number"
          placeholder="Enter the time"
          error={errors.total_time?.message}
          {...register('total_time')}
        />

        <Controller
          control={control}
          name="difficulty"
          render={({ field }) => (
            <div>
              <label className="field-label">Test Difficulty Level</label>
              <div className="flex items-center gap-6 py-2.5">
                {DIFFICULTIES.map((d) => (
                  <label key={d.value} className="flex cursor-pointer items-center gap-2 text-sm">
                    <input
                      type="radio"
                      className="h-4 w-4 accent-brand"
                      checked={field.value === d.value}
                      onChange={() => field.onChange(d.value)}
                    />
                    {d.label}
                  </label>
                ))}
              </div>
            </div>
          )}
        />
      </div>

      {/* Marking scheme */}
      <div>
        <p className="mb-3 text-sm font-semibold text-ink">Marking Scheme:</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          <Controller
            control={control}
            name="wrong_marks"
            render={({ field }) => (
              <Stepper label="Wrong Answer" value={field.value} onChange={field.onChange} prefixSign />
            )}
          />
          <Controller
            control={control}
            name="unattempt_marks"
            render={({ field }) => (
              <Stepper label="Unattempted" value={field.value} onChange={field.onChange} prefixSign />
            )}
          />
          <Controller
            control={control}
            name="correct_marks"
            render={({ field }) => (
              <Stepper label="Correct Answer" value={field.value} onChange={field.onChange} min={0} prefixSign />
            )}
          />
          <Input
            label="No of Questions"
            type="number"
            placeholder="Ex: 50"
            error={errors.total_questions?.message}
            {...register('total_questions')}
          />
          <div>
            <label className="field-label">Total Marks</label>
            <input className="field-input" value={`${totalMarks} Marks`} disabled readOnly />
          </div>
        </div>
      </div>

      <div className={`flex items-center gap-3 ${layout === 'modal' ? 'justify-end' : 'justify-end'}`}>
        <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}

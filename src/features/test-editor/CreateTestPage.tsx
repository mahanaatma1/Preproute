import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useCreateTest } from '@/hooks/useTests'
import { getErrorMessage } from '@/utils/helpers'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { TestForm, type TestFormSubmit } from './TestForm'
import type { TestPayload } from '@/types'

export function CreateTestPage() {
  const navigate = useNavigate()
  const createTest = useCreateTest()

  const onSubmit = async (values: TestFormSubmit) => {
    const payload: TestPayload = {
      name: values.name,
      type: values.type,
      subject: values.subjectId,
      topics: values.topicIds,
      sub_topics: values.subTopicIds,
      correct_marks: values.correct_marks,
      wrong_marks: values.wrong_marks,
      unattempt_marks: values.unattempt_marks,
      difficulty: values.difficulty,
      total_time: values.total_time,
      total_marks: values.total_marks,
      total_questions: values.total_questions,
      status: 'draft', // Save as Draft until published
    }
    try {
      const test = await createTest.mutateAsync(payload)
      toast.success('Test created — add your questions')
      navigate(`/tests/${test.id}/questions`)
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-6">
      <Breadcrumb items={['Test Creation', 'Create Test', 'Chapter Wise']} />
      <div className="mt-5 rounded-2xl border border-line bg-white p-6 shadow-card">
        <TestForm
          submitLabel="Next"
          submitting={createTest.isPending}
          onSubmit={onSubmit}
          onCancel={() => navigate('/dashboard')}
        />
      </div>
    </div>
  )
}

import toast from 'react-hot-toast'
import { useUpdateTest } from '@/hooks/useTests'
import { getErrorMessage } from '@/utils/helpers'
import { Modal } from '@/components/ui/Modal'
import { TestForm, type TestFormSubmit } from './TestForm'
import type { Test } from '@/types'

interface EditTestModalProps {
  test: Test
  open: boolean
  onClose: () => void
}

export function EditTestModal({ test, open, onClose }: EditTestModalProps) {
  const updateTest = useUpdateTest()

  const onSubmit = async (values: TestFormSubmit) => {
    try {
      await updateTest.mutateAsync({
        id: test.id,
        payload: {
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
        },
      })
      toast.success('Test updated')
      onClose()
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Edit Test creation" widthClass="max-w-4xl">
      <TestForm
        defaultTest={test}
        submitLabel="Save"
        submitting={updateTest.isPending}
        onSubmit={onSubmit}
        onCancel={onClose}
        layout="modal"
      />
    </Modal>
  )
}

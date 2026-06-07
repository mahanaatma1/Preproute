import { api, unwrap } from '@/lib/axios'
import type { ApiEnvelope, Question, QuestionPayload } from '@/types'

/** Bulk-create MCQ questions. Returns the created rows (with IDs). */
export async function bulkCreateQuestions(
  questions: QuestionPayload[],
): Promise<Question[]> {
  const res = await api.post<ApiEnvelope<Question[]>>('/questions/bulk', { questions })
  return unwrap(res.data)
}

/** Fetch full question objects for a list of IDs (used by Preview/Edit). */
export async function fetchBulkQuestions(questionIds: string[]): Promise<Question[]> {
  if (questionIds.length === 0) return []
  const res = await api.post<ApiEnvelope<Question[]>>('/questions/fetchBulk', {
    question_ids: questionIds,
  })
  return unwrap(res.data)
}

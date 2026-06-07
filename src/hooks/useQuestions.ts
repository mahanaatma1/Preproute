import { useMutation, useQuery } from '@tanstack/react-query'
import { qk } from '@/lib/queryClient'
import { bulkCreateQuestions, fetchBulkQuestions } from '@/api/questions'
import type { QuestionPayload } from '@/types'

export function useBulkCreateQuestions() {
  return useMutation({
    mutationFn: (questions: QuestionPayload[]) => bulkCreateQuestions(questions),
  })
}

/** Fetch full question objects by IDs (Preview / Edit). */
export function useFetchBulkQuestions(ids: string[] | undefined) {
  const list = ids ?? []
  return useQuery({
    queryKey: qk.questionsByIds(list),
    queryFn: () => fetchBulkQuestions(list),
    enabled: list.length > 0,
  })
}

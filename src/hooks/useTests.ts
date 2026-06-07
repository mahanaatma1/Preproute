import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { qk } from '@/lib/queryClient'
import {
  getTests,
  getTest,
  createTest,
  updateTest,
  deleteTest,
  publishTest,
  type PublishArgs,
} from '@/api/tests'
import type { TestPayload } from '@/types'

export function useTests() {
  return useQuery({ queryKey: qk.tests, queryFn: getTests })
}

export function useTest(id: string | undefined) {
  return useQuery({
    queryKey: qk.test(id ?? ''),
    queryFn: () => getTest(id as string),
    enabled: Boolean(id),
  })
}

export function useCreateTest() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: TestPayload) => createTest(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.tests }),
  })
}

export function useUpdateTest() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: Record<string, unknown>
    }) => updateTest(id, payload),
    onSuccess: (test) => {
      qc.invalidateQueries({ queryKey: qk.tests })
      qc.invalidateQueries({ queryKey: qk.test(test.id) })
    },
  })
}

export function useDeleteTest() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTest(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.tests }),
  })
}

export function usePublishTest() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, args }: { id: string; args: PublishArgs }) =>
      publishTest(id, args),
    onSuccess: (test) => {
      qc.invalidateQueries({ queryKey: qk.tests })
      qc.invalidateQueries({ queryKey: qk.test(test.id) })
    },
  })
}

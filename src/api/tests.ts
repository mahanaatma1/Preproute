import { api, unwrap } from '@/lib/axios'
import type { ApiEnvelope, Test, TestPayload, TestStatus } from '@/types'

export async function getTests(): Promise<Test[]> {
  const res = await api.get<ApiEnvelope<Test[]>>('/tests')
  return unwrap(res.data)
}

export async function getTest(id: string): Promise<Test> {
  const res = await api.get<ApiEnvelope<Test>>(`/tests/${id}`)
  return unwrap(res.data)
}

export async function createTest(payload: TestPayload): Promise<Test> {
  const res = await api.post<ApiEnvelope<Test>>('/tests', payload)
  return unwrap(res.data)
}

export async function updateTest(
  id: string,
  body: Record<string, unknown>,
): Promise<Test> {
  const res = await api.put<ApiEnvelope<Test>>(`/tests/${id}`, body)
  return unwrap(res.data)
}

export async function deleteTest(id: string): Promise<void> {
  await api.delete(`/tests/${id}`)
}

/** Attach created question IDs to a test and recompute totals. */
export async function attachQuestions(
  id: string,
  questionIds: string[],
  correctMarks: number,
): Promise<Test> {
  return updateTest(id, {
    questions: questionIds,
    total_questions: questionIds.length,
    total_marks: questionIds.length * correctMarks,
  })
}

export interface PublishArgs {
  status: TestStatus // 'live' | 'scheduled'
  scheduled_date?: string | null
  expiry_date?: string | null
}

export async function publishTest(id: string, args: PublishArgs): Promise<Test> {
  // The API rejects null dates ("must be a valid ISO 8601 date"); omit them when empty.
  const body: Record<string, unknown> = { status: args.status }
  if (args.scheduled_date) body.scheduled_date = args.scheduled_date
  if (args.expiry_date) body.expiry_date = args.expiry_date
  return updateTest(id, body)
}

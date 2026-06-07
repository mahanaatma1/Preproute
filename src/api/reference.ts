import { api, unwrap } from '@/lib/axios'
import type { ApiEnvelope, Subject, Topic, SubTopic } from '@/types'

export async function getSubjects(): Promise<Subject[]> {
  const res = await api.get<ApiEnvelope<Subject[]>>('/subjects')
  return unwrap(res.data)
}

export async function getTopicsBySubject(subjectId: string): Promise<Topic[]> {
  const res = await api.get<ApiEnvelope<Topic[]>>(`/topics/subject/${subjectId}`)
  return unwrap(res.data)
}

export async function getSubTopicsByTopic(topicId: string): Promise<SubTopic[]> {
  const res = await api.get<ApiEnvelope<SubTopic[]>>(`/sub-topics/topic/${topicId}`)
  return unwrap(res.data)
}

export async function getSubTopicsByTopics(topicIds: string[]): Promise<SubTopic[]> {
  const res = await api.post<ApiEnvelope<SubTopic[]>>('/sub-topics/multi-topics', {
    topicIds,
  })
  return unwrap(res.data)
}

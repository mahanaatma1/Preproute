import { useQuery } from '@tanstack/react-query'
import { qk } from '@/lib/queryClient'
import {
  getSubjects,
  getTopicsBySubject,
  getSubTopicsByTopic,
  getSubTopicsByTopics,
} from '@/api/reference'

export function useSubjects() {
  return useQuery({
    queryKey: qk.subjects,
    queryFn: getSubjects,
    staleTime: 5 * 60_000,
  })
}

export function useTopicsBySubject(subjectId: string | undefined) {
  return useQuery({
    queryKey: qk.topicsBySubject(subjectId ?? ''),
    queryFn: () => getTopicsBySubject(subjectId as string),
    enabled: Boolean(subjectId),
    staleTime: 5 * 60_000,
  })
}

export function useSubTopicsByTopic(topicId: string | undefined) {
  return useQuery({
    queryKey: qk.subTopicsByTopic(topicId ?? ''),
    queryFn: () => getSubTopicsByTopic(topicId as string),
    enabled: Boolean(topicId),
    staleTime: 5 * 60_000,
  })
}

/** Sub-topics for a set of selected topics (POST /sub-topics/multi-topics). */
export function useSubTopicsByTopics(topicIds: string[]) {
  const sorted = [...topicIds].sort()
  return useQuery({
    queryKey: ['sub-topics', 'multi', ...sorted],
    queryFn: () => getSubTopicsByTopics(sorted),
    enabled: sorted.length > 0,
    staleTime: 5 * 60_000,
  })
}

import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
})

// Centralized, namespaced query keys.
export const qk = {
  tests: ['tests'] as const,
  test: (id: string) => ['tests', id] as const,
  subjects: ['subjects'] as const,
  topicsBySubject: (subjectId: string) => ['topics', 'subject', subjectId] as const,
  subTopicsByTopic: (topicId: string) => ['sub-topics', 'topic', topicId] as const,
  questionsByIds: (ids: string[]) => ['questions', 'fetchBulk', ...ids] as const,
}

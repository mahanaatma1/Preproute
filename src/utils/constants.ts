import type { TestType, Difficulty, TestStatus, CorrectOption } from '@/types'

export const TEST_TYPES: { value: TestType; label: string }[] = [
  { value: 'chapterwise', label: 'Chapter Wise' },
  { value: 'pyq', label: 'PYQ' },
  { value: 'mock', label: 'Mock Test' },
]

export const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Difficult' },
]

export const CORRECT_OPTIONS: CorrectOption[] = ['option1', 'option2', 'option3', 'option4']

export const TEST_STATUS_META: Record<
  TestStatus,
  { label: string; className: string }
> = {
  draft: { label: 'Draft', className: 'bg-gray-100 text-gray-600' },
  live: { label: 'Live', className: 'bg-green-100 text-green-700' },
  scheduled: { label: 'Scheduled', className: 'bg-amber-100 text-amber-700' },
  unpublished: { label: 'Unpublished', className: 'bg-red-100 text-red-600' },
}

// "Live Until" presets used on the Publish screen -> expiry_date
export type LiveUntilPreset = 'always' | '1w' | '2w' | '3w' | '1m' | 'custom'

export const LIVE_UNTIL_OPTIONS: { value: LiveUntilPreset; label: string }[] = [
  { value: 'always', label: 'Always Available' },
  { value: '1w', label: '1 Week' },
  { value: '2w', label: '2 Weeks' },
  { value: '3w', label: '3 Weeks' },
  { value: '1m', label: '1 Month' },
  { value: 'custom', label: 'Custom Duration' },
]

export const TYPE_LABEL: Record<TestType, string> = {
  chapterwise: 'Chapter Wise',
  pyq: 'PYQ',
  mock: 'Mock Test',
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Difficult',
}

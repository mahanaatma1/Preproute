import type { CorrectOption, Difficulty } from '@/types'

export interface QuestionDraft {
  question: string
  option1: string
  option2: string
  option3: string
  option4: string
  correct_option: CorrectOption | ''
  explanation: string
  difficulty: Difficulty | ''
  topic: string
  sub_topic: string
  media_url: string
}

export function blankDraft(): QuestionDraft {
  return {
    question: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    correct_option: '',
    explanation: '',
    difficulty: '',
    topic: '',
    sub_topic: '',
    media_url: '',
  }
}

export function isComplete(d: QuestionDraft): boolean {
  return Boolean(
    d.question.trim() &&
      d.option1.trim() &&
      d.option2.trim() &&
      d.option3.trim() &&
      d.option4.trim() &&
      d.correct_option,
  )
}

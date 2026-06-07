import { z } from 'zod'

// ---- Login ----------------------------------------------------------------
export const loginSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  password: z.string().min(1, 'Password is required'),
})
export type LoginForm = z.infer<typeof loginSchema>

// ---- Test details ---------------------------------------------------------
export const testSchema = z.object({
  name: z.string().min(1, 'Test name is required').max(120, 'Name is too long'),
  type: z.enum(['chapterwise', 'pyq', 'mock']),
  subject: z.string().min(1, 'Subject is required'),
  topics: z.array(z.string()).min(1, 'Select at least one topic'),
  sub_topics: z.array(z.string()),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  total_time: z.coerce.number().int().positive('Duration must be greater than 0'),
  wrong_marks: z.coerce.number(),
  unattempt_marks: z.coerce.number(),
  correct_marks: z.coerce.number().positive('Correct marks must be greater than 0'),
  total_questions: z.coerce.number().int().positive('Enter the number of questions'),
})
export type TestForm = z.infer<typeof testSchema>

// ---- Single MCQ question --------------------------------------------------
export const questionSchema = z.object({
  question: z.string().min(1, 'Question text is required'),
  option1: z.string().min(1, 'Option 1 is required'),
  option2: z.string().min(1, 'Option 2 is required'),
  option3: z.string().min(1, 'Option 3 is required'),
  option4: z.string().min(1, 'Option 4 is required'),
  correct_option: z.enum(['option1', 'option2', 'option3', 'option4']),
  explanation: z.string().optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  topic: z.string().optional(),
  sub_topic: z.string().optional(),
  media_url: z.string().url('Enter a valid URL').optional().or(z.literal('')),
})
export type QuestionForm = z.infer<typeof questionSchema>

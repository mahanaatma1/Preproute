// ---- API envelope ---------------------------------------------------------
// Real API responds with { status: "success", message, data }.
// The task doc shows { success, data }. We support both shapes.
export interface ApiEnvelope<T> {
  status?: string
  success?: boolean
  message?: string
  data: T
}

// ---- Domain enums ---------------------------------------------------------
export type TestType = 'chapterwise' | 'pyq' | 'mock'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type TestStatus = 'draft' | 'live' | 'scheduled' | 'unpublished'
export type CorrectOption = 'option1' | 'option2' | 'option3' | 'option4'

// ---- Auth -----------------------------------------------------------------
export interface AuthUser {
  id: string
  userId: string
  name: string
  role: string
  subrole?: string | null
  phone?: string
  joiningDate?: string
  endDate?: string
  lastActive?: string
  payment?: boolean
}

export interface LoginResponse {
  token: string
  user: AuthUser
}

// ---- Reference data -------------------------------------------------------
export interface Subject {
  id: string
  name: string
}

export interface Topic {
  id: string
  name: string
  subject_id: string
}

export interface SubTopic {
  id: string
  name: string
  topic_id: string
}

// ---- Test -----------------------------------------------------------------
export interface Test {
  id: string
  name: string
  type: TestType
  subject: string | null
  topics: string[] | null
  sub_topics: string[] | null
  questions: string[] | null
  correct_marks: number
  wrong_marks: number
  unattempt_marks: number
  difficulty: Difficulty
  total_marks: number
  total_time: number
  total_questions: number
  status: TestStatus | null
  scheduled_date: string | null
  expiry_date: string | null
  paragraph_question: string | null
  slot: string | null
  created_by?: number
  created_at?: string
  updated_by?: number | null
  updated_at?: string | null
}

// Payload for POST /tests and PUT /tests/:id
export interface TestPayload {
  name: string
  type: TestType
  subject: string
  topics: string[]
  sub_topics: string[]
  correct_marks: number
  wrong_marks: number
  unattempt_marks: number
  difficulty: Difficulty
  total_time: number
  total_marks: number
  total_questions: number
  status?: TestStatus | null
}

// ---- Question -------------------------------------------------------------
export interface Question {
  id: string
  type: 'mcq'
  question: string
  option1: string
  option2: string
  option3: string
  option4: string
  correct_option: CorrectOption
  explanation: string | null
  difficulty: Difficulty | null
  media_url: string | null
  paragraph: string | null
  test_id: string
  subject: string | null
  topic: string | null
  sub_topic: string | null
  category: string | null
}

// Payload for POST /questions/bulk
export interface QuestionPayload {
  type: 'mcq'
  subject: string // required by the API (the test's subject name)
  question: string
  option1: string
  option2: string
  option3: string
  option4: string
  correct_option: CorrectOption
  explanation?: string
  difficulty?: Difficulty
  topic?: string
  sub_topic?: string
  media_url?: string
  test_id: string
}

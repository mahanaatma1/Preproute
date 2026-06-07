import { api, unwrap } from '@/lib/axios'
import type { ApiEnvelope, LoginResponse } from '@/types'

export async function login(userId: string, password: string): Promise<LoginResponse> {
  const res = await api.post<ApiEnvelope<LoginResponse>>('/auth/login', {
    userId,
    password,
  })
  return unwrap(res.data)
}

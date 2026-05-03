import { httpPost } from '@/shared/api/httpClient'
import { LoginRequest, LoginResponse } from '../types'

export async function loginRequest(data: LoginRequest): Promise<LoginResponse> {
    return httpPost<LoginResponse>('/auth/login', data)
}

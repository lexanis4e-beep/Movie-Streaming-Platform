import apiClient from './api.service'
import type { AuthPayload, AuthResponse, RegisterPayload } from '@/types/auth'

export const loginUser = async (credentials: AuthPayload): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('login', credentials)
  return response.data
}

export const registerUser = async (userData: RegisterPayload): Promise<AuthResponse> => {
  try {
    const response = await apiClient.post<AuthResponse>('user', userData)
    return response.data
  } catch (error) {
    throw new Error('Ошибка регистрации. Возможно, email уже занят.')
  }
}

export interface AuthPayload {
  username: string
  password: string
  token: string
}

export interface User {
  id: number
  username: string
  name: string
  surname: string
  email: string
}

export interface AuthResponse {
  message: string
  user: User
  token: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  name: string
  surname: string
}

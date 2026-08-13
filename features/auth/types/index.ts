export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  userName: string
}

export interface AuthResponse {
  userId: string
  email: string
  role: 'Student' | 'Teacher' | 'Admin'
}

export interface ForgotPasswordResponse {
  message: string,
  success: boolean,
  code?: string
}

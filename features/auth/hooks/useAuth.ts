import { useRouter } from 'next/navigation'
import { useMutation, useQueryClient  } from '@tanstack/react-query'
import { login, register, resetPassword, sendResetMail, verifyCode } from '@/features/auth/api/auth.api'
import { ForgotPasswordResponse } from '../types'

// Kiểu dữ liệu cho login
interface LoginPayload {
  email: string
  password: string
}

// Kiểu dữ liệu cho register
interface RegisterPayload {
  userName: string
  email: string
  password: string
}

export function useLogin() {
  const router = useRouter()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: LoginPayload) => login(data),

    onSuccess: async () => {
      // Xóa cache user cũ (nếu có)
      queryClient.invalidateQueries({
        queryKey: ['me'],
      })

      // Refresh Server Components để đọc cookie mới
      router.refresh()

      // Điều hướng
      router.replace('/')
    },
  })
}

export function useRegister() {
  const router = useRouter()

  return useMutation({
    mutationFn: (data: RegisterPayload) => register(data),

    onSuccess: () => {
      router.replace('/')
    },
  })
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: { email: string }) => sendResetMail(data.email),

    onSuccess: (response: ForgotPasswordResponse) => {
      console.log('Forgot password response:', response)
    },
  })
}

export function useVerifyCode() {
    return useMutation({
    mutationFn: (data: { email: string, code: string }) => verifyCode(data.email, data.code),

    onSuccess: (response: ForgotPasswordResponse) => {
      console.log('Verify code response:', response)
    },
  })
}

export function useResetPassword() {
    return useMutation({
    mutationFn: (data: { email: string, code: string, password: string, confirmPassword: string }) => resetPassword(data.email, data.code, data.password, data.confirmPassword),

    onSuccess: (response: ForgotPasswordResponse) => {
      console.log('Reset password response:', response)
    },
  })
}

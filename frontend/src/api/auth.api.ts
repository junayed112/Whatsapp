import api from './axios.instance'
import type { SendOtpRequest, VerifyOtpRequest, RefreshTokenRequest, AuthResponse } from '@/types/auth.types'

export const authApi = {
  sendOtp:   (data: SendOtpRequest)          => api.post('/api/auth/send-otp', data),
  verifyOtp: (data: VerifyOtpRequest)        => api.post<AuthResponse>('/api/auth/verify-otp', data),
  refresh:   (data: RefreshTokenRequest)     => api.post<AuthResponse>('/api/auth/refresh', data),
  logout:    ()                              => api.post('/api/auth/logout'),
}

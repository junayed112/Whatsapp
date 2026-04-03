export interface SendOtpRequest {
  identifier: string
}

export interface VerifyOtpRequest {
  identifier: string
  otp: string
  name?: string
}

export interface RefreshTokenRequest {
  refreshToken: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  userId: string
  name: string
  newUser: boolean
}

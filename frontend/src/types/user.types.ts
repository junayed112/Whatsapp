export interface User {
  id: string
  phone?: string
  email?: string
  name: string
  about?: string
  avatarUrl?: string
  online: boolean
  lastSeen?: string
  createdAt: string
}

export interface UpdateProfileRequest {
  name?: string
  about?: string
  avatarUrl?: string
}

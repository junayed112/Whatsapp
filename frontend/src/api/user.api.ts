import api from './axios.instance'
import type { User, UpdateProfileRequest } from '@/types/user.types'

export const userApi = {
  getMe:         ()                          => api.get<User>('/api/users/me'),
  updateProfile: (data: UpdateProfileRequest)=> api.put<User>('/api/users/me', data),
  searchUsers:   (q: string)                 => api.get<User[]>('/api/users/search', { params: { q } }),
}

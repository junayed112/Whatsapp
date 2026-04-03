import api from './axios.instance'
import type { Chat } from '@/types/chat.types'
import type { Message } from '@/types/message.types'

export const chatApi = {
  getChats:           ()                          => api.get<Chat[]>('/api/chats'),
  getOrCreateDirect:  (userId: string)            => api.post<Chat>('/api/chats/direct', { userId }),
  getMessages:        (chatId: string, page = 0)  =>
    api.get<Message[]>(`/api/chats/${chatId}/messages`, { params: { page, size: 30 } }),
}

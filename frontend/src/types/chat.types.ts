import type { Message } from './message.types'

export type ChatType = 'DIRECT' | 'GROUP'

export interface Chat {
  id: string
  type: ChatType
  name: string
  avatarUrl?: string
  lastMessage?: Message
  unreadCount: number
  updatedAt: string
  participantIds: string[]
}

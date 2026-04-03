export type MessageType   = 'TEXT' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT'
export type MessageStatus = 'SENT' | 'DELIVERED' | 'READ'

export interface Message {
  id: string
  chatId: string
  senderId: string
  type: MessageType
  content: string
  mediaUrl?: string
  replyToId?: string
  status: MessageStatus
  createdAt: string
}

import { create } from 'zustand'
import type { Chat } from '@/types/chat.types'
import type { Message } from '@/types/message.types'

interface ChatState {
  chats: Chat[]
  activeChatId: string | null
  setChats: (chats: Chat[]) => void
  setActiveChat: (id: string | null) => void
  updateLastMessage: (chatId: string, message: Message) => void
  incrementUnread: (chatId: string) => void
  resetUnread: (chatId: string) => void
}

export const useChatStore = create<ChatState>((set) => ({
  chats: [],
  activeChatId: null,

  setChats: (chats) => set({ chats }),

  setActiveChat: (id) => set({ activeChatId: id }),

  updateLastMessage: (chatId, message) =>
    set((s) => ({
      chats: s.chats
        .map((c) => c.id === chatId ? { ...c, lastMessage: message, updatedAt: message.createdAt } : c)
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    })),

  incrementUnread: (chatId) =>
    set((s) => ({
      chats: s.chats.map((c) => c.id === chatId ? { ...c, unreadCount: c.unreadCount + 1 } : c),
    })),

  resetUnread: (chatId) =>
    set((s) => ({
      chats: s.chats.map((c) => c.id === chatId ? { ...c, unreadCount: 0 } : c),
    })),
}))

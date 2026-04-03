import { create } from 'zustand'
import type { Message, MessageStatus } from '@/types/message.types'

interface MessageState {
  messages: Record<string, Message[]>
  setMessages: (chatId: string, messages: Message[]) => void
  addMessage: (chatId: string, message: Message) => void
  prependMessages: (chatId: string, older: Message[]) => void
  updateStatus: (messageId: string, status: MessageStatus) => void
}

export const useMessageStore = create<MessageState>((set) => ({
  messages: {},

  setMessages: (chatId, messages) =>
    set((s) => ({ messages: { ...s.messages, [chatId]: messages } })),

  addMessage: (chatId, message) =>
    set((s) => ({
      messages: {
        ...s.messages,
        [chatId]: [...(s.messages[chatId] ?? []), message],
      },
    })),

  prependMessages: (chatId, older) =>
    set((s) => ({
      messages: {
        ...s.messages,
        [chatId]: [...older, ...(s.messages[chatId] ?? [])],
      },
    })),

  updateStatus: (messageId, status) =>
    set((s) => {
      const updated: Record<string, Message[]> = {}
      for (const chatId in s.messages) {
        updated[chatId] = s.messages[chatId].map((m) =>
          m.id === messageId ? { ...m, status } : m
        )
      }
      return { messages: updated }
    }),
}))

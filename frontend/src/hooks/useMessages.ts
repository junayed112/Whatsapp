import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { chatApi } from '@/api/chat.api'
import { useMessageStore } from '@/store/message.store'
import { useChatStore } from '@/store/chat.store'
import { getSocket } from '@/socket/socket.instance'
import { SOCKET_EVENTS } from '@/socket/socket.events'

export function useMessages(chatId: string | null) {
  const { messages, setMessages } = useMessageStore()
  const { resetUnread } = useChatStore()

  const { data, isLoading } = useQuery({
    queryKey: ['messages', chatId],
    queryFn: () => chatApi.getMessages(chatId!).then((r) => r.data),
    enabled: !!chatId,
  })

  useEffect(() => {
    if (data && chatId) setMessages(chatId, data)
  }, [data, chatId])

  useEffect(() => {
    if (!chatId) return

    try {
      const socket = getSocket()
      socket.emit(SOCKET_EVENTS.JOIN_CHAT, { chatId })
      resetUnread(chatId)

      return () => {
        socket.emit(SOCKET_EVENTS.LEAVE_CHAT, { chatId })
      }
    } catch {
      // socket not yet initialized — will join once connected
    }
  }, [chatId])

  return {
    messages: chatId ? (messages[chatId] ?? []) : [],
    isLoading,
  }
}

import { useEffect } from 'react'
import { useAuthStore } from '@/store/auth.store'
import { useMessageStore } from '@/store/message.store'
import { useChatStore } from '@/store/chat.store'
import { usePresenceStore } from '@/store/presence.store'
import { initSocket, disconnectSocket } from '@/socket/socket.instance'
import { SOCKET_EVENTS } from '@/socket/socket.events'
import type { Message } from '@/types/message.types'

export function useSocket() {
  const { accessToken, isAuthenticated } = useAuthStore()
  const { addMessage, updateStatus } = useMessageStore()
  const { updateLastMessage, incrementUnread } = useChatStore()
  const { setOnline, setOffline } = usePresenceStore()

  useEffect(() => {
    if (!isAuthenticated || !accessToken) return

    const socket = initSocket(accessToken)

    socket.on(SOCKET_EVENTS.NEW_MESSAGE, (message: Message) => {
      addMessage(message.chatId, message)
      updateLastMessage(message.chatId, message)

      // Increment badge only when this chat is not the open one
      const activeChatId = useChatStore.getState().activeChatId
      if (message.chatId !== activeChatId) {
        incrementUnread(message.chatId)
      }
    })

    socket.on(SOCKET_EVENTS.MESSAGE_STATUS, ({ messageId, status }: { messageId: string; status: Message['status'] }) => {
      updateStatus(messageId, status)
    })

    socket.on(SOCKET_EVENTS.USER_PRESENCE, ({ userId, isOnline, lastSeen }: { userId: string; isOnline: boolean; lastSeen?: string }) => {
      if (isOnline) setOnline(userId)
      else setOffline(userId, lastSeen)
    })

    // Keep presence key alive in Redis
    const heartbeat = setInterval(() => {
      socket.emit(SOCKET_EVENTS.HEARTBEAT)
    }, 30_000)

    return () => {
      clearInterval(heartbeat)
      socket.off(SOCKET_EVENTS.NEW_MESSAGE)
      socket.off(SOCKET_EVENTS.MESSAGE_STATUS)
      socket.off(SOCKET_EVENTS.USER_PRESENCE)
      disconnectSocket()
    }
  }, [isAuthenticated, accessToken])
}

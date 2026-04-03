import { useState, useEffect, useCallback, useRef } from 'react'
import { getSocket } from '@/socket/socket.instance'
import { SOCKET_EVENTS } from '@/socket/socket.events'

interface TypingEvent {
  chatId: string
  userId: string
  isTyping: boolean
}

export function useTyping(chatId: string | null) {
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set())
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isTypingRef   = useRef(false)

  useEffect(() => {
    if (!chatId) return
    try {
      const socket = getSocket()

      const handler = ({ chatId: cid, userId, isTyping }: TypingEvent) => {
        if (cid !== chatId) return
        setTypingUsers((prev) => {
          const next = new Set(prev)
          if (isTyping) next.add(userId)
          else next.delete(userId)
          return next
        })
      }

      socket.on(SOCKET_EVENTS.TYPING, handler)
      return () => { socket.off(SOCKET_EVENTS.TYPING, handler) }
    } catch {
      // socket not initialized yet
    }
  }, [chatId])

  const onTyping = useCallback(() => {
    if (!chatId) return
    try {
      const socket = getSocket()

      if (!isTypingRef.current) {
        isTypingRef.current = true
        socket.emit(SOCKET_EVENTS.TYPING_START, { chatId })
      }

      if (typingTimeout.current) clearTimeout(typingTimeout.current)
      typingTimeout.current = setTimeout(() => {
        isTypingRef.current = false
        socket.emit(SOCKET_EVENTS.TYPING_STOP, { chatId })
      }, 2000)
    } catch {
      // socket not initialized yet
    }
  }, [chatId])

  return { typingUsers, onTyping }
}

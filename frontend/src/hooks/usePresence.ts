import { usePresenceStore } from '@/store/presence.store'

export function usePresence(userId?: string) {
  const onlineUsers = usePresenceStore((s) => s.onlineUsers)
  const lastSeen    = usePresenceStore((s) => s.lastSeen)

  if (!userId) return { isOnline: false, lastSeen: undefined }

  return {
    isOnline: onlineUsers.has(userId),
    lastSeen: lastSeen[userId],
  }
}

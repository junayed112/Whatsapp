import { create } from 'zustand'

interface PresenceState {
  onlineUsers: Set<string>
  lastSeen: Record<string, string>
  setOnline: (userId: string) => void
  setOffline: (userId: string, lastSeen?: string) => void
  isOnline: (userId: string) => boolean
}

export const usePresenceStore = create<PresenceState>((set, get) => ({
  onlineUsers: new Set(),
  lastSeen: {},

  setOnline: (userId) =>
    set((s) => ({ onlineUsers: new Set([...s.onlineUsers, userId]) })),

  setOffline: (userId, lastSeen) =>
    set((s) => {
      const next = new Set(s.onlineUsers)
      next.delete(userId)
      return {
        onlineUsers: next,
        lastSeen: lastSeen ? { ...s.lastSeen, [userId]: lastSeen } : s.lastSeen,
      }
    }),

  isOnline: (userId) => get().onlineUsers.has(userId),
}))

import { io, type Socket } from 'socket.io-client'

let socket: Socket | null = null

export function getSocket(): Socket {
  if (!socket) throw new Error('Socket not initialized. Call initSocket() first.')
  return socket
}

export function initSocket(token: string): Socket {
  if (socket?.connected) return socket

  socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000', {
    auth: { token },
    transports: ['websocket'],
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  })

  socket.on('connect',       () => console.log('Socket connected:', socket?.id))
  socket.on('disconnect',    () => console.log('Socket disconnected'))
  socket.on('connect_error', (e) => console.error('Socket error:', e.message))

  return socket
}

export function disconnectSocket(): void {
  socket?.disconnect()
  socket = null
}

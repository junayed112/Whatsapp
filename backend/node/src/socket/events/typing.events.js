/**
 * Broadcast typing indicators to other participants in a chat room.
 * Room name convention: `chat:<chatId>`
 */

export function handleTypingStart(socket, { chatId }) {
  if (!chatId) return;
  socket.to(`chat:${chatId}`).emit('typing', {
    chatId,
    userId: socket.userId,
    isTyping: true,
  });
}

export function handleTypingStop(socket, { chatId }) {
  if (!chatId) return;
  socket.to(`chat:${chatId}`).emit('typing', {
    chatId,
    userId: socket.userId,
    isTyping: false,
  });
}

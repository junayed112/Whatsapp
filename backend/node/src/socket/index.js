import socketAuthMiddleware from './middleware/auth.js';
import { handleConnect, handleDisconnect, handleHeartbeat } from './events/presence.events.js';
import { handleTypingStart, handleTypingStop } from './events/typing.events.js';
import {
  handleJoinChat,
  handleLeaveChat,
  handleSendMessage,
  handleMarkRead,
} from './events/message.events.js';
import logger from '../utils/logger.js';

export function initSocket(io) {
  // ── Auth middleware (runs before every connection) ──────────────────────
  io.use(socketAuthMiddleware);

  io.on('connection', (socket) => {
    logger.info(`Socket connected: ${socket.id} | user: ${socket.userId}`);

    // Join a personal room so server can send direct messages to this user
    socket.join(`user:${socket.userId}`);

    handleConnect(io, socket);

    // ── Presence ────────────────────────────────────────────────────────────
    socket.on('heartbeat',     () => handleHeartbeat(socket));

    // ── Chat rooms ──────────────────────────────────────────────────────────
    socket.on('join_chat',     (data) => handleJoinChat(socket, data));
    socket.on('leave_chat',    (data) => handleLeaveChat(socket, data));

    // ── Messages ────────────────────────────────────────────────────────────
    socket.on('send_message',  (data) => handleSendMessage(io, socket, data));
    socket.on('mark_read',     (data) => handleMarkRead(io, socket, data));

    // ── Typing ──────────────────────────────────────────────────────────────
    socket.on('typing_start',  (data) => handleTypingStart(socket, data));
    socket.on('typing_stop',   (data) => handleTypingStop(socket, data));

    // ── Disconnect ──────────────────────────────────────────────────────────
    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id} | user: ${socket.userId}`);
      handleDisconnect(io, socket);
    });
  });
}

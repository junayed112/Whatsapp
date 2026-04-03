import { v4 as uuidv4 } from 'uuid';
import pool from '../../config/db.js';
import logger from '../../utils/logger.js';

/**
 * Join a chat room so the socket receives messages for that chat.
 * Client emits: join_chat  { chatId }
 */
export function handleJoinChat(socket, { chatId }) {
  if (!chatId) return;
  socket.join(`chat:${chatId}`);
  logger.debug(`User ${socket.userId} joined chat:${chatId}`);
}

/**
 * Leave a chat room.
 * Client emits: leave_chat  { chatId }
 */
export function handleLeaveChat(socket, { chatId }) {
  if (!chatId) return;
  socket.leave(`chat:${chatId}`);
}

/**
 * Send a text message.
 * Client emits: send_message  { chatId, content, type?, replyToId? }
 *
 * Flow:
 *  1. Persist message to PostgreSQL
 *  2. Emit new_message to everyone in the chat room (including sender)
 */
export async function handleSendMessage(io, socket, payload) {
  const { chatId, content, type = 'TEXT', replyToId = null } = payload;

  if (!chatId || !content?.trim()) return;

  try {
    const messageId = uuidv4();
    const now = new Date();

    const { rows } = await pool.query(
      `INSERT INTO messages (id, chat_id, sender_id, type, content, reply_to_id, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $7)
       RETURNING *`,
      [messageId, chatId, socket.userId, type, content.trim(), replyToId, now]
    );

    const message = rows[0];

    // Broadcast to all sockets in the room (including sender for confirmation)
    io.to(`chat:${chatId}`).emit('new_message', {
      id:         message.id,
      chatId:     message.chat_id,
      senderId:   message.sender_id,
      type:       message.type,
      content:    message.content,
      replyToId:  message.reply_to_id,
      status:     'SENT',
      createdAt:  message.created_at,
    });

    logger.debug(`Message ${messageId} sent to chat ${chatId}`);
  } catch (err) {
    logger.error(`Failed to send message: ${err.message}`);
    socket.emit('error', { message: 'Failed to send message' });
  }
}

/**
 * Mark messages as read.
 * Client emits: mark_read  { chatId, messageId }
 */
export async function handleMarkRead(io, socket, { chatId, messageId }) {
  if (!chatId || !messageId) return;

  try {
    await pool.query(
      `INSERT INTO message_status (message_id, user_id, status, updated_at)
       VALUES ($1, $2, 'READ', NOW())
       ON CONFLICT (message_id, user_id) DO UPDATE SET status = 'READ', updated_at = NOW()`,
      [messageId, socket.userId]
    );

    // Notify the sender that their message was read
    io.to(`chat:${chatId}`).emit('message_status', {
      messageId,
      userId: socket.userId,
      status: 'READ',
    });
  } catch (err) {
    logger.error(`Failed to mark read: ${err.message}`);
  }
}

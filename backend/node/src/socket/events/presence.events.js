import redis from '../../config/redis.js';
import logger from '../../utils/logger.js';

const PRESENCE_TTL = 60; // seconds — refreshed every 30s by heartbeat

/**
 * Mark user online in Redis and notify their contacts.
 */
export async function handleConnect(io, socket) {
  await redis.setex(`presence:${socket.userId}`, PRESENCE_TTL, '1');
  socket.broadcast.emit('user_presence', { userId: socket.userId, isOnline: true });
  logger.debug(`User ${socket.userId} connected`);
}

/**
 * Mark user offline, record last_seen, notify contacts.
 */
export async function handleDisconnect(io, socket) {
  await redis.del(`presence:${socket.userId}`);

  const lastSeen = new Date().toISOString();
  socket.broadcast.emit('user_presence', {
    userId: socket.userId,
    isOnline: false,
    lastSeen,
  });
  logger.debug(`User ${socket.userId} disconnected`);
}

/**
 * Client sends a heartbeat every 30s to keep the presence key alive.
 */
export async function handleHeartbeat(socket) {
  await redis.setex(`presence:${socket.userId}`, PRESENCE_TTL, '1');
}

export async function isUserOnline(userId) {
  return (await redis.exists(`presence:${userId}`)) === 1;
}

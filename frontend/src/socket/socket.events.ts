export const SOCKET_EVENTS = {
  // Client → Server
  JOIN_CHAT:      'join_chat',
  LEAVE_CHAT:     'leave_chat',
  SEND_MESSAGE:   'send_message',
  MARK_READ:      'mark_read',
  TYPING_START:   'typing_start',
  TYPING_STOP:    'typing_stop',
  HEARTBEAT:      'heartbeat',

  // Server → Client
  NEW_MESSAGE:    'new_message',
  MESSAGE_STATUS: 'message_status',
  TYPING:         'typing',
  USER_PRESENCE:  'user_presence',
} as const
